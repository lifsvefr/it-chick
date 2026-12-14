/* Visual Design · Unit 14 · Process, critique and working with others */
ICA.addUnit({
  id:"d1u14", track:"d1", n:14, title:"Process, critique and working with others", icon:"🤝",
  blurb:"Good design rarely comes from one person and one idea. You learn the process models designers use (the Double Diamond and design thinking, with fair criticism of both), how to research and build moodboards, how to make many ideas before choosing one, and how to give and receive critique with clear formats such as Liz Lerman’s Critical Response Process. You also learn to work with clients and briefs, present your work, keep track of versions and design with the people who will use the result. You start and finish the unit with the same poster for an open studios weekend, so you can see what the process changed.",
  goals:[
    "Explain the Double Diamond and design thinking, and say fairly what each one gets right and wrong",
    "Do quick research and build moodboards that show a clear direction",
    "Make many different ideas before choosing one, and choose with criteria from the brief",
    "Give critique that is kind, specific and helpful, using a clear format",
    "Receive feedback calmly, find the problem behind it and keep a feedback log",
    "Work with clients: ask good questions, agree the scope in writing and understand pricing and agreements in general terms",
    "Present a design with reasons linked to the brief",
    "Name, save and compare versions so you never lose work",
    "Plan a small co-design session that treats people fairly",
    "Run a critique with a group, or on your own"
  ],
  read:[
    {book:"gdppf", where:"Chapter 2 “Design Process”", note:"Free. The design process from the brief to research, concepts and critique. Lessons 1 to 5 build on it."}
  ],
  sources:[
    {t:"Design Council: Framework for Innovation (the Double Diamond)", url:"https://designcouncil.org.uk/our-resources/framework-for-innovation"},
    {t:"Design Council: The Double Diamond, 15 years on (2019)", url:"https://www.designcouncil.org.uk/our-work/projects-programmes/archive/article/double-diamond-15-years/"},
    {t:"Liz Lerman: Critical Response Process", url:"https://lizlerman.com/critical-response-process"},
    {t:"Dow and others (2010): Parallel prototyping leads to better design results, more divergence, and increased self-efficacy", url:"https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-submitted.pdf"},
    {t:"Nielsen Norman Group: Design Critiques (Gibbons, 2016)", url:"https://www.nngroup.com/articles/design-critiques/"}
  ],
  checkpoint:["d1u14-q02","d1u14-q08","d1u14-q10","d1u14-q14","d1u14-q20","d1u14-q26","d1u14-q32","d1u14-q38","d1u14-q44","d1u14-q50","d1u14-q56","d1u14-q69"],
  lessons:[
  /* ===================== LESSON 1 · Process models ===================== */
  {id:"d1u14-l1", title:"Process models: the Double Diamond and design thinking", minutes:70,
   hook:{q:"A company runs a two-day “design thinking” workshop with sticky notes, then says its new service is “user-centered”. What is most likely missing?", options:["Time with real users, and evidence that the ideas work","More sticky notes in different colors","A longer workshop of four days"], answer:0,
     reveal:"**Real users and evidence.** A process model is a map, not a magic trick. A workshop can open up ideas, but it can’t show that the ideas work for the people who will use them. This lesson looks at the two best-known maps of the design process, what they get right, and where people have fairly criticized them."},
   goals:[
     "Make a starting poster in the Design Lab, to compare with at the end of the unit",
     "Explain the Double Diamond and the Design Council’s 2019 Framework for Innovation",
     "Describe design thinking and its five modes",
     "Give fair criticism of design thinking, and say what it gets right"
   ],
   learn:[
    {h:"Process, critique and other people", body:[
      {lead:"In Unit 1 you met the design loop and three steps of critique. This unit goes deeper, and adds the other people every designer works with."},
      "Most design is made with and for other people: clients, teammates, users and critics. This unit is about the ways of working that make those meetings useful.",
      {ol:["Process models: the Double Diamond and design thinking","Research: places, people and similar designs","Moodboards: choosing a direction","Many ideas before one","Giving critique","Receiving feedback","Working with clients and briefs","Presenting your design","Version control for designers","Designing with real users","Practice: plan and run a critique","Practice: the final poster"]},
      "Almost everything works on paper and in the Design Lab. You need other people for some tasks. If you work alone, every lesson gives you a way to do it by yourself."
    ]},
    {h:"Your starting poster", body:[
      "Before you learn anything new, make one poster quickly, without any process. In lesson 12 you will make the same poster again, with research, many ideas, critique and saved versions. The Design Lab will then show the two side by side.",
      {lab:"design", tool:"poster", task:"d1u14-l1-s0", start:"poster-blank", textLabel:"Your brief", t:"Starting task: an open studios poster",
       prompt:"Make a poster for Kiln Street Open Studios in about 20 minutes, without research or sketches. Then save it.",
       text:"**Starting task: an open studios poster.**\n\nAma Owusu coordinates Kiln Street Studios, a group of 18 artists who share an old pottery factory. Once a year they open their studios to the public. Ama says: “Every year the same art lovers come. We want our neighbors to come too: families, and people who have never been inside an artist’s studio.”\n\nThe poster is A4, printed in color, for cafés, the library and store windows.\n\n**Words to use:**\nKiln Street Open Studios\n18 artists open their doors\nSaturday and Sunday, October 9 and 10\n11 a.m. to 5 p.m.\nFree, and everyone is welcome\nFollow the yellow flags\nMap and artists: kilnstreet.example\n\n**Your task:** make a poster that makes a neighbor stop, understand and want to come. Work quickly, in about 20 minutes. Use **＋ Text**, **＋ Shape**, **＋ Image** and **＋ Symbol** (there is a flag). Make sure **Grid** is on.\n\nWhen you finish, tap **☆ Save** and name the version **Starting poster**. Then tap **☆ Mark best** on it in **Saved versions**.",
       rubric:["The event name is the first thing people see","The days, dates and times are easy to find","“Free, and everyone is welcome” is easy to see","The poster feels open and friendly, not only for art experts","All text shows ✓ for contrast in the lab","I saved my poster as Starting poster and marked it ★ best"]},
      "Keep this version, even if you don’t like it. Later tasks open it by its name, **Starting poster**, and the last lesson compares your final poster with it."
    ]},
    {h:"The Double Diamond, again", body:[
      "Unit 1 showed the [[double-diamond|Double Diamond]] from the UK’s Design Council: four phases, **Discover, Define, Develop** and **Deliver**. Each diamond first opens out, then narrows.",
      {fig:'<svg viewBox="0 0 340 200"><defs><marker id="m14a" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L6 3 L0 6 Z"/></marker></defs><path class="d-lup" d="M10 80 L90 20 L170 80 L90 140 Z" stroke-width="2"/><path class="d-sage" d="M170 80 L250 20 L330 80 L250 140 Z" stroke-width="2"/><text x="56" y="76" text-anchor="middle" font-weight="bold">Discover</text><text x="124" y="76" text-anchor="middle" font-weight="bold">Define</text><text x="216" y="76" text-anchor="middle" font-weight="bold">Develop</text><text x="284" y="76" text-anchor="middle" font-weight="bold">Deliver</text><text class="s" x="90" y="100" text-anchor="middle">problem space</text><text class="s" x="250" y="100" text-anchor="middle">solution space</text><path class="d-ink" d="M250 146 C220 190 120 190 96 148" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#m14a)"/><text class="s" x="170" y="194" text-anchor="middle">a test shows a new problem: go back</text></svg>', alt:"Two diamonds side by side. The first, Discover and Define, is the problem space. The second, Develop and Deliver, is the solution space. A dashed arrow runs from the second diamond back to the first, labeled: a test shows a new problem, go back.", cap:"The Double Diamond, with the loop back that real projects need."},
      "The Design Council’s team, led by Richard Eisermann, worked out the model between 2002 and 2004. They studied how design teams in many companies worked, and gave the shared pattern four simple names. The Council’s own pages give 2004 as the launch year. Many books give 2005, when the model started to spread.",
      "The diagram is neat, but real projects are not. A test in the Develop phase often shows that you defined the problem wrongly. Then you go back. The Design Council itself says the process is not linear."
    ]},
    {h:"Problem first, then solution", body:[
      "The first diamond is about the **problem**. The second is about the **solution**. Beginners often skip the first diamond: they take the client’s request as the problem and start designing.",
      "Ama asked for a poster. But her real problem is that neighbors don’t come. In Discover you would ask why. Maybe people think the studios are only for buyers. Maybe they don’t know that it’s free. Maybe the factory gate looks closed.",
      "In Define you write the problem in one sentence. This is a **[[problem-statement|problem statement]]**: who has the problem, what they need, and why.",
      {ex:"Neighbors who have never visited an artist’s studio need to feel welcome and know it’s free, because many think open studios are only for buyers and experts.", label:"A problem statement for Kiln Street"}
    ]},
    {h:"Wicked problems", body:[
      "Some problems have no single right answer, and every solution changes the problem. Horst Rittel and Melvin Webber called these **[[wicked-problem|wicked problems]]** in 1973. Homelessness and climate change are wicked. A poster is not, but it can be part of a wicked problem, such as making a neighborhood feel shared.",
      {tip:"The problem statement doesn’t name a solution. “People need a bigger headline” is a solution in disguise. Keep the solution for the second diamond."}
    ]},
    {h:"The 2019 update", body:[
      "In 2019 the Design Council published an updated version, the **[[framework-for-innovation|Framework for Innovation]]**. The two diamonds are still in the middle, but now they are part of a bigger picture.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="6" y="6" width="328" height="238" rx="10" stroke-width="2"/><text x="170" y="28" text-anchor="middle" font-weight="bold">Leadership</text><text class="s" x="170" y="44" text-anchor="middle">gives permission to try and learn</text><path class="d-lup" d="M40 120 L90 80 L140 120 L90 160 Z" stroke-width="2"/><path class="d-sage" d="M140 120 L190 80 L240 120 L190 160 Z" stroke-width="2"/><text class="s" x="90" y="124" text-anchor="middle">problem</text><text class="s" x="190" y="124" text-anchor="middle">solution</text><rect class="d-gold" x="252" y="62" width="74" height="116" rx="8" stroke-width="1.5"/><text class="s" x="289" y="84" text-anchor="middle">Methods</text><text class="s" x="289" y="108" text-anchor="middle">Explore</text><text class="s" x="289" y="128" text-anchor="middle">Shape</text><text class="s" x="289" y="148" text-anchor="middle">Build</text><text x="120" y="194" text-anchor="middle" font-weight="bold">Engagement</text><text class="s" x="120" y="210" text-anchor="middle">with the people who use</text><text class="s" x="120" y="224" text-anchor="middle">and deliver the ideas</text></svg>', alt:"A frame labeled Leadership, gives permission to try and learn. Inside are the two diamonds, problem and solution, a box of methods grouped as Explore, Shape and Build, and below, Engagement with the people who use and deliver the ideas.", cap:"The Framework for Innovation: the diamonds inside leadership, engagement and methods."}
    ]},
    {h:"Four principles", body:[
      "The framework adds four **design principles**:",
      {list:[
        "**Put people first.** Start by understanding the people who use a service.",
        "**Communicate visually and inclusively.** Help everyone share an understanding of the problem and the ideas.",
        "**Collaborate and co-create.** Work together, and get ideas from others.",
        "**Iterate, iterate, iterate.** Find mistakes early, so you can trust the ideas that remain."
      ]},
      "It also adds a bank of **methods**, grouped as Explore, Shape and Build; **engagement** with the people who use and deliver the ideas; and **leadership** that gives teams permission to try things and learn. Most of this unit is about those outer parts: other people, critique and many rounds."
    ]},
    {h:"Map the brief", body:[
      {h:"Your turn 1"},
      "Use Ama’s open studios brief. In your notes, write one activity for each phase of the Double Diamond. Keep each activity small enough to do in an afternoon.",
      {ol:["**Discover:** how will you learn why neighbors don’t come?","**Define:** write your own problem statement.","**Develop:** how will you make and test several ideas?","**Deliver:** what is the finished thing, and how will you check it?","**Loop:** name one moment where you might go back to an earlier phase."]},
      "An example answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Discover: stand near the café bulletin board for 20 minutes and ask five people: “Have you heard of Kiln Street Open Studios? Would you go?” Look at last year’s poster.\nDefine: Families nearby need to know that the studios are free and open to everyone, because many think they are for art buyers.\nDevelop: sketch eight ideas, build three in the lab, show them to three neighbors for five seconds each.\nDeliver: finish the strongest poster, print one copy at A4 and check it on the café wall from two meters away.\nLoop: if the neighbors remember “art” but not “free”, go back to Define and ask whether “free” is the most important message.", label:"Example answer to Your turn 1"},
      "Your activities will be different. What matters is that Discover asks real people, and that the loop is planned, not a surprise."
    ]},
    {h:"Design thinking", body:[
      "**[[design-thinking|Design thinking]]** is a name for using designers’ ways of working, such as observing people, sketching and testing, on all kinds of problems: services, businesses, schools.",
      "The ideas are older than the name. In 1969 the economist Herbert Simon wrote that “everyone designs who devises courses of action aimed at changing existing situations into preferred ones.” The architect Peter Rowe used *Design Thinking* as a book title in 1987. The design firm IDEO and Stanford University’s d.school, founded in 2005, made the phrase famous. In 2008 Tim Brown, then IDEO’s chief, described it in the *Harvard Business Review*.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-rose" x="4" y="60" width="62" height="40" rx="20" stroke-width="2"/><text class="s" x="35" y="85" text-anchor="middle">Empathize</text><rect class="d-gold" x="72" y="60" width="62" height="40" rx="20" stroke-width="2"/><text class="s" x="103" y="85" text-anchor="middle">Define</text><rect class="d-lup" x="140" y="60" width="62" height="40" rx="20" stroke-width="2"/><text class="s" x="171" y="85" text-anchor="middle">Ideate</text><rect class="d-sage" x="208" y="60" width="62" height="40" rx="20" stroke-width="2"/><text class="s" x="239" y="85" text-anchor="middle">Prototype</text><rect class="d-panel" x="276" y="60" width="60" height="40" rx="20" stroke-width="2"/><text class="s" x="306" y="85" text-anchor="middle">Test</text><path class="d-soft" d="M306 104 C306 160 35 160 35 104" stroke-width="2" stroke-dasharray="5 4"/><path class="d-soft" d="M239 56 C239 20 103 20 103 56" stroke-width="2" stroke-dasharray="5 4"/><text class="s" x="170" y="166" text-anchor="middle">tests send you back</text><text class="s" x="170" y="16" text-anchor="middle">prototypes change the problem</text></svg>', alt:"Five rounded labels in a row: Empathize, Define, Ideate, Prototype, Test. Dashed lines loop back from Test to Empathize, labeled tests send you back, and from Prototype to Define, labeled prototypes change the problem.", cap:"The d.school’s five modes. They are modes you move between, not a straight line."},
      "The d.school teaches five **modes**: **Empathize** (learn about the people you design for), **Define** (state their need), **Ideate** (make many ideas), **Prototype** (build quick, cheap versions) and **Test** (try them with people). Compare them with the Double Diamond: Empathize and Define match the first diamond; Ideate, Prototype and Test match the second."
    ]},
    {h:"Fair criticism of design thinking", body:[
      "Design thinking became very popular in business, and it also drew strong criticism, some of it from designers. Fair criticism names what the method does badly, and not only what its worst users do.",
      {list:[
        "**It’s ordinary creativity with a new label.** In 2010 the designer Don Norman called design thinking “a useful myth”. In his view, great scientists, engineers and artists have always worked this way. But the label was useful, he said, because it helped businesses see that design is more than how things look.",
        "**It’s sold as a recipe.** In a 2017 talk at the 99U conference, with a deliberately rude title, Natasha Jen, a partner at the design firm Pentagram, criticized design thinking as it is often taught: a neat five-step process, walls of sticky notes and a promise of innovation. She argued that the “crit”, open critique of real work, matters more than sticky notes, and that no method can promise innovation.",
        "**Empathy from outside is not the same as power.** A team can “empathize” for a day and then leave. People who live with the problem often have no say in the result. Lesson 10 shows ways to share decisions with them.",
        "**Workshops are not results.** A workshop is easy to count. Whether anything changed for real people is harder to show, and it is often not checked."
      ]},
      "Supporters reply that the method gives non-designers a shared language, and that it pushes teams to meet users and test early. Both sides can be right. Use the five modes as reminders, not as a ritual. And keep the parts that critics say are missing: craft, critique and evidence.",
      {key:"A process model is a map. It helps you notice where you are. It doesn’t do the walking for you."}
    ]},
    {h:"Read a workshop plan", body:[
      {h:"Your turn 2"},
      "Read this plan from an invented bank. In your notes, write **two strengths** and **two weaknesses**, each with a reason from this lesson.",
      {ex:"Riverstone Bank: Innovation Day plan\n9:00 Welcome and energizer game\n9:30 “Empathize”: staff imagine they are customers and write their pain points on sticky notes\n11:00 “Define”: vote on the top three pain points\n12:00 Lunch\n13:00 “Ideate”: brainstorm 100 ideas\n15:00 “Prototype”: build the top idea from paper and tape\n16:30 “Test”: teams present to the managers, who vote on a winner\n17:00 Photos, and the winning idea goes to the IT department", label:"Your turn 2: a workshop plan"},
      "An example answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Strength 1: it makes many ideas (100) before choosing, so the team opens out before it narrows.\nStrength 2: it builds a cheap paper prototype, so ideas become something people can see and react to.\nWeakness 1: no customer takes part. Staff only imagine customers, so “Empathize” is guesswork, and nobody with the problem has a say.\nWeakness 2: the “test” is managers voting. There is no evidence that the idea works for customers, and the plan never loops back after a test.", label:"Example answer to Your turn 2"},
      "A better plan would invite five customers in the morning, and test the paper prototype with customers in the afternoon. It would end with a plan for the next loop, not with a winner."
    ]},
    {h:"Loop back in the lab", body:[
      "Real process means going back. Here you take your starting poster back to the Define phase, using your problem statement.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u14-l1-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: loop back to Define",
       prompt:"Open your starting poster, save it as “Start”, change it so it answers your problem statement, save it as “Loop 1”, and compare the two.",
       text:"**Loop back to Define.**\n\n1. When the task opens, look under **Start from a saved version…** for the group **Starting task: an open studios poster**, and choose **Starting poster**. If you have no saved poster on this device, add the seven lines of the brief quickly to the blank page.\n2. Tap **☆ Save** and type **Start** in the version’s name box under **Saved versions**.\n3. Read your problem statement from Your turn 1. Which part of it does the poster not answer yet? Often it is “free” or “everyone is welcome”.\n4. Change only what your problem statement asks for. You might make “Free, and everyone is welcome” larger, move it near the top, or add a friendly line such as “No art knowledge needed”.\n5. Tap **☆ Save** again and name the version **Loop 1**.\n6. Under **Loop 1**, choose **Start** in **Compare with…**, and drag the line in **Compare two versions**.",
       rubric:["I saved two versions named Start and Loop 1","My change answers my problem statement","“Free, and everyone is welcome” is easier to see in Loop 1","I changed only what the problem statement asked for","All text shows ✓ for contrast in the lab","I compared the two versions with Compare with…"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Problem statement: neighbors need to know it’s free and for everyone.\nStart: “Kiln Street Open Studios” large at the top, a big leaf pattern, the dates in the middle, and “Free, and everyone is welcome” in small text at the bottom with the website.\nLoop 1: I moved “Free, and everyone is welcome” right under the title, at 28 pt in bold, and added “No art knowledge needed” under it at 14 pt. I made the pattern shorter to make room. The title and the dates stayed the same.\nCompare: with the wipe in the middle, the left side shows a picture first, and the right side shows a message first.", label:"Model answer to Your turn 3"},
      "This is one small loop. In a real project you would now test Loop 1 with a neighbor, and perhaps loop again."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Treating the client’s request as the problem","Ask why, and write a problem statement first"],["Following a model as a straight line","Plan to loop back when a test shows something new"],["Running a workshop and calling it research","Meet and test with the real people"],["Rejecting design thinking completely","Keep what helps: meeting users, many ideas, quick prototypes"],["Using the model words without doing the work","Show the evidence from each phase"]]}
    ]},
    {h:"Key words", body:[
      {terms:["double-diamond","problem-statement","wicked-problem","framework-for-innovation","design-thinking","iteration"]}
    ]}
   ],
   try:[
    {id:"d1u14-l1-x1", after:2, type:"order", q:"Put the four phases of the Double Diamond in order.", items:[
      {t:"Discover", why:"First you open out and learn about the problem and the people."},
      {t:"Define", why:"Then you narrow down and write the real problem."},
      {t:"Develop", why:"Then you open out again, and make and test several solutions."},
      {t:"Deliver", why:"Last, you narrow down again and finish the one that works."}
    ]},
    {id:"d1u14-l1-x2", after:3, type:"mcq", q:"Which sentence is a problem statement, not a solution in disguise?", options:[
      {t:"Older visitors need to find the restrooms quickly, because the signs are high and small", ok:true, why:"It names who, what they need and why, and leaves the solution open."},
      {t:"The museum needs bigger, brighter restroom signs on every floor, by next month", why:"That is already a solution. Maybe a map or a floor line would work better."},
      {t:"We should make the restroom signs yellow", why:"A color is a solution, chosen before the problem is understood."},
      {t:"Restroom signs are a problem in the museum", why:"It doesn’t say who has the problem, what they need or why."}
    ]},
    {id:"d1u14-l1-x3", after:6, type:"match", q:"Match each principle of the Framework for Innovation to what it asks.", pairs:[
      ["Put people first","Start by understanding the people who use the service","People come before the solution."],
      ["Communicate visually and inclusively","Help everyone share an understanding of the problem","It means pictures and plain words that everyone can follow."],
      ["Collaborate and co-create","Work together and get ideas from others","Design is not a solo job."],
      ["Iterate, iterate, iterate","Find mistakes early, in many small rounds","Each round makes the ideas more trustworthy."]
    ]},
    {id:"d1u14-l1-x4", after:6, type:"mcq", q:"What did the Design Council’s 2019 Framework for Innovation add to the Double Diamond?", options:[
      {t:"Principles, methods, engagement and leadership around the diamonds", ok:true, why:"The diamonds stay in the middle, inside a bigger picture."},
      {t:"A third diamond for marketing", why:"There is no third diamond."},
      {t:"A rule that each phase must take one week", why:"The framework sets no times."},
      {t:"It replaced the four phases with the five d.school modes", why:"The four phases stay. The five modes come from Stanford’s d.school."}
    ]},
    {id:"d1u14-l1-x5", after:9, type:"sort", q:"Which diamond does each d.school mode belong to most?", buckets:["First diamond: the problem","Second diamond: the solution"], items:[
      {t:"Empathize", b:0, why:"Learning about people is Discover."},
      {t:"Define", b:0, why:"Stating the need is the narrow end of the first diamond."},
      {t:"Ideate", b:1, why:"Ideating makes many ideas, and the second diamond opens out."},
      {t:"Prototype", b:1, why:"Building possible solutions is Develop."},
      {t:"Test", b:1, why:"Testing solutions with people is Develop and Deliver."}
    ]},
    {id:"d1u14-l1-x6", after:10, type:"mcq", q:"Which criticism of design thinking did Natasha Jen make in her 2017 talk?", options:[
      {t:"It is sold as a sticky-note recipe that leaves out critique", ok:true, why:"She argued that the “crit”, open critique of real work, matters more than sticky notes."},
      {t:"It is too expensive for small companies", why:"Cost was not her main point."},
      {t:"It should only be used by trained architects and engineers", why:"She did not say that."},
      {t:"It was invented in 2017, so it is still too new and untested to trust", why:"The phrase is much older than 2017."}
    ]},
    {id:"d1u14-l1-x7", after:10, type:"mcq", q:"Don Norman called design thinking “a useful myth”. What did he mean?", options:[
      {t:"Creative people everywhere work this way, but the label helps business value design", ok:true, why:"It is a myth because this way of working isn’t special to designers, and useful because the label opened doors in business."},
      {t:"Design thinking is a lie and should be banned", why:"He called it useful, not harmful."},
      {t:"Only designers can think creatively", why:"His point was the opposite."},
      {t:"Myths are useful in advertising and storytelling, so designers should invent more of them", why:"He wasn’t recommending myths in general."}
    ]},
    {id:"d1u14-l1-x8", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">A</text><path class="d-lup" d="M10 60 L50 30 L90 60 L50 90 Z" stroke-width="1.5"/><path class="d-sage" d="M90 60 L130 30 L170 60 L130 90 Z" stroke-width="1.5"/><path class="d-ink" d="M10 120 H160" stroke-width="2"/><text class="s" x="85" y="140" text-anchor="middle">one pass, left to right</text><text x="178" y="16" font-weight="bold">B</text><path class="d-lup" d="M180 60 L220 30 L260 60 L220 90 Z" stroke-width="1.5"/><path class="d-sage" d="M260 60 L300 30 L338 60 L300 90 Z" stroke-width="1.5"/><path class="d-ink" d="M300 96 C290 130 230 130 222 96" stroke-width="2" stroke-dasharray="4 3"/><text class="s" x="260" y="140" text-anchor="middle">with a loop back</text></svg>', alt:"Two Double Diamond drawings. A has a straight line under it, labeled one pass, left to right. B has a dashed arrow from the second diamond back to the first, labeled with a loop back.", q:"Which drawing shows how real projects use the Double Diamond?", options:[
      {t:"A", why:"The Design Council says the process is not linear."},
      {t:"B", ok:true, why:"A test in the second diamond often sends you back to the problem."}
    ]},
    {id:"d1u14-l1-x9", after:12, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">A</text><rect class="d-lup" x="8" y="26" width="70" height="30" rx="6" stroke-width="1.5"/><text class="s" x="43" y="46" text-anchor="middle">staff guess</text><rect class="d-gold" x="88" y="26" width="70" height="30" rx="6" stroke-width="1.5"/><text class="s" x="123" y="46" text-anchor="middle">ideas</text><rect class="d-rose" x="48" y="66" width="70" height="30" rx="6" stroke-width="1.5"/><text class="s" x="83" y="86" text-anchor="middle">boss votes</text><text x="178" y="16" font-weight="bold">B</text><rect class="d-sage" x="178" y="26" width="70" height="30" rx="6" stroke-width="1.5"/><text class="s" x="213" y="46" text-anchor="middle">meet users</text><rect class="d-gold" x="258" y="26" width="74" height="30" rx="6" stroke-width="1.5"/><text class="s" x="295" y="46" text-anchor="middle">ideas</text><rect class="d-sage" x="218" y="66" width="80" height="30" rx="6" stroke-width="1.5"/><text class="s" x="258" y="86" text-anchor="middle">users test</text><path class="d-ink" d="M218 110 C190 140 300 140 258 100" stroke-width="1.5" stroke-dasharray="4 3"/><text class="s" x="258" y="144" text-anchor="middle">loop again</text></svg>', alt:"Two workshop plans. A: staff guess, ideas, boss votes. B: meet users, ideas, users test, with a dashed arrow labeled loop again.", q:"Which workshop plan answers the fair criticisms of design thinking better?", options:[
      {t:"A", why:"Staff guess, and a vote by the boss is not evidence."},
      {t:"B", ok:true, why:"Real users take part, the test gives evidence, and the plan loops back."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find the real problem", how:["Think of one thing someone asked you to make or fix: a sign, a form, a message.","Ask “why?” three times, and write a problem statement that doesn’t name a solution."]},
     {t:"Spot the process", how:["Find one news story or company page that mentions “design thinking” or “the Double Diamond”.","Does it show work with real users and evidence of results, or only a workshop?"]},
     {t:"Reflect", how:["Which part of the process do you usually skip?","What would change if you looped back once on your next project?"]}
   ], proof:"A saved starting poster, a Double Diamond plan for the Kiln Street brief, a critique of a workshop plan, and two saved versions named Start and Loop 1."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”, Section 2.1 “Introduction”", note:"Optional. How research, concepts and critique fit together in a design process."}],
   sources:[
     {t:"Design Council: Framework for Innovation", url:"https://designcouncil.org.uk/our-resources/framework-for-innovation"},
     {t:"Design Council: The Double Diamond, 15 years on", url:"https://www.designcouncil.org.uk/our-work/projects-programmes/archive/article/double-diamond-15-years/"},
     {t:"Don Norman: Design Thinking: A Useful Myth (2010)", url:"https://jnd.org/design-thinking-a-useful-myth/"},
     {t:"Natasha Jen at 99U (2017), video", url:"https://vimeo.com/228126880"}
   ]
  },
  /* ===================== LESSON 2 · Research ===================== */
  {id:"d1u14-l2", title:"Research: places, people and similar designs", minutes:80,
   hook:{q:"Ama’s poster is a small job. How much research is worth doing before you design it?", options:["An hour or two: the place, a few people and a few similar posters","None: research is only for big projects","A full week of surveys and interviews"], answer:0,
     reveal:"**An hour or two.** A small job still has real people and a real wall. A short look at both saves you from designing the wrong poster well. This lesson shows four quick kinds of research, how to turn what you notice into insights, and how to put your findings on one page."},
   goals:[
     "Do quick research: at your desk, in the place, with people and with similar designs",
     "Turn observations into insights",
     "Ask open questions, not leading ones",
     "Put your findings on one page in the Design Lab"
   ],
   learn:[
    {h:"Research for a small project", body:[
      {lead:"Research sounds big and slow. For a poster or a post, an hour or two is often enough."},
      "**[[design-research|Design research]]** is finding out what you need to know before and while you design: about the people, the place, the message and similar designs. Four kinds work well for small projects:",
      {list:[
        "**[[desk-research|Desk research]]:** reading what already exists, such as last year’s poster, the client’s website, reviews and local news. It also means checking facts you must get right.",
        "**[[field-observation|Field observation]]:** going to the place and watching. Where will the poster hang? What else is there? Who walks past, and how fast?",
        "**Talking to people:** a few short, friendly questions to people from the audience. Five people often teach you more than an afternoon of guessing.",
        "**A [[comparative-audit|comparative audit]]:** collecting similar designs and noting what works and what doesn’t."
      ]},
      {tip:"Write down what you see and hear in people’s own words. “I thought you had to buy something” is more useful than “people are confused”."}
    ]},
    {h:"Observations and insights", body:[
      "An **observation** is what you saw or heard. An **[[design-insight|insight]]** explains what it means for the design. A useful insight has three parts: what you noticed, why it matters, and what it suggests.",
      {table:[["Observation","Insight"],["The café bulletin board is crowded with small white notices.","A white poster will disappear here, so a strong color or a large shape could help it stand out."],["Two parents asked whether children were allowed.","Families aren’t sure they are welcome, so the poster could say it, or show it."],["Last year’s poster used the word “vernissage”.","Art words can make people feel outside, so plain words may welcome more neighbors."]]},
      "An insight is still a guess. It tells you what to try, and testing tells you whether it was right."
    ]},
    {h:"Look at the places", body:[
      {h:"Your turn 1"},
      "Choose three places where a poster like Ama’s could hang: a café, a library, a store window, a bus stop, a school gate. Visit them if you can. If you can’t, use photos you have taken, or picture places you know well.",
      {ol:["For each place, write two **observations**: the light, the distance people stand from the poster, what else is nearby, who passes.","Choose the two most useful observations, and write an **insight** for each: what it means for the design."]},
      "An example answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Library: the bulletin board is by the door, and people pass it in two or three steps. Most notices are A4, white, with small text.\nBakery window: people stand in line for several minutes, about one meter from the glass. The light is bright and comes from behind them, so there are reflections.\nBus stop: people wait a few minutes. A poster here would be seen from three or four meters.\nInsight 1: at the library, people pass in seconds, so the name and “Free” must read from two meters in one glance.\nInsight 2: in the bakery line, people have time to read, so the poster can also carry the dates and the website in a second level.", label:"Example answer to Your turn 1"},
      "Notice how different places ask for different hierarchy. One poster can serve both quick and slow readers, if the levels are clear."
    ]},
    {h:"Audit similar designs", body:[
      "For a comparative audit, collect five to ten designs with a similar job: other open studio posters, gallery flyers, festival posters, local event notices. Photograph them, or save them from the web for private study.",
      "Then look at all of them together and fill in a small table. Notice what they **all** do. That shows the conventions people expect. Also notice what nobody does. That may be a chance to stand out.",
      {table:[["Question","What to write"],["What do I see first?","The first thing, in one or two words"],["How do they show the place and time?","Text, map, icons, size"],["Who seems welcome?","Experts, families, everyone?"],["What works well?","One thing worth learning from"],["What fails?","One thing to avoid"]]},
      {warn:"An audit is for learning, not for copying. If you finish the audit with one poster you love, put it away before you start sketching. The next lesson explains why."}
    ]},
    {h:"Your audit", body:[
      {h:"Your turn 2"},
      "Find **five** posters or flyers for art events, open days or festivals: on walls near you, or on the web. Use the questions in the table above. Then write three sentences:",
      {ol:["What most of them do (a convention).","What none of them do (a possible chance).","One thing you will try, and one you will avoid, in Ama’s poster."]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Convention: four of the five put a large photo of an artwork at the top and the dates small at the bottom.\nNobody: none of them shows people, and none says “free” or “everyone welcome” in large type.\nI will try a poster where the welcome message is as strong as the name, maybe with the yellow flag as a symbol. I will avoid a big artwork photo, because it looks like a gallery advertisement.", label:"Example answer to Your turn 2"},
      "Your findings will depend on where you live. The point is to see the conventions clearly, so that you choose whether to follow them."
    ]},
    {h:"Talking to people", body:[
      "Talking to five people from the audience is the quickest research there is. Keep it short and friendly: two or three minutes each, at the café, the school gate or the bus stop, or by message.",
      "Ask **[[open-question|open questions]]** that people answer in their own words, such as “What would make you stop and read a notice about an art event?” Avoid **[[leading-question|leading questions]]**, which push people toward an answer, such as “Wouldn’t a big photo make you stop?” People are polite, and they often agree with whatever you seem to want.",
      {table:[["Instead of","Ask"],["“Would you come to a free open studios weekend?”","“What do you usually do on weekends around here?”"],["“Don’t you think art events feel unwelcoming?”","“Have you ever been to an art event? What was it like?”"],["“Is the poster clear?”","“What is this poster about?”"]]},
      {tip:"Say who you are and what the notes are for. Don’t write down names, addresses or phone numbers. You need what people say, not who they are."}
    ]},
    {h:"One page of findings", body:[
      "Research only helps if you can see it while you design. Put the most useful findings on one page, for yourself and for Ama.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u14-l2-s4", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a research summary",
       prompt:"Make a one-page research summary for Kiln Street: your problem statement, three insights, one convention and one chance from your audit. Save it as “Research summary”.",
       text:"**A research summary for Kiln Street.**\n\nUse your notes from Your turns 1 and 2. Make sure **Grid** is on.\n\n1. At the top, add the heading “Kiln Street: what we learned” with **＋ Heading**.\n2. Under it, add your problem statement from lesson 1, in one or two lines.\n3. Add **three insight boxes**. For each one, add a light rectangle with **＋ Shape** (such as #FFF3B0), then two texts on it: the observation in small text, and under it the insight in **bold**.\n4. At the bottom, add two short lines from your audit: “Convention: …” and “Chance: …”.\n5. Keep each line short: one idea per line. Check that all text shows ✓ for contrast.\n6. Tap **☆ Save** and name the version **Research summary**. Then tap **Squint test**: can you still see the three insights?",
       rubric:["The page has the problem statement, three insights, one convention and one chance","Each insight box shows the observation and, in bold, what it means for the design","The three insights are still visible in the Squint test","Each line holds one short idea, not a paragraph","All text shows ✓ for contrast in the lab","I saved a version named Research summary"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Page: white. Heading “Kiln Street: what we learned”, 28 pt bold, #2B2B2B.\nProblem statement, 12 pt: “Neighbors who have never visited an artist’s studio need to feel welcome and know it’s free.”\nThree boxes, #FFF3B0, the full width of the grid, about 110 pt tall, with 24 pt between them:\n1. “Library: people pass the board in two or three steps.” (11 pt) Then, 16 pt bold: “The name and ‘Free’ must read in one glance.”\n2. “Two parents asked whether children were allowed.” Then: “Say that families are welcome, in words or with a symbol.”\n3. “Bakery line: people wait several minutes near the glass.” Then: “A second level can carry the dates and the website.”\nBottom, 12 pt: “Convention: a big artwork on top, the dates small at the bottom.” “Chance: nobody says ‘free’ in large type.”\nSquint test: the heading and the three bold insights stay visible.", label:"Model answer to Your turn 3"},
      "Keep this page. In the next lesson your moodboards start from it, and in lesson 4 your criteria for choosing between ideas come from it."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Skipping research because the job is small","Spend an hour: the place, five people, five similar designs"],["Writing observations without insights","Add what each one means for the design"],["Asking leading questions","Ask open questions, and write down people’s own words"],["Copying the best poster from the audit","Use the audit to see conventions, then put it away"],["Keeping findings in your head","Put them on one page you can see while you design"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-research","desk-research","field-observation","comparative-audit","design-insight","open-question","leading-question"]}
    ]}
   ],
   try:[
    {id:"d1u14-l2-x1", after:0, type:"sort", q:"Which kind of research is each activity?", buckets:["Desk research","Field observation","Talking to people"], items:[
      {t:"Reading last year’s poster and the client’s website", b:0, why:"You use what already exists, from your desk."},
      {t:"Standing at the bus stop and noting how long people wait", b:1, why:"You watch in the real place."},
      {t:"Asking three parents whether they would bring children", b:2, why:"You ask people from the audience."},
      {t:"Checking the opening hours in the city’s events list", b:0, why:"You check facts in sources that already exist."},
      {t:"Counting how many notices are on the library board", b:1, why:"You look at the place itself."}
    ]},
    {id:"d1u14-l2-x2", after:1, type:"mcq", q:"Which is an insight, not only an observation?", options:[
      {t:"People pass in two steps, so the message must read in one glance", ok:true, why:"It says what was seen, why it matters and what it suggests."},
      {t:"The board is next to the main door, on the left as you come in from the street", why:"That is an observation with no meaning attached yet."},
      {t:"There are twelve notices on the board", why:"A count is an observation."},
      {t:"I like the library", why:"That is a feeling, not research."}
    ]},
    {id:"d1u14-l2-x3", after:4, type:"mcq", q:"In a comparative audit, all five posters put the dates in small text at the bottom. What does that show?", options:[
      {t:"A convention, which you can follow or break on purpose", ok:true, why:"An audit shows what people expect, so your choice is deliberate."},
      {t:"A rule you must follow", why:"Conventions are common, not required."},
      {t:"That dates don’t matter", why:"Small doesn’t mean unimportant to readers."},
      {t:"That you should copy the best of the five posters as closely as you can", why:"An audit is for learning, not copying."}
    ]},
    {id:"d1u14-l2-x9", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 120"><g stroke-width="1.5"><rect class="d-panel" x="6" y="10" width="60" height="100"/><rect class="d-gold" x="12" y="16" width="48" height="56"/><rect class="d-softf" x="12" y="96" width="30" height="4"/><rect class="d-panel" x="74" y="10" width="60" height="100"/><rect class="d-lup" x="80" y="16" width="48" height="56"/><rect class="d-softf" x="80" y="96" width="30" height="4"/><rect class="d-panel" x="142" y="10" width="60" height="100"/><rect class="d-rose" x="148" y="16" width="48" height="56"/><rect class="d-softf" x="148" y="96" width="30" height="4"/><rect class="d-panel" x="210" y="10" width="60" height="100"/><rect class="d-sage" x="216" y="16" width="48" height="56"/><rect class="d-softf" x="216" y="96" width="30" height="4"/><rect class="d-panel" x="278" y="10" width="58" height="100"/><rect class="d-gold" x="284" y="16" width="46" height="56"/><rect class="d-softf" x="284" y="96" width="30" height="4"/></g></svg>', alt:"Five gallery posters in a row. Each has a large colored picture filling the top half and one short thin line of text near the bottom.", q:"An audit of five gallery posters looks like this. What does it show?", options:[
      {t:"A convention: a big artwork on top, the details small at the bottom", ok:true, why:"All five do it, so people expect it. You can follow it or break it on purpose."},
      {t:"That posters must have a picture on top", why:"A convention is common, not required."},
      {t:"That the details don’t matter to visitors", why:"Small doesn’t mean unimportant to readers."},
      {t:"That one of the five is clearly the best and should be copied for Ama’s poster", why:"An audit is for learning, not copying."}
    ]},
    {id:"d1u14-l2-x10", after:7, type:"mcq", q:"Which question is best for a quick talk with a neighbor about the open studios?", options:[
      {t:"“What would make you stop and read a notice about an art event?”", ok:true, why:"It is open: people answer in their own words, and it doesn’t push them."},
      {t:"“Wouldn’t a big photo of a painting make you stop?”", why:"It is leading: polite people will say yes."},
      {t:"“Do you like art?”", why:"A yes or no answer tells you very little."},
      {t:"“Can I have your phone number, so I can send you the poster when it’s finished?”", why:"You don’t need personal details for this research."}
    ]},
    {id:"d1u14-l2-x11", after:7, type:"sort", q:"Is each question open, or leading?", buckets:["Open","Leading"], items:[
      {t:"What do you usually do on Saturday mornings?", b:0, why:"People answer in their own words."},
      {t:"Don’t you agree the old poster was confusing?", b:1, why:"It asks people to agree."},
      {t:"What did you think the event was, at first?", b:0, why:"It doesn’t suggest an answer."},
      {t:"Wouldn’t a bright color make you feel more welcome?", b:1, why:"It suggests the answer it wants."},
      {t:"How do you usually hear about local events?", b:0, why:"It is open, and the answers show where the poster should hang."}
    ]},
    {id:"d1u14-l2-x12", after:9, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="8" y="16" font-weight="bold">B</text><rect class="d-panel" x="8" y="24" width="150" height="140" stroke-width="1.5"/><rect class="d-softf" x="16" y="34" width="134" height="5"/><rect class="d-softf" x="16" y="44" width="128" height="5"/><rect class="d-softf" x="16" y="54" width="134" height="5"/><rect class="d-softf" x="16" y="64" width="120" height="5"/><rect class="d-softf" x="16" y="74" width="134" height="5"/><rect class="d-softf" x="16" y="84" width="130" height="5"/><rect class="d-softf" x="16" y="94" width="134" height="5"/><rect class="d-softf" x="16" y="104" width="110" height="5"/><rect class="d-softf" x="16" y="114" width="134" height="5"/><rect class="d-softf" x="16" y="124" width="126" height="5"/><rect class="d-softf" x="16" y="134" width="118" height="5"/><text x="178" y="16" font-weight="bold">A</text><rect class="d-panel" x="178" y="24" width="154" height="140" stroke-width="1.5"/><rect class="d-inkf" x="186" y="32" width="110" height="10"/><rect class="d-gold" x="186" y="50" width="138" height="30" stroke-width="1"/><rect class="d-softf" x="192" y="57" width="80" height="4"/><rect class="d-inkf" x="192" y="67" width="112" height="7"/><rect class="d-gold" x="186" y="88" width="138" height="30" stroke-width="1"/><rect class="d-softf" x="192" y="95" width="80" height="4"/><rect class="d-inkf" x="192" y="105" width="112" height="7"/><rect class="d-gold" x="186" y="126" width="138" height="30" stroke-width="1"/><rect class="d-softf" x="192" y="133" width="80" height="4"/><rect class="d-inkf" x="192" y="143" width="112" height="7"/></svg>', alt:"Two research summaries. B is one long block of even gray lines. A has a dark heading and three highlighted boxes, each with a thin line and a bold line under it.", q:"Which research summary will help you more while you design?", options:[
      {t:"A", ok:true, why:"The insights are in bold, one per box, so you can find them at a glance."},
      {t:"B", why:"Everything looks the same, so the useful findings are hidden."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Five-person research", how:["Ask five people one open question about something you want to design, such as “What would make you stop and read a notice about this?”","Write their answers in their own words, then write two insights."]},
     {t:"One place, two observations", how:["Choose a bulletin board, store window or screen you pass every day.","Write two observations and one insight: what would a notice need to work there?"]},
     {t:"Reflect", how:["Did any answer surprise you?","Which insight would change a design the most?"]}
   ], proof:"Notes from three places, an audit of five designs, and a one-page research summary saved in the lab as Research summary."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. Its research part matches this lesson."}]
  },
  /* ===================== LESSON 3 · Moodboards ===================== */
  {id:"d1u14-l11", title:"Moodboards: choosing a direction", minutes:65,
   hook:{q:"A designer shows a client a page of photos, colors, letter shapes and a few words, before any poster exists. What is it mainly for?", options:["Agreeing on the feeling and direction before hours of work","Showing the finished poster early","Collecting designs to copy"], answer:0,
     reveal:"**Agreeing on a direction.** This is a moodboard. It is cheaper to disagree about a page of references than about a finished poster. This lesson shows how to build moodboards that help you choose a direction, and how to use other people’s work as reference without copying it."},
   goals:[
     "Explain what a moodboard is for, and how it differs from a style tile",
     "Choose feeling words and link each direction to the brief",
     "Spot problems in a moodboard: no direction, copying and rights",
     "Build two contrasting moodboards in the Design Lab"
   ],
   learn:[
    {h:"What a moodboard is", body:[
      "A **[[moodboard|moodboard]]** is one page of images, colors, typefaces, textures and a few words that shows the feeling and direction of a design before you design it. It answers “What should this feel like?” rather than “What should this look like exactly?”",
      {fig:'<svg viewBox="0 0 340 230"><rect class="d-panel" x="6" y="6" width="328" height="218" rx="8" stroke-width="2"/><rect class="d-gold" x="18" y="18" width="120" height="84" stroke-width="1.5"/><circle class="d-rose" cx="58" cy="60" r="22" stroke-width="1.5"/><rect class="d-sage" x="146" y="18" width="80" height="120" stroke-width="1.5"/><path class="d-soft" d="M150 120 Q186 60 222 120" stroke-width="2"/><rect class="d-lup" x="234" y="18" width="88" height="56" stroke-width="1.5"/><rect class="d-rose" x="18" y="112" width="36" height="36" stroke-width="1.5"/><rect class="d-gold" x="60" y="112" width="36" height="36" stroke-width="1.5"/><rect class="d-inkf" x="102" y="112" width="36" height="36"/><text x="234" y="100" font-weight="bold" transform="scale(1)">Aa</text><text class="s" x="264" y="100">display</text><text x="234" y="128">Aa</text><text class="s" x="264" y="128">body</text><text class="s" x="18" y="176">warm · handmade · open door</text><text class="s" x="18" y="200">clay, sunlight, a yellow flag</text></svg>', alt:"A moodboard: three image areas of different sizes, a row of three color squares, two type samples labeled display and body, and the words warm, handmade, open door, and clay, sunlight, a yellow flag.", cap:"A moodboard has images, colors, type and words. It shows a feeling, not a layout."},
      {list:[
        "**Images:** photos and textures that carry the feeling: clay, hands at work, a sunny doorway.",
        "**Colors:** three to six swatches, perhaps taken from the images (Unit 4).",
        "**Type:** one or two typeface samples (Unit 5).",
        "**Words:** three feeling words, such as *warm, handmade, open*."
      ]},
      "Moodboards are common in fashion, interiors, film and graphic design. Researchers such as Steve Garner and Deana McDonagh-Philp (2001) have studied how design students use them to understand and explain a problem, not only to decorate a presentation."
    ]},
    {h:"Two or three directions", body:[
      "One moodboard can only say yes or no. Two or three different boards let a client or a team **choose a direction**. Make them clearly different: “warm and handmade”, “bright and playful”, “calm and modern”.",
      "Label each board with its three words and one sentence linking it to the brief. For example: *“Warm and handmade: the studios are a real workplace, with clay and tools, and visitors are guests.”*",
      "Web designers use a related tool, the **[[style-tile|style tile]]**, shared by the designer Samantha Warren in 2012. It shows real interface pieces, such as a button, a heading and a color set, in one style, but no full page. A moodboard collects references; a style tile already shows your own design pieces.",
      {tip:"Free ways to make a moodboard: paper, scissors and glue; an album in your phone’s photo app; the Design Lab; a free Penpot file (needs a computer); or an online pinboard service."}
    ]},
    {h:"Words for two directions", body:[
      {h:"Your turn 1"},
      "Before you collect any images, plan two clearly different directions for Ama’s poster in your notes. For each direction, write:",
      {ol:["Three **feeling words**.","One sentence that links the direction to the brief, using one insight from your research summary (lesson 2).","Two colors, described in words, such as “clay brown” or “sky blue”.","One kind of typeface for headings, such as a serif, a rounded sans or a bold geometric sans.","Two image ideas: what you would photograph, or which pattern you would use."]},
      "An example answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Direction A: warm · handmade · open door.\nSentence: “The studios are real workplaces, and visitors are guests. People pass the library board quickly, so one warm image and a big welcome must do the work.”\nColors: clay brown, cream.\nHeadings: a classic serif, such as EB Garamond.\nImages: hands shaping clay; a wooden door open in the sun.\n\nDirection B: bright · playful · local.\nSentence: “A neighborhood party with art in it, because parents asked whether children could come.”\nColors: sunny yellow, sky blue.\nHeadings: a bold geometric sans, such as Jost.\nImages: children drawing; a street with bunting.", label:"Example answer to Your turn 1"},
      "Each sentence points back to something people said or did. A direction you can explain is easier for a client to choose."
    ]},
    {h:"References, not copies", body:[
      "A moodboard is made of other people’s work. That is fine for private reference, but it brings two risks.",
      {list:[
        "**Copying by accident.** When one reference is very strong, your ideas drift toward it. Look at the board for feeling, then close it while you sketch.",
        "**Rights.** Photos and artworks on your board belong to their makers. Keep the board for yourself or your client, credit sources if you show it, and don’t use the images in the final design unless their license allows it ({{reuse-in-design|reuse in design}}, Unit 1)."
      ]},
      "If your research includes another culture’s patterns or symbols, learn what they mean and who uses them before they go on a board ({{respectful-borrowing|respectful borrowing}}, Unit 2). AI image tools can help sketch a mood, but label such images and don’t present them as real places or people ({{ai-images-design|AI images}}, Unit 8)."
    ]},
    {h:"Spot the problems", body:[
      {h:"Your turn 2"},
      "Tomás made this moodboard for a community garden’s open day. The garden wants new volunteers of all ages. In your notes, find **four** problems, and write a fix for each.",
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-panel" x="4" y="4" width="332" height="206" rx="8" stroke-width="2"/><rect class="d-gold" x="14" y="14" width="100" height="62" stroke-width="1.5"/><text class="s" x="64" y="40" text-anchor="middle">famous photo</text><text class="s" x="64" y="58" text-anchor="middle">“use on poster!”</text><rect class="d-sage" x="120" y="14" width="100" height="62" stroke-width="1.5"/><text class="s" x="170" y="40" text-anchor="middle">AI image:</text><text class="s" x="170" y="58" text-anchor="middle">“volunteers”</text><rect class="d-rose" x="226" y="14" width="100" height="62" stroke-width="1.5"/><text class="s" x="276" y="40" text-anchor="middle">pattern from</text><text class="s" x="276" y="58" text-anchor="middle">a sacred cloth</text><rect class="d-gold" x="14" y="88" width="20" height="20" stroke-width="1"/><rect class="d-rose" x="40" y="88" width="20" height="20" stroke-width="1"/><rect class="d-sage" x="66" y="88" width="20" height="20" stroke-width="1"/><rect class="d-lup" x="92" y="88" width="20" height="20" stroke-width="1"/><rect class="d-inkf" x="118" y="88" width="20" height="20" stroke-width="1"/><rect class="d-panel" x="144" y="88" width="20" height="20" stroke-width="1"/><rect class="d-rose" x="170" y="88" width="20" height="20" stroke-width="1"/><rect class="d-gold" x="196" y="88" width="20" height="20" stroke-width="1"/><rect class="d-sage" x="222" y="88" width="20" height="20" stroke-width="1"/><rect class="d-lup" x="248" y="88" width="20" height="20" stroke-width="1"/><rect class="d-inkf" x="274" y="88" width="20" height="20" stroke-width="1"/><rect class="d-rose" x="300" y="88" width="20" height="20" stroke-width="1"/><rect class="d-lup" x="14" y="122" width="100" height="78" stroke-width="1.5"/><text class="s" x="64" y="165" text-anchor="middle">neon party</text><rect class="d-panel" x="120" y="122" width="100" height="78" stroke-width="1.5"/><text class="s" x="170" y="165" text-anchor="middle">gray office</text><rect class="d-gold" x="226" y="122" width="100" height="78" stroke-width="1.5"/><text class="s" x="276" y="165" text-anchor="middle">old map</text></svg>', alt:"A moodboard. Top row: a famous photo with the note use on poster, an AI image labeled volunteers, and a pattern from a sacred cloth. Middle: a row of twelve color squares in many colors. Bottom row: three images labeled neon party, gray office and old map. There are no feeling words.", cap:"Tomás’s moodboard for a community garden open day."},
      "An answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. The famous photo is marked “use on poster”. Keep it as a private reference only; use your own photos, or ones whose license allows it.\n2. The AI image is labeled “volunteers”, but they are not real people from the garden. Label it as AI, or use real photos taken with people’s permission.\n3. The pattern comes from a sacred cloth. Learn what it means and who uses it before it goes on a board, or leave it out.\n4. Twelve colors and images that point everywhere (a neon party, a gray office, an old map): there is no direction. Split them into two or three boards, each with three to six colors.\n5. There are no feeling words and no sentence linking the board to the brief. Add three words and one sentence about new volunteers of all ages.", label:"Answer to Your turn 2"},
      "Any four of these five is a strong answer. Problems 1 to 3 are about respect and rights. Problems 4 and 5 are about direction."
    ]},
    {h:"Build a moodboard", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u14-l2-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: two moodboards",
       prompt:"Build two clearly different moodboards for Kiln Street Open Studios, save each one with a name, and compare them.",
       text:"**Two moodboards for Kiln Street.**\n\nMake sure **Grid** is on.\n\n1. Use your three feeling words for direction A from Your turn 1, such as *warm, handmade, open*. Add them with **＋ Text** at the bottom of the page.\n2. Add four images with **＋ Image**, in different sizes. Use your own photos (clay, doorways, hands, streets), or patterns. Under **Pattern colors**, choose **Custom** colors that match your words.\n3. Add three or four color squares with **＋ Shape**.\n4. Add two type samples, “Aa Kiln Street”, in two different typefaces: one for headings, one for small text.\n5. Write one sentence that links direction A to the brief.\n6. Tap **☆ Save** and name the version **Board A**.\n7. Now change the board into a clearly different direction B, such as *bright, playful, local*: new words, colors, typefaces and images. Save it as **Board B**.\n8. Under **Board B**, choose **Board A** in **Compare with…**.",
       rubric:["Each board has images, color swatches, two type samples and three feeling words","Each board has one sentence linking it to the brief","Boards A and B are clearly different directions","The images are my own, patterns, or kept private for reference","I saved two versions named Board A and Board B","I compared them with Compare with…"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Board A, warm and handmade: a large photo of a clay pot on a wheel, a pattern in brown and cream, a photo of an open wooden door in sun, a close-up of a hand with paint. Colors #8A4B2A (clay), #F2E6D0 (cream), #E8B931 (flag yellow), #2B2B2B. Type: EB Garamond for headings, a humanist sans for small text. Words: warm · handmade · open door. Sentence: “The studios are real workplaces, and visitors are guests.”\nBoard B, bright and playful: a pattern of dots in yellow and blue, a photo of children drawing, a street with bunting. Colors #FFD23F, #3A86FF, #FF6B6B, white. Type: a bold geometric sans and a rounded sans. Words: bright · playful · local. Sentence: “A neighborhood party with art in it.”", label:"Model answer to Your turn 3"},
      "Both boards fit the brief, in different ways. Showing both to Ama would let her choose: a calm invitation, or a party. That choice is hers to make, and it saves you from designing the wrong poster well."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["One moodboard full of everything you like","Two or three boards, each one clear direction"],["Boards with no words","Add three feeling words and one sentence linking to the brief"],["Copying the best reference","Use boards for feeling; close them while you sketch"],["Using board images in the final design","Use your own images or ones whose license allows it"],["AI images shown as real people or places","Label them, or use real photos taken with permission"]]}
    ]},
    {h:"Key words", body:[
      {terms:["moodboard","style-tile"]}
    ]}
   ],
   try:[
    {id:"d1u14-l2-x4", after:0, type:"mcq", q:"What is a moodboard mainly for?", options:[
      {t:"Agreeing on the feeling and direction early", ok:true, why:"It answers “What should this feel like?”"},
      {t:"Showing the exact final layout", why:"That is a comp or a mockup, not a moodboard."},
      {t:"Storing every image you like", why:"A board full of everything gives no direction."},
      {t:"Choosing which artwork to copy into the design", why:"References are for feeling, not copying."}
    ]},
    {id:"d1u14-l2-x5", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="120" rx="6" stroke-width="1.5"/><rect class="d-sage" x="16" y="32" width="60" height="44" stroke-width="1"/><rect class="d-lup" x="82" y="32" width="68" height="44" stroke-width="1"/><rect class="d-sage" x="16" y="84" width="22" height="22" stroke-width="1"/><rect class="d-lup" x="42" y="84" width="22" height="22" stroke-width="1"/><rect class="d-panel" x="68" y="84" width="22" height="22" stroke-width="1"/><text class="s" x="16" y="132">calm · clean · trust</text><text x="178" y="16" font-weight="bold">B</text><rect class="d-panel" x="178" y="24" width="154" height="120" rx="6" stroke-width="1.5"/><circle class="d-rose" cx="204" cy="52" r="18" stroke-width="1"/><rect class="d-gold" x="230" y="32" width="40" height="40" stroke-width="1" transform="rotate(12 250 52)"/><path class="d-lup" d="M282 34 L320 70 L282 70 Z" stroke-width="1"/><rect class="d-rose" x="186" y="84" width="22" height="22" stroke-width="1"/><rect class="d-gold" x="212" y="84" width="22" height="22" stroke-width="1"/><rect class="d-inkf" x="238" y="84" width="22" height="22"/><text class="s" x="186" y="132">loud · wild · party</text></svg>', alt:"Two moodboards. A has calm rectangles in green and blue, three soft swatches and the words calm, clean, trust. B has a tilted square, a circle and a triangle in rose and gold, bright swatches and the words loud, wild, party.", q:"The brief is a flyer for a new dental clinic that wants nervous patients to feel safe. Which board fits better?", options:[
      {t:"A", ok:true, why:"Calm shapes, soft colors and the words calm, clean, trust match nervous patients."},
      {t:"B", why:"Loud, wild and party could make nervous patients more anxious."}
    ]},
    {id:"d1u14-l2-x6", after:1, type:"mcq", q:"Why make two or three moodboards instead of one?", options:[
      {t:"So the client or team can choose between clear directions", ok:true, why:"One board only allows yes or no."},
      {t:"Because a client must approve exactly three boards before work can start", why:"There is no such rule; boards are a tool for choosing."},
      {t:"So you can combine every board into the final design, and nobody is disappointed", why:"Mixing every direction usually gives no direction."},
      {t:"Because one board can only hold a few images", why:"The number of images isn’t the reason."}
    ]},
    {id:"d1u14-l2-x7", after:4, type:"mcq", q:"Hana’s moodboard uses a photographer’s photo found on the web. The client loves it. What should she do?", options:[
      {t:"Keep it as a reference, and use licensed images or her own in the final", ok:true, why:"The photo belongs to its maker; the license decides any reuse."},
      {t:"Put it in the final poster, since it was on a public website", why:"Public doesn’t mean free to use."},
      {t:"Trace it closely, so it counts as her own drawing", why:"A close copy can still break the maker’s rights."},
      {t:"Remove the photographer’s name from the board", why:"Credit should stay with the source."}
    ]},
    {id:"d1u14-l2-x8", after:1, type:"match", q:"Match each tool to what it shows.", pairs:[
      ["Moodboard","A collected feeling: images, colors, type, words","It collects references, not your own design yet."],
      ["Style tile","Your own interface pieces in one style, without a full page","It shows buttons, headings and colors that you made."],
      ["Comparative audit","How similar designs handle the same job","It shows conventions and gaps."]
    ]},
    {id:"d1u14-l11-x1", after:4, type:"mcq", q:"Tomás wants a pattern from another culture’s sacred cloth on his moodboard. What should he do first?", options:[
      {t:"Learn what it means and who uses it, and leave it out if borrowing it isn’t right", ok:true, why:"Respectful borrowing starts with knowing what a pattern means to the people who use it."},
      {t:"Use it, because moodboards are private", why:"A board shapes the final design, so the question comes back later."},
      {t:"Change its colors so nobody recognizes it", why:"Hiding where it comes from doesn’t make the borrowing respectful."},
      {t:"Add it, and credit “traditional pattern” in small text under the image on the final poster", why:"A vague credit doesn’t answer what it means or whether it is right to use."}
    ]},
    {id:"d1u14-l11-x2", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="120" rx="6" stroke-width="1.5"/><rect class="d-gold" x="16" y="32" width="64" height="48" stroke-width="1"/><rect class="d-rose" x="86" y="32" width="64" height="48" stroke-width="1"/><rect class="d-gold" x="16" y="88" width="20" height="20" stroke-width="1"/><rect class="d-rose" x="40" y="88" width="20" height="20" stroke-width="1"/><rect class="d-panel" x="64" y="88" width="20" height="20" stroke-width="1"/><text class="s" x="16" y="132">warm · handmade · open</text><text x="178" y="16" font-weight="bold">B</text><rect class="d-panel" x="178" y="24" width="154" height="120" rx="6" stroke-width="1.5"/><rect class="d-lup" x="186" y="32" width="40" height="30" stroke-width="1"/><circle class="d-rose" cx="250" cy="47" r="15" stroke-width="1"/><rect class="d-sage" x="272" y="32" width="52" height="30" stroke-width="1"/><path class="d-gold" d="M186 110 L206 72 L226 110 Z" stroke-width="1"/><rect class="d-inkf" x="232" y="74" width="30" height="36"/><rect class="d-gold" x="268" y="74" width="56" height="20" stroke-width="1" transform="rotate(-8 296 84)"/><rect class="d-lup" x="186" y="118" width="14" height="14" stroke-width="1"/><rect class="d-rose" x="204" y="118" width="14" height="14" stroke-width="1"/><rect class="d-sage" x="222" y="118" width="14" height="14" stroke-width="1"/><rect class="d-gold" x="240" y="118" width="14" height="14" stroke-width="1"/><rect class="d-inkf" x="258" y="118" width="14" height="14" stroke-width="1"/><rect class="d-panel" x="276" y="118" width="14" height="14" stroke-width="1"/><rect class="d-rose" x="294" y="118" width="14" height="14" stroke-width="1"/><rect class="d-sage" x="312" y="118" width="14" height="14" stroke-width="1"/></svg>', alt:"Two moodboards. A has two warm images, three soft swatches and the words warm, handmade, open. B has six mixed shapes in many colors, a row of eight swatches and no words.", q:"Which moodboard gives a clear direction?", options:[
      {t:"A", ok:true, why:"It has a few related images and colors, and three words that name the feeling."},
      {t:"B", why:"It has many colors, mixed images and no words, so a client can’t tell what it should feel like."}
    ]},
    {id:"d1u14-l11-x3", after:2, type:"sort", q:"Does each item belong on a moodboard?", buckets:["Belongs","Doesn’t belong"], items:[
      {t:"Three feeling words", b:0, why:"They name the direction."},
      {t:"Three to six color swatches", b:0, why:"Colors carry much of the feeling."},
      {t:"Every word of the final poster, in its final place", b:1, why:"That is a layout, not a moodboard."},
      {t:"One or two typeface samples", b:0, why:"Type sets the tone too."},
      {t:"A sentence linking the board to the brief", b:0, why:"It explains why this direction fits."},
      {t:"The client’s budget and deadlines", b:1, why:"Those belong in the project summary."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A moodboard for something real", how:["Choose something you might design soon: a birthday invitation, a sign for a club, a social post.","Make two small moodboards on paper or in your phone’s photo app, with three words each."]},
     {t:"Name the direction", how:["Find two ads or posters for similar things, such as two cafés.","Write three feeling words for each. Are they really different directions?"]},
     {t:"Reflect", how:["Which direction would you choose for your own project, and why?","Which reference did you have to put away so you wouldn’t copy it?"]}
   ], proof:"Plans for two directions, notes on Tomás’s moodboard, and two moodboards saved in the lab as Board A and Board B."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. The process around this lesson: research before it, concepts after it."}],
   sources:[
     {t:"A List Apart: Style Tiles and How They Work (Warren, 2012)", url:"https://alistapart.com/article/style-tiles-and-how-they-work"}
   ]
  },
  /* ===================== LESSON 3 · Many ideas before one ===================== */
  {id:"d1u14-l3", title:"Many ideas before one", minutes:70,
   hook:{q:"In a 2010 study, people with little or no design experience designed web banner ads. One group made three ads at a time and got feedback on all three. The other made one at a time. Which group made better final ads?", options:["The group that made three at a time","The group that made one at a time","There was no difference"], answer:0,
     reveal:"**Three at a time.** In Steven Dow and colleagues’ study at Stanford, the “parallel” group’s final ads got more clicks and higher expert ratings, and their ideas were more varied. They also felt more confident afterward. This lesson is about making many different ideas before you choose one, and then choosing well."},
   goals:[
     "Explain divergent and convergent thinking, and when to use each",
     "Recognize design fixation and ways to avoid it",
     "Make many varied ideas with thumbnails and Crazy 8s",
     "Choose between ideas with criteria from the brief"
   ],
   learn:[
    {h:"Open out, then narrow", body:[
      {lead:"Both diamonds in lesson 1 open out and then narrow. Those two movements are two different kinds of thinking."},
      "The psychologist J. P. Guilford studied creativity from 1950 onward. He separated two kinds of thinking. **[[divergent-thinking|Divergent thinking]]** produces many different answers to one question: “What could this poster look like?” **[[convergent-thinking|Convergent thinking]]** finds the best answer: “Which of these does the job?”",
      {fig:'<svg viewBox="0 0 340 170"><path class="d-lup" d="M20 85 L160 20 L160 150 Z" stroke-width="2"/><path class="d-sage" d="M160 20 L320 85 L160 150 Z" stroke-width="2"/><circle class="d-inkf" cx="22" cy="85" r="5"/><circle class="d-softf" cx="140" cy="36" r="5"/><circle class="d-softf" cx="146" cy="62" r="5"/><circle class="d-softf" cx="140" cy="88" r="5"/><circle class="d-softf" cx="146" cy="112" r="5"/><circle class="d-softf" cx="140" cy="136" r="5"/><circle class="d-inkf" cx="316" cy="85" r="6"/><text x="90" y="100" text-anchor="middle" font-weight="bold">Diverge</text><text class="s" x="90" y="116" text-anchor="middle">many, different,</text><text class="s" x="90" y="130" text-anchor="middle">no judging</text><text x="232" y="80" text-anchor="middle" font-weight="bold">Converge</text><text class="s" x="232" y="96" text-anchor="middle">compare, choose,</text><text class="s" x="232" y="110" text-anchor="middle">combine</text></svg>', alt:"A shape that widens from one point to a column of five dots, labeled Diverge: many, different, no judging. Then it narrows to one point, labeled Converge: compare, choose, combine.", cap:"Keep the two kinds of thinking apart. Judging too early stops the ideas."},
      "Both are needed. The mistake is mixing them: judging each idea while you are still making ideas. Then every idea dies before the next one is born."
    ]},
    {h:"The first-idea trap", body:[
      "Your first idea is usually the most obvious one, the one anybody would think of. It is not always bad, but you can’t know until you have others to compare it with.",
      "Worse, a strong first idea, or a strong example, can block new ones. In a 1991 study, David Jansson and Steven Smith showed engineering students an example design before a task. The students copied features of the example, even features the instructions said were flawed. They called this **[[design-fixation|design fixation]]**: getting stuck on one idea or example without noticing.",
      "Ways to avoid fixation:",
      {list:[
        "Put moodboards and references away while you sketch.",
        "Set a number, such as eight ideas, and don’t stop at a good one.",
        "Change one big thing on purpose each time (see below).",
        "Take a break, and start again from the problem statement, not from your last sketch."
      ]}
    ]},
    {h:"Rules for opening out", body:[
      "In 1953 the advertising executive Alex Osborn published rules for **[[brainstorming|brainstorming]]**: don’t judge during the session, aim for quantity, welcome wild ideas, and build on other people’s ideas.",
      "The rules are useful. But research found a problem with the group form. In 1987 Michael Diehl and Wolfgang Stroebe compared real brainstorming groups with the same number of people working alone, whose ideas were then pooled. The people working alone produced more ideas. A main reason is **[[production-blocking|production blocking]]**: in a group, only one person can speak at a time, so others wait and forget their ideas.",
      "So a strong method is to work alone first, then share. **[[brainwriting|Brainwriting]]**, where everyone writes ideas silently before anyone speaks, does this. It also gives quieter people an equal voice.",
      {tip:"For a group: five minutes of silent sketching each, then share. For yourself: the same, with a timer."}
    ]},
    {h:"Ways to make variety", body:[
      "Quick, small sketches, or **[[thumbnail-sketch|thumbnails]]** (Unit 1), are the cheapest way to make many ideas. One popular exercise is **[[crazy-eights|Crazy 8s]]**: fold a sheet of paper into eight panels and sketch one idea in each, about one minute per panel. It is described in the book *Sprint* (2016) by Jake Knapp, John Zeratsky and Braden Kowitz of Google Ventures, where each person sketches eight variations of their strongest idea in eight minutes. Many teams also use it for eight different ideas, as you will here.",
      "To make your ideas really different, change one **big** thing each time:",
      {table:[["Change","Example for Ama’s poster"],["What leads","Type only; a big photo; a big symbol (the yellow flag)"],["Scale","One huge word; or many small things"],["Crop","Show a whole studio; or one hand with clay, very close"],["Color","Yellow on black; or soft clay colors"],["Words","“Open Studios”; or “Come in. It’s free.”"],["Layout","Centered; or one strong column on the left"]]},
      "Moving the same headline a little higher is not a new idea. It is a version of the same idea. Lesson 9 is about versions."
    ]},
    {h:"Eight in eight", body:[
      {h:"Your turn 1"},
      "Do Crazy 8s for Ama’s poster. Fold a sheet of A4 or Letter paper in half three times, so it has eight panels. Set a timer for eight minutes.",
      {ol:["Sketch one poster idea in each panel, about one minute each. Use boxes for pictures and lines for text.","Make each panel different in a big way: change what leads, the scale, the crop, the color or the words.","Don’t stop at a good idea, and don’t erase. Then photograph the sheet."]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {fig:'<svg viewBox="0 0 340 186"><rect class="d-panel" x="4" y="4" width="332" height="178" stroke-width="2"/><path class="d-soft" d="M87 4 V182 M170 4 V182 M253 4 V182 M4 93 H336" stroke-width="1.5"/><rect class="d-inkf" x="16" y="14" width="58" height="12"/><rect class="d-softf" x="16" y="32" width="40" height="5"/><rect class="d-softf" x="16" y="70" width="58" height="5"/><path class="d-ink" d="M110 18 V70 M110 18 L140 28 L110 38" stroke-width="2.5"/><rect class="d-softf" x="100" y="76" width="50" height="5"/><text x="211" y="58" text-anchor="middle" font-weight="bold" transform="translate(0 0)">OPEN</text><rect class="d-softf" x="186" y="70" width="50" height="5"/><circle class="d-soft" cx="294" cy="40" r="22" stroke-width="1.5"/><rect class="d-softf" x="270" y="72" width="50" height="5"/><rect class="d-soft" x="12" y="102" width="66" height="44" stroke-width="1.5"/><rect class="d-inkf" x="12" y="152" width="66" height="10"/><text class="s" x="128" y="140" text-anchor="middle">Come in.</text><text class="s" x="128" y="156" text-anchor="middle">It’s free.</text><rect class="d-softf" x="180" y="102" width="14" height="70"/><rect class="d-softf" x="200" y="110" width="40" height="5"/><rect class="d-softf" x="200" y="122" width="34" height="5"/><path class="d-ink" d="M266 166 L300 108 L334 166 Z" stroke-width="1.5"/><rect class="d-softf" x="276" y="150" width="46" height="5"/></svg>', alt:"A sheet folded into eight panels, each a different rough poster: a bold title with small lines; a big flag shape; the word OPEN alone; a circle like a pot; a large photo box with a dark bar; only the words Come in, It’s free; a tall strip on the left with text beside it; a triangle like a roof over text.", cap:"An example Crazy 8s sheet. Every panel changes something big."},
      "If two of your panels look almost the same, notice it. Next time, change what leads in one of them. It doesn’t matter if some ideas are weak. The weak ones make the strong ones visible."
    ]},
    {h:"Parallel, not one at a time", body:[
      "Look at the hook study more closely. In 2010 Steven Dow and colleagues asked 33 people, none of them professional designers, to design a banner ad for a magazine. Everyone made five prototypes and one final ad, in the same time, with the same amount of feedback.",
      {list:[
        "The **serial** group made one prototype, got feedback, made the next, and so on.",
        "The **parallel** group made three prototypes, got feedback on all three, then made two more, then the final ad."
      ]},
      "The parallel group’s final ads got more clicks when they ran online, and experts rated them higher. Their prototypes were more different from one another, and they felt more confident about design afterward. Eight of the 17 people in the serial group described the feedback as negative; nobody in the parallel group did.",
      "The researchers suggest a reason: when you have several ideas, feedback is about the ideas, not about you. This way of working is called **[[parallel-prototyping|parallel prototyping]]**. It was one study of non-professionals, so treat it as good evidence, not as a law."
    ]},
    {h:"Narrowing with criteria", body:[
      "Now switch to convergent thinking. Don’t choose by what you like best. Choose by what the brief needs.",
      {ol:["Take three or four **criteria** from the brief and your problem statement. For Ama: *stops a passer-by*, *says free and welcome*, *feels friendly to non-experts*, *works in A4 color*.","Score each idea from 1 to 3 on each criterion.","Keep the two or three highest. Look for a **combination**: the layout of one with the words of another.","Keep the others. A rejected idea is often useful later, or for a different job."]},
      "Teams often use **[[dot-voting|dot voting]]**: everyone gets a few sticky dots and puts them on the ideas they prefer. It is quick, but people copy the dots already placed, and the loudest taste wins. Vote silently and at the same time, and vote against the criteria, not for favorites."
    ]},
    {h:"Score your eight", body:[
      {h:"Your turn 2"},
      "Use your Crazy 8s sheet. In your notes, make a small table with your eight ideas as rows and these criteria as columns: **stops a passer-by**, **says free and welcome**, **friendly to non-experts**.",
      {ol:["Score each idea 1, 2 or 3 on each criterion. Add up the scores.","Choose the top **three**, and write one sentence for each: why it might work.","Write one possible combination of two ideas."]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Idea 2, big flag: stops 3, free 1, friendly 2 = 6\nIdea 3, OPEN alone: stops 3, free 1, friendly 2 = 6\nIdea 6, “Come in. It’s free.”: stops 2, free 3, friendly 3 = 8\nIdea 5, big photo: stops 2, free 1, friendly 2 = 5\n(the other four scored 4 or 5)\nTop three: 6, 2 and 3.\n6 might work because it speaks to people who think they don’t belong.\n2 might work because the flag is what visitors follow on the day.\n3 might work because one big word reads from far away.\nCombination: the big yellow flag of idea 2 with the words “Come in. It’s free.” from idea 6.", label:"Example answer to Your turn 2"},
      "Notice that the winner isn’t the most striking idea. It is the one that best answers the problem statement. The combination keeps the striking part of another idea too."
    ]},
    {h:"Three directions in the lab", body:[
      "Now build your top three ideas quickly, side by side, as the parallel group did.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u14-l3-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: three directions",
       prompt:"Build three clearly different directions for the Kiln Street poster, save them as Idea A, Idea B and Idea C, compare two of them, and mark the strongest as ★ best.",
       text:"**Three directions for Kiln Street.**\n\n**Words to use** (the same as in lesson 1):\nKiln Street Open Studios\n18 artists open their doors\nSaturday and Sunday, October 9 and 10\n11 a.m. to 5 p.m.\nFree, and everyone is welcome\nFollow the yellow flags\nMap and artists: kilnstreet.example\n\nMake sure **Grid** is on. Spend no more than about ten minutes on each direction: these are rough builds, not finished posters. If the task opens with your earlier work on it, choose **Blank poster** under **Start from** to begin on an empty page.\n\n**The yellow flag on a light page.** Yellow #E8B931 on white or cream fails, because symbols need 3 : 1 (the lab shows ⚠ under **Color**). Either put the yellow flag on a dark shape added before it, such as a #2B2B2B circle (7.70 : 1), or color the flag deep mustard #8C6A00 (5.03 : 1 on white, 4.07 : 1 on cream #F2E6D0).\n\n**Keep the flag on the page.** The A4 page is 595 wide and 842 tall, with 36 margins. After you resize a symbol, check its numbers: X at least 36, X + Width at most 559, and Y + Width at most 806 (a symbol is as tall as it is wide). For example, a flag 160 wide fits at X 380, Y 40.\n\n1. Build your first top idea. Tap **☆ Save** and name it **Idea A**.\n2. Change the page into your second idea. Change what leads, the scale or the words in a big way, not only small moves. Save it as **Idea B**.\n3. Do the same for your third idea, and save it as **Idea C**.\n4. Under **Idea C**, choose **Idea A** in **Compare with…** and drag the line.\n5. Score the three ideas against your criteria from Your turn 2. Tap **☆ Mark best** on the strongest one.",
       rubric:["I saved Idea A, Idea B and Idea C, and compared two of them with Compare with…","The three ideas differ in a big way: what leads, scale, crop, color or words","Each idea includes the event name, the dates and “Free, and everyone is welcome”","I marked the idea that best meets my criteria as ★ best","All text shows ✓ for contrast in the lab","Every symbol, such as the flag, shows ✓ for contrast (symbols need 3 : 1) and stays inside the page margins"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Idea A (flag leads): a yellow flag symbol 300 pt tall on a black page. “Kiln Street Open Studios” in white bold under it. Dates and “Free” in yellow.\nIdea B (words lead): cream page, #F2E6D0. “Come in. It’s free.” in clay brown #8A4B2A, very large, top left. “Kiln Street Open Studios · 18 artists” under it. A deep mustard flag, #8C6A00, Width 160 at X 380, Y 40 (4.07 : 1, ✓). Dates in a strip at the bottom.\nIdea C (photo leads): my photo of an open door with sunlight, cropped tall on the left half. Name and dates in a column on the right.\nCompare A with C: A stops you from farther away; C feels warmer but the text is small.\n★ best: Idea B, because it scored highest on “free and welcome” and “friendly”, and it still reads from two meters.", label:"Model answer to Your turn 3"},
      "You now have three real options. In lesson 5 you will learn to critique them, and in lesson 6 to use what other people say."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Stopping at the first good idea","Set a number, such as eight, and keep going"],["Judging while making ideas","Diverge first, converge later"],["Small changes called “new ideas”","Change one big thing each time"],["Group brainstorming only out loud","Write or sketch alone first, then share"],["Choosing your favorite","Score against criteria from the brief"]]}
    ]},
    {h:"Key words", body:[
      {terms:["divergent-thinking","convergent-thinking"]}
    ]},
    {h:"More key words", body:[
      {terms:["design-fixation","brainstorming","production-blocking","brainwriting","crazy-eights","parallel-prototyping","dot-voting"]}
    ]}
   ],
   try:[
    {id:"d1u14-l3-x1", after:0, type:"sort", q:"Is each activity divergent or convergent thinking?", buckets:["Divergent","Convergent"], items:[
      {t:"Sketching eight different poster ideas", b:0, why:"It makes many different answers to one question."},
      {t:"Scoring ideas against the brief", b:1, why:"Scoring means comparing and choosing."},
      {t:"Listing 30 possible headlines", b:0, why:"It puts quantity first, with no judging."},
      {t:"Combining the best two ideas into one", b:1, why:"It narrows the ideas toward one answer."},
      {t:"Asking “What else could lead the poster?”", b:0, why:"It opens up new options."}
    ]},
    {id:"d1u14-l3-x2", after:1, type:"mcq", q:"What did Jansson and Smith’s 1991 study show about design fixation?", options:[
      {t:"Students copied features of an example design, even flawed features", ok:true, why:"An example can trap ideas without the designer noticing."},
      {t:"Examples always improve students’ designs", why:"The study showed the opposite risk."},
      {t:"Students who saw no example made no designs", why:"Both groups designed; the example changed what they made."},
      {t:"Fixation only affects beginners who have not yet studied engineering", why:"The participants were engineering students."}
    ]},
    {id:"d1u14-l3-x3", after:2, type:"mcq", q:"Diehl and Stroebe (1987) compared brainstorming groups with the same number of people working alone. What did they find?", options:[
      {t:"People working alone, with ideas pooled later, produced more", ok:true, why:"A main reason was production blocking: only one person can speak at a time."},
      {t:"Groups always produced twice as many ideas", why:"The groups produced fewer."},
      {t:"There was no difference at all", why:"There was a clear difference."},
      {t:"Groups produced more ideas only when someone wrote them down", why:"That wasn’t the finding."}
    ]},
    {id:"d1u14-l3-x4", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="6" y="16" font-weight="bold">A</text><g><rect class="d-panel" x="6" y="24" width="48" height="56" stroke-width="1.5"/><rect class="d-inkf" x="12" y="30" width="36" height="8"/><rect class="d-softf" x="12" y="66" width="30" height="4"/><rect class="d-panel" x="58" y="24" width="48" height="56" stroke-width="1.5"/><rect class="d-inkf" x="64" y="34" width="36" height="8"/><rect class="d-softf" x="64" y="66" width="30" height="4"/><rect class="d-panel" x="110" y="24" width="48" height="56" stroke-width="1.5"/><rect class="d-inkf" x="116" y="38" width="36" height="8"/><rect class="d-softf" x="116" y="66" width="30" height="4"/></g><text x="178" y="16" font-weight="bold">B</text><rect class="d-panel" x="178" y="24" width="48" height="56" stroke-width="1.5"/><rect class="d-inkf" x="184" y="30" width="36" height="8"/><rect class="d-softf" x="184" y="66" width="30" height="4"/><rect class="d-panel" x="230" y="24" width="48" height="56" stroke-width="1.5"/><path class="d-ink" d="M240 32 V74 M240 32 L266 42 L240 52" stroke-width="2.5"/><rect class="d-panel" x="282" y="24" width="48" height="56" stroke-width="1.5"/><rect class="d-soft" x="282" y="24" width="24" height="56" stroke-width="1.5"/><rect class="d-softf" x="310" y="34" width="16" height="4"/><rect class="d-softf" x="310" y="44" width="16" height="4"/><text class="s" x="82" y="100" text-anchor="middle">title moves down</text><text class="s" x="82" y="114" text-anchor="middle">a little each time</text><text class="s" x="254" y="100" text-anchor="middle">type, symbol,</text><text class="s" x="254" y="114" text-anchor="middle">photo leads</text></svg>', alt:"Two sets of three thumbnails. In set A, all three have a dark title bar and a small text line; only the title moves down a little each time. In set B, one has a title bar, one is a big flag shape, and one has a tall photo on the left with text on the right.", q:"Which set shows real divergent thinking?", options:[
      {t:"A", why:"These are versions of one idea, not different ideas."},
      {t:"B", ok:true, why:"Each thumbnail changes what leads: type, symbol, photo."}
    ]},
    {id:"d1u14-l3-x5", after:6, type:"mcq", q:"In Dow and colleagues’ 2010 study, what was different for the “parallel” group?", options:[
      {t:"They made three prototypes before getting feedback on all three", ok:true, why:"The serial group got feedback after each single prototype."},
      {t:"They had twice as much time", why:"Both groups had the same time."},
      {t:"They got more feedback", why:"Both groups got the same amount of feedback."},
      {t:"They were professional designers with many years of practice in advertising", why:"None of the participants were professional designers."}
    ]},
    {id:"d1u14-l3-x6", after:7, type:"order", q:"Put these steps for choosing between ideas in a sensible order.", items:[
      {t:"Take criteria from the brief and problem statement", why:"Decide how to judge before judging."},
      {t:"Score every idea against the criteria", why:"Now you compare the ideas fairly."},
      {t:"Keep the top two or three and look for combinations", why:"You narrow the field, but not to one idea yet."},
      {t:"Build the strongest direction properly", why:"Only now do you invest real time."}
    ]},
    {id:"d1u14-l3-x7", after:7, type:"mcq", q:"A team uses dot voting, one person at a time, in front of everyone. What is the main risk?", options:[
      {t:"People copy dots already placed, so early votes decide", ok:true, why:"To avoid this, vote silently and at the same time, against criteria."},
      {t:"The idea with the most dots must then be built exactly as drawn", why:"Votes guide a choice; they don’t fix the design."},
      {t:"Nobody can vote for more than one idea", why:"Dot voting usually gives several dots each."},
      {t:"Dot voting is too slow for real teams with deadlines", why:"It is fast; that is why teams use it."}
    ]},
    {id:"d1u14-l3-x8", after:3, type:"mcq", q:"Which change makes a new idea, not just a new version?", options:[
      {t:"Letting a big photo lead instead of the headline", ok:true, why:"It changes what leads: a big change."},
      {t:"Moving the headline 5 mm higher", why:"That is a small adjustment of the same idea."},
      {t:"Making the date one size bigger", why:"This makes a version, not a new direction."},
      {t:"Changing the blue to a slightly darker shade of the same blue", why:"That is too small to count as a different idea."}
    ]},
    {id:"d1u14-l3-x9", after:7, type:"mcq", fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="6" y="6" width="328" height="118" rx="6" stroke-width="1.5"/><text class="s" x="14" y="28" font-weight="bold">Idea</text><text class="s" x="90" y="28" font-weight="bold">Stops</text><text class="s" x="160" y="28" font-weight="bold">Free</text><text class="s" x="226" y="28" font-weight="bold">Friendly</text><text class="s" x="290" y="28" font-weight="bold">Total</text><path class="d-soft" d="M6 36 H334" stroke-width="1"/><text class="s" x="14" y="58">A flag</text><text class="s" x="100" y="58">3</text><text class="s" x="168" y="58">1</text><text class="s" x="240" y="58">2</text><text class="s" x="300" y="58">6</text><text class="s" x="14" y="84">B words</text><text class="s" x="100" y="84">2</text><text class="s" x="168" y="84">3</text><text class="s" x="240" y="84">3</text><text class="s" x="300" y="84">8</text><text class="s" x="14" y="110">C photo</text><text class="s" x="100" y="110">2</text><text class="s" x="168" y="110">1</text><text class="s" x="240" y="110">2</text><text class="s" x="300" y="110">5</text></svg>', alt:"A scoring table. Idea A, flag: stops 3, free 1, friendly 2, total 6. Idea B, words: 2, 3, 3, total 8. Idea C, photo: 2, 1, 2, total 5.", q:"The designer likes idea A best. Based on this scoring against the brief, which idea should lead?", options:[
      {t:"A", why:"It stops people best, but it scores low on saying free and welcome."},
      {t:"B", ok:true, why:"It scores highest on the criteria from the brief. A’s flag could still be combined with it."},
      {t:"C", why:"It has the lowest total."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Crazy 8s for a real job", how:["Pick something small you need to make: a card, a sign, a post.","Do eight ideas in eight minutes, then score them against two or three criteria."]},
     {t:"Silent first", how:["Next time you plan something with others (a party, a club event), ask everyone to write ideas alone for three minutes before talking.","Notice whether more ideas, or different people’s ideas, come out."]},
     {t:"Reflect", how:["Was your first idea your best?","Which big change gave you the most surprising idea?"]}
   ], proof:"A photographed Crazy 8s sheet, a scoring table, and three saved versions named Idea A, Idea B and Idea C, one marked ★ best."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. Its part on developing concepts matches this lesson."}],
   sources:[
     {t:"Dow and others (2010): Parallel prototyping (author’s copy, Stanford HCI)", url:"https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-submitted.pdf"},
     {t:"Diehl and Stroebe (1987): Productivity loss in brainstorming groups", url:"https://www.uni-muenster.de/imperia/md/content/psyifp/aeechterhoff/wintersemester2011-12/seminarthemenfelderdersozialpsychologie/08_diehl_stoebe_productivityloss-brainstorming_jpsp1987.pdf"}
   ]
  },
  /* ===================== LESSON 4 · Giving critique ===================== */
  {id:"d1u14-l4", title:"Giving critique", minutes:70,
   hook:{q:"A first-grade student, Austin, drew a butterfly from a photo. His classmates gave him critique, and he drew it again and again. How many drafts did he make?", options:["Two","Six","Twenty"], answer:1,
     reveal:"**Six.** The teacher and author Ron Berger tells this story often. Each round, the class gave Austin small, clear suggestions, and each draft got closer to the real butterfly. Berger’s rule for the class was that critique must be **kind, specific and helpful**. This lesson turns that rule into formats you can use with any design."},
   goals:[
     "Give critique that is kind, specific and helpful, and linked to the design’s goal",
     "Use Liz Lerman’s Critical Response Process",
     "Turn opinions into neutral questions",
     "Choose a critique format that fits the situation"
   ],
   learn:[
    {h:"Critique serves the goal", body:[
      {lead:"In Unit 1 you learned three steps: describe, analyze, judge. Now you will use them with other people, in a format."},
      "A [[design-critique|design critique]] checks whether a design meets its goals, and helps it improve. Unit 1’s {{design-critique-method|three steps}} still apply: look before you judge, and judge against the brief, not your taste.",
      "Sarah Gibbons of the Nielsen Norman Group separates a critique from other meetings. A critique is a conversation to **improve** work in progress. It is not an **approval** meeting, where a boss or client says yes or no, and not a place to redesign the work together. Mixing these up makes people defensive.",
      {tip:"Before any critique, agree on two things: what the design is for, and what kind of feedback is wanted today (for example, “the layout, not the colors yet”)."}
    ]},
    {h:"Kind, specific, helpful", body:[
      "Ron Berger, an American teacher and author, uses three words with his students. They work for adults too:",
      {list:[
        "**Kind:** it is about the work, not the person. There is no sarcasm, and no joke at the designer’s cost.",
        "**Specific:** point to a part. “The date” is better than “the text”. “Smaller than the website address” is better than “too small”.",
        "**Helpful:** it helps the next draft. A comment the designer can’t act on is not helpful, however true it is."
      ]},
      {fig:'<svg viewBox="0 0 340 120"><g stroke-width="1.5"><path class="d-soft" d="M30 60 Q14 30 30 40 Q46 30 30 60 Q16 86 30 76 Q44 86 30 60" /><path class="d-soft" d="M86 60 Q62 28 76 30 Q86 34 86 60 Q110 28 96 30 M86 60 Q66 92 80 88 M86 60 Q106 92 92 88"/><path class="d-lup" d="M146 60 Q118 24 134 24 Q146 30 146 60 Q174 24 158 24 Q146 30 146 60 Q122 96 138 92 Q146 84 146 60 Q170 96 154 92 Q146 84 146 60"/><path class="d-lup" d="M206 60 Q174 20 192 20 Q206 28 206 60 Q238 20 220 20 Q206 28 206 60 Q178 100 196 96 Q206 86 206 60 Q234 100 216 96 Q206 86 206 60"/><path class="d-gold" d="M266 60 Q232 18 252 18 Q266 26 266 60 Q300 18 280 18 Q266 26 266 60 Q236 102 256 98 Q266 88 266 60 Q296 102 276 98 Q266 88 266 60"/><path class="d-gold" d="M322 60 Q290 16 310 16 Q322 26 322 60 Q338 22 336 30 M322 60 Q294 104 312 100 Q322 90 322 60"/></g><circle class="d-inkf" cx="246" cy="38" r="3"/><circle class="d-inkf" cx="286" cy="38" r="3"/><text class="s" x="30" y="114" text-anchor="middle">1</text><text class="s" x="86" y="114" text-anchor="middle">2</text><text class="s" x="146" y="114" text-anchor="middle">3</text><text class="s" x="206" y="114" text-anchor="middle">4</text><text class="s" x="266" y="114" text-anchor="middle">5</text><text class="s" x="322" y="114" text-anchor="middle">6</text></svg>', alt:"Six simple butterfly drawings in a row, numbered 1 to 6. The first is a small rough outline; each one has fuller, rounder wings than the one before, and the fifth has spots on its wings.", cap:"Drafts that improve step by step. Each round of critique asked for one or two specific changes."},
      "Notice what the classmates in Berger’s story did **not** say: “It’s great!” or “It’s bad.” They said things like “The wings should be more rounded, like in the photo.”"
    ]},
    {h:"Four questions", body:[
      "In their book *Discussing Design* (2015), Adam Connor and Aaron Irizarry build critique around a few questions, asked in this order:",
      {ol:["**What is the objective** of this design (or this part of it)?","**Which elements** are related to that objective?","**Are those elements effective** in reaching it?","**Why, or why not?**"]},
      "This order stops comments that only report taste. Compare:",
      {table:[["Taste","Linked to the objective"],["“I don’t like the yellow.”","“The goal is to read from two meters. Yellow on white is hard to read, so the dates disappear.”"],["“The photo is boring.”","“The goal is to make families feel welcome. The photo shows an empty room, so there’s no one to identify with.”"],["“Love it!”","“The flag is the first thing I see, and visitors follow flags on the day, so it connects the poster to the event.”"]]}
    ]},
    {h:"Make the comments useful", body:[
      {fig:'<svg viewBox="0 0 340 260"><rect class="d-panel" x="90" y="6" width="160" height="246" stroke-width="2"/><rect class="d-gold" x="100" y="16" width="140" height="96" stroke-width="1.5"/><circle class="d-sage" cx="170" cy="64" r="30" stroke-width="1.5"/><text transform="translate(170 140) scale(1.2)" text-anchor="middle" font-weight="bold">CLAY DAYS</text><text class="s" x="170" y="160" text-anchor="middle">pottery market</text><text class="s" x="170" y="190" text-anchor="middle">Sat, June 12</text><text class="s" x="170" y="206" text-anchor="middle">Town Hall Square</text><text class="s" x="170" y="242" text-anchor="middle">claydays.example</text></svg>', alt:"Poster E: a large yellow picture area with a green circle like a pot, then CLAY DAYS in bold, then pottery market, Sat, June 12 and Town Hall Square in small gray text, and the website at the bottom.", cap:"Poster E: a pottery market. The brief: “Get people walking through the square on Saturday to stop and visit.”"},
      {h:"Your turn 1"},
      "Here are five comments on poster E. In your notes, rewrite each one so it is **kind, specific and helpful**, and linked to the brief.",
      {ol:["“Boring.”","“Make the date bigger.”","“Who chose that green? Ha.”","“The text is bad.”","“It’s nice.”"]},
      "Example rewrites are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. “The picture is the biggest thing, but it’s a plain circle, so I didn’t know it was a pot until I read the words. Could it show a real pot, or hands with clay?”\n2. “People in the square need to know it’s today. The date is the same size as the place, and smaller than the title. Could the date be bigger, or come right after the title?”\n3. “The green circle on yellow has low contrast, so the shape is hard to see from a distance. Would a darker green help?”\n4. “The three small lines are all gray and the same size, so I can’t tell which matters most. Could the date be darker?”\n5. “‘CLAY DAYS’ is bold and short, so I read it first and remembered it. That works for people walking past.”", label:"Example answers to Your turn 1"},
      "Each rewrite names a part, gives a reason linked to people in the square, and, if needed, suggests a change as a question. The last one shows that specific praise is critique too."
    ]},
    {h:"The Critical Response Process", body:[
      "The choreographer Liz Lerman created the **[[critical-response-process|Critical Response Process]]** in 1990. It was made for dance, but people now use it for writing, teaching, science and design. It has three roles and four steps.",
      {list:[
        "**Roles:** the **artist** (the designer) shows the work; **responders** give feedback; a **facilitator** runs the steps and keeps the conversation on track."
      ]}
    ]},
    {h:"Four steps", body:[
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-sage" x="10" y="8" width="320" height="42" rx="8" stroke-width="2"/><text x="24" y="34" font-weight="bold">1 Statements of meaning</text><text class="s" x="320" y="34" text-anchor="end">responders</text><rect class="d-lup" x="10" y="58" width="320" height="42" rx="8" stroke-width="2"/><text x="24" y="84" font-weight="bold">2 Artist as questioner</text><text class="s" x="320" y="84" text-anchor="end">artist asks</text><rect class="d-gold" x="10" y="108" width="320" height="42" rx="8" stroke-width="2"/><text x="24" y="134" font-weight="bold">3 Neutral questions</text><text class="s" x="320" y="134" text-anchor="end">responders ask</text><rect class="d-rose" x="10" y="158" width="320" height="42" rx="8" stroke-width="2"/><text x="24" y="184" font-weight="bold">4 Permissioned opinions</text><text class="s" x="320" y="184" text-anchor="end">only if the artist agrees</text></svg>', alt:"Four bars, one under another: 1 Statements of meaning, by responders. 2 Artist as questioner, the artist asks. 3 Neutral questions, responders ask. 4 Permissioned opinions, only if the artist agrees.", cap:"The four steps of Liz Lerman’s Critical Response Process. Opinions come last, and only with permission."},
      {ol:[
        "**Statements of meaning.** Responders say what stood out, what was meaningful or surprising. “The flag made me think of a treasure hunt.”",
        "**Artist as questioner** (Lerman’s site now also says “maker”). The designer asks the questions they want answered. “Does the date read from far away?” Responders answer that question.",
        "**Neutral questions.** Responders ask questions with no opinion hidden inside. The designer answers.",
        "**Permissioned opinions.** A responder asks first: “I have an opinion about the photo. Do you want to hear it?” The designer may say yes or no."
      ]},
      "The process puts the designer in charge of their own critique. It is slower than a quick chat, but people leave it wanting to work, not wanting to hide."
    ]},
    {h:"Neutral questions", body:[
      "Step 3 is the hardest, and the most useful outside the process too. A **[[neutral-question|neutral question]]** asks for information or the designer’s thinking. It doesn’t carry the asker’s opinion.",
      {table:[["Opinion in a question","Neutral question"],["“Why is the date so small?”","“What do you want people to see second?”"],["“Don’t you think it needs a photo?”","“How did you choose between a photo and a symbol?”"],["“Isn’t yellow hard to read?”","“Where will the poster hang, and in what light?”"]]},
      "A neutral question often helps the designer find the problem by themselves. That learning lasts longer than being told.",
      {key:"If your question has “so”, “too” or “don’t you think” in it, it is probably an opinion in disguise."}
    ]},
    {h:"Ask without judging", body:[
      {h:"Your turn 2"},
      "Look at poster E again. Here are four questions with opinions hidden inside. In your notes, rewrite each one as a **neutral question**.",
      {ol:["“Why didn’t you make the date bigger?”","“Isn’t the circle a bit plain?”","“Don’t you think there are too many small lines?”","“Why would anyone type that website?”"]},
      "Example rewrites are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. “What would you like people to read after the title?”\n2. “What is the circle meant to show?”\n3. “How did you decide what goes in the small text?”\n4. “What do you expect people to do with the website?”", label:"Example answers to Your turn 2"},
      "Notice that the neutral versions are open. The designer might answer, “I wanted the date second… oh, it isn’t.” Then the designer has found the problem, and the critique did its job."
    ]},
    {h:"Other formats", body:[
      "The Critical Response Process is not the only format. Choose by time, group size and trust:",
      {table:[["Format","How it works","Good for"],["**[[i-like-i-wish-what-if|I like, I wish, What if]]**","Each person gives one of each","Quick sessions; beginners"],["Round robin","Each person speaks in turn, with a time limit","Groups where some people speak a lot"],["Quotas","Each person gives, say, two strengths and one improvement","Starting a conversation, not ending it"],["**[[silent-critique|Silent critique]]**","Work hangs on a wall or a shared screen; people leave written notes","Large groups; shy people; several languages"]]},
      "“I like, I wish, What if” is taught at Stanford’s d.school. Round robins and quotas are suggested by the Nielsen Norman Group as simple ways to start."
    ]},
    {h:"Notes, not orders", body:[
      "At the animation studio Pixar, a group of directors and writers called the Braintrust watches films in progress and gives frank notes. Ed Catmull, a co-founder, wrote in *Creativity, Inc.* (2014) that the Braintrust has no power to make the director change anything: its notes are suggestions, and the director decides. That rule, **notes, not orders**, makes honest critique safe."
    ]},
    {h:"Culture and power", body:[
      "How direct critique should be varies between cultures, workplaces and people. In some places a direct “This doesn’t work” is normal and kind. In others it shames the designer in front of the group. If you haven’t done the Articulation track, tap the links: its {{working-across-cultures|working across cultures}} and {{feedback-conversations|feedback conversations}} cover this in depth.",
      "Power matters too. When a boss or a client speaks first, others often agree with them. Some fixes:",
      {list:[
        "Let the most junior or newest people speak first, or use silent written notes before discussion.",
        "Agree on the format and the goal at the start, so everyone knows what kind of comment is wanted.",
        "Keep critique and approval in separate meetings."
      ]}
    ]},
    {h:"Critique in the lab", body:[
      "You can also leave critique as notes on the design itself, as in a silent critique. Here you write a Critical Response critique on the flat night market poster.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u14-l4-s3", start:"poster-messy", textLabel:"Your brief", t:"Your turn 3: critique notes",
       prompt:"Add critique notes to the night market poster: two statements of meaning, two neutral questions and one permissioned opinion, each placed next to the part it is about. Don’t change the poster itself.",
       text:"**Critique notes on a poster.**\n\nThe brief: *“A poster for a night market by the river. People walking home from work should stop and want to come on Friday.”*\n\nDon’t change the poster. Add notes on top, like sticky notes on a wall.\n\n1. For each note, add a small square with **＋ Shape**, color it light yellow (such as #FFF3B0), and put a short text on it with **＋ Text**. Keep each note under 15 words. Make sure the note text shows ✓ for contrast.\n2. Write **two statements of meaning**: what stood out for you.\n3. Write **two neutral questions** for the designer.\n4. Write **one permissioned opinion**, starting with: “I have an opinion about …: may I share it?” Then add the opinion, with a reason linked to the brief.\n5. Place each note next to the part it is about: above it, below it or in the side margin. Each poster line is a full-width box, so use the gaps and margins, and don’t cover the words. A **Line** with **Arrowhead: End** can point to the part.\n6. Tap **☆ Save** and name the version **Critique notes**.",
       rubric:["I added two statements of meaning","I added two neutral questions with no opinion hidden inside","I added one opinion that asks permission first and gives a reason linked to the brief","Every note is placed next to the part it is about","I didn’t change the poster itself","I saved a version named Critique notes"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Statement of meaning (next to “Live music and a lantern walk”): “A lantern walk by the river sounds magical.”\nStatement of meaning (next to the moon symbol): “The small moon tells me it’s an evening event.”\nNeutral question (next to the title): “What should people walking past notice first?”\nNeutral question (next to the date line): “How did you decide where the date goes?”\nPermissioned opinion (next to the whole column): “I have an opinion about the sizes: may I share it? All seven lines are the same size, so nothing stops a walker. The name and the date could lead.”", label:"Model answer to Your turn 3"},
      "Notice that the opinion comes last, asks first and links to the brief: walkers need a reason to stop. The designer still decides what to do with it."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Reporting taste: “I don’t like it”","Link each comment to the objective"],["Redesigning the work in the meeting","Name the problem; let the designer solve it"],["Questions with opinions hidden inside","Ask neutral questions"],["Only negatives","Name what works, specifically, too"],["The boss speaks first","Juniors first, or silent notes first"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-critique","kind-specific-helpful","critical-response-process","neutral-question","permissioned-opinion","i-like-i-wish-what-if","silent-critique"]}
    ]}
   ],
   try:[
    {id:"d1u14-l4-x1", after:1, type:"mcq", q:"Which comment is kind, specific and helpful?", options:[
      {t:"“The phone number is lighter than the rest, and I missed it. Could it be as dark as the address?”", ok:true, why:"It names a part, explains the effect and suggests a change."},
      {t:"“Great job!”", why:"It is kind, but not specific or helpful."},
      {t:"“The text is wrong.”", why:"It is not specific: which text, and wrong how?"},
      {t:"“Honestly, a child could have made this. It is so simple and plain that I don’t know where to start.”", why:"It isn’t kind, and it gives the designer nothing to act on."}
    ]},
    {id:"d1u14-l4-x2", after:2, type:"order", q:"Put Connor and Irizarry’s critique questions in order.", items:[
      {t:"What is the objective?", why:"Start with what the design is for."},
      {t:"Which elements relate to it?", why:"Then find the parts that matter."},
      {t:"Are they effective?", why:"You judge those parts against the objective."},
      {t:"Why, or why not?", why:"Give the reason, so the designer can act."}
    ]},
    {id:"d1u14-l4-x3", after:6, type:"order", q:"Put the four steps of the Critical Response Process in order.", items:[
      {t:"Statements of meaning", why:"Responders first say what stood out."},
      {t:"Artist as questioner", why:"Then the artist asks what they want to know."},
      {t:"Neutral questions", why:"Then responders ask questions without opinions."},
      {t:"Permissioned opinions", why:"Opinions come last, and only if the artist agrees."}
    ]},
    {id:"d1u14-l4-x4", after:7, type:"sort", q:"Is each question neutral, or does it hide an opinion?", buckets:["Neutral","Hides an opinion"], items:[
      {t:"“What do you want people to do after reading it?”", b:0, why:"It asks for the designer’s goal."},
      {t:"“Why is the logo so tiny?”", b:1, why:"“So tiny” is a judgment."},
      {t:"“How did you choose the typeface?”", b:0, why:"It asks about the thinking, not for a change."},
      {t:"“Don’t you think it needs more color?”", b:1, why:"“Don’t you think” pushes an opinion."},
      {t:"“Where will the poster hang?”", b:0, why:"It is a factual question with no judgment."},
      {t:"“Isn’t the photo too dark?”", b:1, why:"“Too” makes it an opinion."}
    ]},
    {id:"d1u14-l4-x5", after:6, type:"mcq", q:"In the Critical Response Process, how does a responder give an opinion?", options:[
      {t:"They ask first, “I have an opinion about the photo. Do you want to hear it?”", ok:true, why:"The artist can say yes or no."},
      {t:"They say it at the very start, so it is out of the way", why:"Opinions come last in the process."},
      {t:"They write it on a card and give it only to the facilitator, who decides whether to read it out", why:"Opinions are spoken, with permission."},
      {t:"They never give opinions", why:"Opinions are allowed in step 4, with permission."}
    ]},
    {id:"d1u14-l4-x6", after:10, type:"match", q:"Match each situation to a fitting critique format.", pairs:[
      ["Thirty people, ten minutes, several languages","Silent critique with written notes","Everyone can respond at once, in writing."],
      ["Two beginners want a quick check","I like, I wish, What if","This format is simple and fast."],
      ["A designer wants control over a sensitive piece","Critical Response Process","The artist leads, and opinions need permission."],
      ["A meeting where two people always talk most","Round robin","Everyone speaks in turn."]
    ]},
    {id:"d1u14-l4-x7", after:11, type:"mcq", q:"What rule makes Pixar’s Braintrust critique safe, as Ed Catmull describes it?", options:[
      {t:"Its notes are suggestions; the director decides", ok:true, why:"The rule is “notes, not orders”: the director makes the decisions."},
      {t:"Only the company’s owners may speak", why:"It is a group of directors and writers."},
      {t:"Nobody may say anything negative", why:"The notes are frank."},
      {t:"The film must be finished and approved before anyone gives any critique", why:"It critiques work in progress."}
    ]},
    {id:"d1u14-l4-x8", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="8" y="18" font-weight="bold">A</text><rect class="d-gold" x="8" y="26" width="154" height="86" rx="6" stroke-width="1.5"/><text class="s" x="18" y="52">“Too busy. Simplify.”</text><text x="178" y="18" font-weight="bold">B</text><rect class="d-gold" x="178" y="26" width="154" height="86" rx="6" stroke-width="1.5"/><text class="s" x="188" y="48">“Five fonts, and the</text><text class="s" x="188" y="66">date is in the third.</text><text class="s" x="188" y="84">I found it last. Could</text><text class="s" x="188" y="102">fewer fonts help?”</text></svg>', alt:"Two sticky notes. A says: Too busy. Simplify. B says: Five fonts, and the date is in the third. I found it last. Could fewer fonts help?", q:"Two sticky notes from a silent critique. Which is more useful to the designer?", options:[
      {t:"A", why:"It is an order without a reason or a part to point to."},
      {t:"B", ok:true, why:"It names what it saw, the effect on the reader and a possible change."}
    ]},
    {id:"d1u14-l4-x9", after:7, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="8" y="16" font-weight="bold">A</text><rect class="d-gold" x="8" y="24" width="154" height="78" rx="6" stroke-width="1.5"/><text class="s" x="18" y="52">“Why is the logo</text><text class="s" x="18" y="70">so tiny?”</text><text x="178" y="16" font-weight="bold">B</text><rect class="d-gold" x="178" y="24" width="154" height="78" rx="6" stroke-width="1.5"/><text class="s" x="188" y="52">“How did you decide</text><text class="s" x="188" y="70">the logo’s size?”</text></svg>', alt:"Two sticky notes. A says: Why is the logo so tiny? B says: How did you decide the logo’s size?", q:"In step 3 of the Critical Response Process, which note is a neutral question?", options:[
      {t:"A", why:"“So tiny” hides an opinion."},
      {t:"B", ok:true, why:"It asks about the designer’s thinking without judging."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Critique a real design", how:["Choose a sign, menu or post you see this week.","Write the four questions: objective, elements, effective, why. End with one suggestion as a question."]},
     {t:"Practice neutral questions", how:["When a friend shows you something they made, ask two neutral questions before giving any opinion.","Notice how they answer."]},
     {t:"Reflect", how:["Which format would suit your family, class or workplace best?","Is direct critique normal where you work or study? How do people soften it?"]}
   ], proof:"Five rewritten comments, four neutral questions, and critique notes saved in the lab."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. Its part on critique and review in the design process."}],
   sources:[
     {t:"Liz Lerman: Critical Response Process", url:"https://lizlerman.com/critical-response-process"},
     {t:"EL Education Models of Excellence: Austin’s Butterfly", url:"https://modelsofexcellence.eleducation.org/resources/austins-butterfly"},
     {t:"Nielsen Norman Group: Design Critiques (Gibbons, 2016)", url:"https://www.nngroup.com/articles/design-critiques/"}
   ]
  },
  /* ===================== LESSON 5 · Receiving feedback ===================== */
  {id:"d1u14-l5", title:"Receiving feedback", minutes:65,
   hook:{q:"A client looks at your poster and says, “Make the logo bigger.” What is the most useful first step?", options:["Ask what they noticed, to find the problem behind the request","Make the logo bigger right away","Explain why the logo is the right size"], answer:0,
     reveal:"**Ask.** “Make the logo bigger” is a solution. The problem behind it might be that the client’s name is hard to find, or that a sponsor needs to be seen, or something else. If you find the problem, you can often solve it better. This lesson is about turning feedback into useful decisions."},
   goals:[
     "Find the problem behind a suggested solution",
     "Ask for the kind of feedback you need at each stage",
     "Keep a feedback log and decide what to do with each comment",
     "Handle conflicting feedback by going back to the brief"
   ],
   learn:[
    {h:"Feedback is information", body:[
      {lead:"Feedback can feel like a verdict on you. It is more useful to treat it as information about how people see the design."},
      "The Articulation track looks at why feedback is hard to hear (tap the links if you haven’t done that track). People react to whether it is true, to who said it, and to what it says about them ({{feedback-conversations|feedback conversations}}, [[feedback-trigger|feedback triggers]]). Those reactions are normal. This lesson adds what is special about feedback on design: people see things you can’t, because you know the design too well.",
      "You already know two useful habits from Unit 1: listen and write it down, and don’t defend while people speak. Here you go further: what to do with the notes afterward."
    ]},
    {h:"Problem, not prescription", body:[
      "The author Neil Gaiman gave writers a rule in *The Guardian* in 2010: “when people tell you something’s wrong or doesn’t work for them, they are almost always right. When they tell you exactly what they think is wrong and how to fix it, they are almost always wrong.” It is a strong claim, and designers quote it often.",
      "A gentler version: people are good at noticing that something doesn’t work, and less good at knowing why or how to fix it. So when you get a **prescription** (“make it red”), look for the **problem** behind it.",
      {table:[["They said","Ask","The problem might be"],["“Make the logo bigger.”","“What did you look for first?”","They couldn’t tell who the event is from."],["“Use red.”","“What feeling is missing?”","It looks too quiet for a festival."],["“Add more information.”","“What did you want to know and not find?”","The parking question isn’t answered."]]},
      "Questions such as “What did you notice first?”, “Where did you get stuck?” and “What were you hoping to see?” help people show you the problem. Sometimes their solution is the right one. You can only know after you understand the problem."
    ]},
    {h:"Find the problem", body:[
      {h:"Your turn 1"},
      "Here are six comments on Ama’s open studios poster. For each, write the **problem** that might be behind it, and **one question** you could ask to check.",
      {ol:["“Put a big photo of a painting on it.”","“Change the font to something fancier.”","“Can you add all 18 artists’ names?”","“Make the website bigger.”","“Yellow is a bit cheap.”","“I’d put a map on it.”"]},
      "Example answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Problem: it isn’t clear that it’s about art. Ask: “What did you think the event was, at first?”\n2. Problem: it doesn’t feel special or artistic enough. Ask: “What feeling would you want the poster to give?”\n3. Problem: the artists want to be seen, or visitors want to know who is there. Ask: “Who would use the names, and how?”\n4. Problem: people need the website, because it has the map and the artists, and they need it before they come. Ask: “What would you do after seeing the poster?”\n5. Problem: the color feels like a sale, not like art. Ask: “What does the yellow make you think of?”\n6. Problem: people don’t know where Kiln Street is. Ask: “Do you know how to get there?”", label:"Example answers to Your turn 1"},
      "Some of these problems are real and important, such as finding the place. Others may only be one person’s taste. You find out which by asking more people, as below."
    ]},
    {h:"Ask for the feedback you need", body:[
      "Feedback is most useful when you ask for the right kind at the right time.",
      {table:[["Stage","Ask about","Don’t ask yet about"],["Rough sketches","The idea, the main message, what leads","Colors, typefaces, spelling"],["A built draft","Hierarchy, readability, feeling","Tiny spacing"],["Nearly final","Details, mistakes, contrast, spelling","Starting again with a new idea"]]},
      "Say it at the start: “These are rough sketches. I want to know which idea makes you want to come. Please ignore the colors.”",
      "Ask different people different questions. People from the **audience** show you what they understand and feel. The **client** tells you whether it meets their goals. Other **designers** can spot craft problems. Your best friend is kind, but may not be your audience."
    ]},
    {h:"A feedback log", body:[
      "After a critique you may have twenty comments. Don’t try to act on all of them at once. Put them in a **[[feedback-log|feedback log]]**: a simple table with one row per comment.",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="4" y="4" width="332" height="188" rx="6" stroke-width="2"/><rect class="d-softf" x="4" y="4" width="332" height="26" opacity="0.4"/><text class="s" x="12" y="22" font-weight="bold">Who</text><text class="s" x="60" y="22" font-weight="bold">Said</text><text class="s" x="150" y="22" font-weight="bold">Problem</text><text class="s" x="246" y="22" font-weight="bold">Decision</text><path class="d-soft" d="M4 30 H336 M4 70 H336 M4 110 H336 M4 150 H336 M54 4 V192 M144 4 V192 M240 4 V192" stroke-width="1"/><text class="s" x="10" y="54">Ama</text><text class="s" x="60" y="54">add names</text><text class="s" x="150" y="54">artists unseen</text><rect class="d-gold" x="246" y="38" width="82" height="24" rx="12" stroke-width="1"/><text class="s" x="287" y="54" text-anchor="middle">test</text><text class="s" x="10" y="94">Ravi</text><text class="s" x="60" y="94">where is it?</text><text class="s" x="150" y="94">place unclear</text><rect class="d-sage" x="246" y="78" width="82" height="24" rx="12" stroke-width="1"/><text class="s" x="287" y="94" text-anchor="middle">act</text><text class="s" x="10" y="134">Lena</text><text class="s" x="60" y="134">use purple</text><text class="s" x="150" y="134">taste only?</text><rect class="d-rose" x="246" y="118" width="82" height="24" rx="12" stroke-width="1"/><text class="s" x="287" y="134" text-anchor="middle">decline</text><text class="s" x="10" y="174">Tomás</text><text class="s" x="60" y="174">a map!</text><text class="s" x="150" y="174">place unclear</text><rect class="d-lup" x="246" y="158" width="82" height="24" rx="12" stroke-width="1"/><text class="s" x="287" y="174" text-anchor="middle">park</text></svg>', alt:"A table with four columns: Who, Said, Problem, Decision. Ama said add names: problem artists unseen, decision test. Ravi said where is it: problem place unclear, decision act. Lena said use purple: problem taste only, decision decline. Tomás said a map: problem place unclear, decision park.", cap:"A feedback log. Each comment gets a problem and a decision."},
      "For each comment, choose one decision, and write a short reason:",
      {list:[
        "**Act:** change the design now.",
        "**Test:** you aren’t sure; try it with people from the audience.",
        "**Park:** a good idea for later, or for another piece (a map belongs on the website, not on an A4 poster).",
        "**Decline:** it goes against the brief, or it is one person’s taste. Say so politely."
      ]},
      "Two comments that point to the **same problem**, such as “where is it?” and “a map!”, are a strong signal, even if they suggest different solutions."
    ]},
    {h:"When feedback conflicts", body:[
      "One person says the poster is too loud; another says it is too quiet. Who is right? Usually, the brief decides.",
      {ol:[
        "**Go back to the brief and the problem statement.** Ama’s poster must reach neighbors who don’t usually come. Comments from those neighbors weigh more than comments from art experts.",
        "**Look for patterns.** One person’s comment may be taste. Three people with the same problem is evidence.",
        "**Test.** If the audience is split, show both versions to a few more people from the audience.",
        "**Know who decides what.** The client decides the goals, the budget and the message. The designer is responsible for how the design reaches those goals. If a client asks for something that works against their own goal, explain the risk, then respect their decision, or offer to test it."
      ]},
      {warn:"Don’t try to please everyone by mixing every suggestion together. The result usually pleases no one and has no clear hierarchy."}
    ]},
    {h:"Log and decide", body:[
      {h:"Your turn 2"},
      "Here are five comments on Ama’s poster draft. Make a feedback log in your notes with four columns: **who**, **said**, **problem**, **decision** (act, test, park or decline), and add a short **reason** for each decision.",
      {ex:"Ama (client): “Lovely! But can we say ‘18 artists’ bigger? The artists want to feel included.”\nMr. Haddad (neighbor, never visited): “Is it a store? Do I have to buy something?”\nKeiko (artist in the group): “Use a photo of my ceramics, it will look more professional.”\nYour friend Dario: “I’d use purple, I love purple.”\nSione (neighbor, parent): “Can kids come? It looks like a gallery.”", label:"Your turn 2: five comments"},
      "An example log is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Ama | “18 artists” bigger | the artists want to be seen | Act: it is true and cheap, and it also shows there is a lot to see.\nMr. Haddad | “Do I have to buy something?” | not clear it’s free and for everyone | Act: this is the problem statement. Make “Free, and everyone is welcome” stronger.\nKeiko | photo of her ceramics | wants a professional look; also wants her work seen | Test: a photo of one artist’s work may look like a gallery ad and leave out 17 artists. Try a photo of a doorway or hands instead with two neighbors.\nDario | purple | taste | Decline: thank him; the colors come from the moodboard Ama chose.\nSione | “Can kids come?” | families unsure | Act: same problem as Mr. Haddad. Add “Families welcome” or a small line about children.", label:"Example answer to Your turn 2"},
      "Two neighbors pointed to the same problem in different words. That pattern matters more than any single opinion, and it matches the problem statement from lesson 1."
    ]},
    {h:"Feelings, darlings and closing the loop", body:[
      "Even with a log, some feedback hurts, especially about a part you love. Writers have an old phrase for this: “murder your darlings”, from the English writer Arthur Quiller-Couch in 1914. It means being ready to remove a part you love if it doesn’t serve the work. You don’t have to delete it forever: keep it in a saved version (lesson 9).",
      {list:[
        "**Take time** before you decide, if you can: an hour or a night.",
        "**Look for the useful part**, even in a badly given comment.",
        "**Thank people,** and later tell them what you did with their feedback. This is called **[[closing-the-loop|closing the loop]]**. People who see their feedback used give more next time. People whose feedback you declined deserve a short reason."
      ]},
      {key:"Feedback is data. You decide what the data means, using the brief and the people it is for."}
    ]},
    {h:"Act on feedback in the lab", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u14-l5-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: act on the log",
       prompt:"Open your strongest Kiln Street idea, save it as “Before feedback”, make the three “act” changes from your log and nothing else, save it as “After feedback”, and compare.",
       text:"**Act on the feedback log.**\n\n1. Under **Start from a saved version…**, find the group **Your turn 3: three directions** and open the idea you marked ★ best there (in the model, **Idea B**). If you have none, open **Loop 1** from the group **Your turn 3: loop back to Define**. If you have neither on this device, add the seven lines of the brief quickly.\n2. Tap **☆ Save** and name the version **Before feedback**.\n3. Make the three **act** changes from your log in Your turn 2:\n   • make “18 artists open their doors” more visible;\n   • make “Free, and everyone is welcome” stronger;\n   • show that families and children are welcome, in words or with a symbol such as **people**.\n4. Don’t make any other changes. If something overlaps, you may move it to make room; **↧ Make room below** can help.\n5. Save the version as **After feedback**. Under it, choose **Before feedback** in **Compare with…**.",
       rubric:["I saved two versions named Before feedback and After feedback","“18 artists open their doors” is easier to see","“Free, and everyone is welcome” is stronger than before","The poster now shows that families and children are welcome","I made no changes that the log didn’t ask for (moving things to make room is fine)","All text shows ✓ for contrast in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Before feedback: “Come in. It’s free.” in clay brown, very large, top left; “Kiln Street Open Studios · 18 artists” small under it; dates in a strip at the bottom.\nAfter feedback: “Come in. It’s free.” stays as the headline. Under it, “Kiln Street Open Studios” is bold at 30 pt, and “18 artists open their doors” is a line of its own at 18 pt. “Free, and everyone is welcome · Families and children too” is set in bold above the date strip, with a **people** symbol beside it. I moved the date strip down 20 pt to make room.\nCompare: the wipe shows that the new version answers the two neighbors’ questions without losing the headline.", label:"Model answer to Your turn 3"},
      "Notice that Keiko’s photo is not in this version. It is a “test”, not an “act”. A good next step would be to make a second version with a photo and show both to two neighbors."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Doing exactly what the comment says","Find the problem behind it first"],["Asking “What do you think?”","Ask a specific question for the stage you are at"],["Trying to please everyone","Go back to the brief, look for patterns, test"],["Treating your friend’s taste as evidence","Weigh the audience’s comments most"],["Never telling people what happened","Close the loop: thank, and say what you did"]]}
    ]},
    {h:"Key words", body:[
      {terms:["feedback-log","closing-the-loop","feedback-trigger"]}
    ]}
   ],
   try:[
    {id:"d1u14-l5-x1", after:1, type:"mcq", q:"A visitor says, “Use a bigger font for everything.” What is the best first response?", options:[
      {t:"“What was hard to read, and from where?”", ok:true, why:"It looks for the problem behind the prescription."},
      {t:"Make everything bigger", why:"If everything is bigger, the hierarchy may disappear."},
      {t:"“The sizes follow a type scale, so they are correct.”", why:"Defending stops you learning what went wrong."},
      {t:"Ignore it, because visitors aren’t designers and don’t understand type", why:"Visitors are the people the design is for."}
    ]},
    {id:"d1u14-l5-x2", after:1, type:"match", q:"Match each prescription to the problem it might hide.", pairs:[
      ["“Make the logo bigger.”","People can’t tell who the event is from","It is a visibility problem, not an order about size."],
      ["“Add a map.”","People don’t know how to get there","The problem is finding the place, not a map as such."],
      ["“Use brighter colors.”","It feels too quiet for the event","It is about a feeling, not an order about color."]
    ]},
    {id:"d1u14-l5-x3", after:4, type:"mcq", q:"You have three rough pencil sketches. What feedback should you ask for?", options:[
      {t:"Which idea makes people want to come, and what they read first", ok:true, why:"At the sketch stage, ask about the idea and the main message."},
      {t:"Whether the colors are right", why:"Sketches have no final colors yet."},
      {t:"Whether the spelling is correct", why:"Spelling comes near the end."},
      {t:"Whether the spacing between every pair of lines is exactly right, down to the point", why:"It is too early for fine details."}
    ]},
    {id:"d1u14-l5-x4", after:5, type:"sort", q:"Choose a decision for each comment on Ama’s poster.", buckets:["Act","Test","Park","Decline"], items:[
      {t:"Three neighbors ask whether it costs money", b:0, why:"It is a pattern, and it matches the problem statement."},
      {t:"An artist wants a photo of her own work on it", b:1, why:"It might help or hurt; try it with the audience."},
      {t:"“A list of all the artists would be great on the website”", b:2, why:"It is a good idea, but it is for another piece."},
      {t:"“I just don’t like orange”", b:3, why:"It is one person’s taste, and it goes against the chosen direction."}
    ]},
    {id:"d1u14-l5-x5", after:6, type:"mcq", q:"An art critic says the poster is “too simple”. Two neighbors say it is “clear and friendly”. The brief targets neighbors who don’t usually come. What should you do?", options:[
      {t:"Give the neighbors’ comments more weight, because they are the audience", ok:true, why:"The brief decides whose experience matters most."},
      {t:"Follow the critic, because people who write about art professionally know best", why:"The critic is not the audience here."},
      {t:"Mix both: make half of it complex", why:"Mixing to please everyone usually weakens the design."},
      {t:"Ignore both and choose yourself", why:"The feedback is useful evidence; use it."}
    ]},
    {id:"d1u14-l5-x6", after:9, type:"mcq", q:"What does “closing the loop” mean with feedback?", options:[
      {t:"Telling people what you did with their feedback", ok:true, why:"It shows respect and makes people give feedback again."},
      {t:"Not accepting any more feedback", why:"That is ending the conversation, not closing the loop."},
      {t:"Going round the design loop once more", why:"That is iteration, a different idea."},
      {t:"Deleting the comments you didn’t use, so the log stays short", why:"Declined comments deserve a short reason, not deletion."}
    ]},
    {id:"d1u14-l5-x7", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="18" font-weight="bold">A</text><rect class="d-panel" x="8" y="26" width="150" height="98" stroke-width="1.5"/><rect class="d-rose" x="16" y="34" width="60" height="30" stroke-width="1"/><rect class="d-gold" x="82" y="34" width="68" height="30" stroke-width="1"/><rect class="d-sage" x="16" y="70" width="40" height="46" stroke-width="1"/><rect class="d-lup" x="62" y="70" width="88" height="20" stroke-width="1"/><rect class="d-inkf" x="62" y="96" width="88" height="20"/><text x="178" y="18" font-weight="bold">B</text><rect class="d-panel" x="178" y="26" width="154" height="98" stroke-width="1.5"/><rect class="d-inkf" x="188" y="38" width="120" height="18"/><rect class="d-softf" x="188" y="64" width="80" height="6"/><rect class="d-softf" x="188" y="76" width="90" height="6"/><rect class="d-gold" x="188" y="96" width="60" height="18" rx="9" stroke-width="1"/></svg>', alt:"Two poster drafts. A is crowded with five blocks of different colors and sizes, all competing. B has one dark title bar, two small lines of text and one yellow button shape.", q:"A designer added every suggestion from ten people to version B and got version A. What went wrong?", options:[
      {t:"Trying to please everyone removed the hierarchy", ok:true, why:"Mixing every suggestion usually gives no clear message."},
      {t:"Nothing: more feedback always improves a design", why:"Feedback needs decisions, not just addition."}
    ]},
    {id:"d1u14-l5-x8", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 110"><rect class="d-panel" x="4" y="4" width="332" height="100" rx="6" stroke-width="1.5"/><text class="s" x="12" y="24" font-weight="bold">Who</text><text class="s" x="70" y="24" font-weight="bold">Said</text><text class="s" x="200" y="24" font-weight="bold">Problem</text><path class="d-soft" d="M4 32 H336" stroke-width="1"/><text class="s" x="12" y="56">Ravi</text><text class="s" x="70" y="56">“Where is it?”</text><text class="s" x="200" y="56">?</text><text class="s" x="12" y="88">Tomás</text><text class="s" x="70" y="88">“Add a map!”</text><text class="s" x="200" y="88">?</text></svg>', alt:"A feedback log with two rows. Ravi said: Where is it? Tomás said: Add a map! The problem column is empty for both.", q:"What do these two comments tell you, taken together?", options:[
      {t:"Two people point to one problem: the place is hard to find", ok:true, why:"They suggest different solutions for the same problem, which is a strong signal."},
      {t:"You must add a map, because someone asked for one", why:"A map is one possible solution, maybe not the best on A4."},
      {t:"They disagree, so ignore both", why:"They agree on the problem."},
      {t:"Nothing, because neither person is a designer or knows the brief", why:"The audience’s problems are evidence."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Ask a specific question", how:["Show something you made to one person from its audience.","Say what stage it is at, and ask one specific question, such as “What do you read first?”"]},
     {t:"Log it", how:["Write their comments in a small log with a problem and a decision for each.","Close the loop: tell them what you changed, or why you didn’t."]},
     {t:"Reflect", how:["Which comment was hardest to hear? What was the problem behind it?","Did any solution from someone else turn out to be right?"]}
   ], proof:"Six problems behind comments, a feedback log with decisions, and two saved versions named Before feedback and After feedback."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. Its part on presenting and revising concepts with clients."}],
   sources:[
     {t:"The Guardian: Ten rules for writing fiction (2010), with Neil Gaiman’s rules", url:"https://www.theguardian.com/books/2010/feb/20/ten-rules-for-writing-fiction-part-one"}
   ]
  },
  /* ===================== LESSON 6 · Working with clients and briefs ===================== */
  {id:"d1u14-l6", title:"Working with clients and briefs", minutes:75,
   hook:{q:"Most problems between designers and clients start at which point?", options:["At the start, when nobody agreed clearly what would be made","At the end, when the files are sent","In the middle, when the colors are chosen"], answer:0,
     reveal:"**At the start.** When the goal, the deliverables, the deadline or the number of changes are unclear, both sides imagine different things. The trouble shows up later, but it began on day one. This lesson is about good first conversations, writing things down, and the basics of pricing and agreements, in general terms only."},
   goals:[
     "Run a first conversation with a client using good questions",
     "Write the agreed brief back, with scope, deliverables, schedule and revision rounds",
     "Recognize scope creep and respond politely",
     "Describe common pricing models and what a written agreement covers, in general terms"
   ],
   learn:[
    {h:"Clients are partners", body:[
      {lead:"A client is anyone you design for: a friend, a club, a small business, a manager at work."},
      "Clients know their goals, their audience and their business. You know how design can reach those goals. A good project uses both kinds of knowledge. Most problems come from expectations that were never said out loud.",
      "This lesson follows four invented clients: **Leila Rahimi**, who runs Margin Notes, a small bookstore; **Tavita Faleolo**, who leads a Pacific dance group; **Rafael Oliveira**, from a bicycle repair cooperative; and **Grace Mwangi**, who runs a catering business.",
      {warn:"This lesson describes pricing and agreements in general terms only. It is not legal, tax or financial advice. Rules differ between countries and change over time. For a real agreement, ask a qualified local adviser or a small-business advice service."}
    ]},
    {h:"The first conversation", body:[
      "The first meeting, often called a **[[discovery-call|discovery call]]**, is for listening. You turn a vague request into a clear [[design-brief|brief]] (Unit 1). Prepare questions in groups:",
      {table:[["Group","Example questions"],["Goal and problem","What should be different after this? Why now? What happens if we do nothing?"],["Audience","Who must notice it? What do they already know or believe?"],["Message","If people remember one thing, what is it?"],["Deliverables","What exactly do you need: sizes, formats, how many?"],["Constraints","Deadline? Budget? Printing? Colors or logos that must be used?"],["Decisions","Who approves the design? Who else must be happy?"],["Success","How will we know it worked?"]]},
      "Repeat back what you heard: “So the main goal is …, for …, by … Is that right?” Clients often change a sentence when they hear it said back. That is the point."
    ]},
    {h:"Questions for a bookstore", body:[
      {h:"Your turn 1"},
      "Leila Rahimi sends you this message: *“Margin Notes turns ten next month! We need something for the birthday. Make it pop. Not too expensive.”*",
      "In your notes, write **eight** questions for your first conversation with Leila, at least one from each group in the table (goal, audience, message, deliverables, constraints, decisions, success). Then circle the two you think matter most.",
      "Example questions are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Goal: What should happen because of the birthday: more visitors, a party, thanking regular customers?\nAudience: Who do you most want to reach: regulars, new people in the area, families?\nMessage: If people remember one thing, what should it be?\nDeliverables: What do you need: a poster, a post, a bookmark, a sign for the window?\nConstraints: What is the date, and when do you need the files? What budget do you have for design and for printing?\nConstraints: Do you have a logo or colors we must use?\nDecisions: Who else needs to approve it?\nSuccess: How will you know it worked: people at the party, sales, comments?\nMost important: the goal question and the deliverables question. “Something for the birthday” could mean one post or ten pieces.", label:"Example answer to Your turn 1"},
      "Notice that no question asks what “pop” means directly. The goal and audience answers will tell you what kind of energy Leila needs."
    ]},
    {h:"Write the brief back", body:[
      "After the conversation, write a short summary and send it to the client. Ask them to confirm it. This written summary prevents most later arguments.",
      {list:[
        "**Goal and audience:** one or two sentences.",
        "**[[scope-of-work|Scope of work]]:** what you will do, and also what you **won’t** do.",
        "**[[deliverable|Deliverables]]:** each item, size and file format.",
        "**Schedule:** dates for first ideas, changes and final files.",
        "**[[revision-round|Revision rounds]]:** how many rounds of changes are included, such as two.",
        "**Approvals:** who gives feedback and who says “final”.",
        "**Fee and payment:** if it is paid work (see below)."
      ]},
      "**[[scope-creep|Scope creep]]** is when a project slowly grows beyond what was agreed: “Can you also do a menu? And a short video?” Each request seems small; together they can double the work. Respond in a friendly way: “Happy to. It isn’t in what we agreed, so here is what it would add in time and cost.” Then the client chooses.",
      {fig:'<svg viewBox="0 0 340 210"><defs><marker id="m14s" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L6 3 L0 6 Z"/></marker></defs><rect class="d-sage" x="70" y="40" width="200" height="120" rx="12" stroke-width="2"/><text x="170" y="64" text-anchor="middle" font-weight="bold">Agreed scope</text><text class="s" x="170" y="88" text-anchor="middle">A4 poster</text><text class="s" x="170" y="108" text-anchor="middle">square post</text><text class="s" x="170" y="128" text-anchor="middle">2 revision rounds</text><rect class="d-rose" x="4" y="4" width="92" height="28" rx="14" stroke-width="1.5"/><text class="s" x="50" y="23" text-anchor="middle">+ a menu?</text><rect class="d-rose" x="244" y="4" width="92" height="28" rx="14" stroke-width="1.5"/><text class="s" x="290" y="23" text-anchor="middle">+ a video?</text><rect class="d-rose" x="124" y="178" width="92" height="28" rx="14" stroke-width="1.5"/><text class="s" x="170" y="197" text-anchor="middle">+ round 3?</text><path class="d-ink" d="M70 32 L96 50 M270 32 L244 50 M170 178 V164" stroke-width="1.5" marker-end="url(#m14s)"/></svg>', alt:"A box labeled Agreed scope holds an A4 poster, a square post and 2 revision rounds. Three extra requests push in from outside: a menu, a video and a third round.", cap:"Scope creep: small requests from outside the agreed box. Each one needs a conscious yes, with its time and cost."},
      {tip:"Small favors are fine, if you choose them. The problem is extra work that nobody noticed or agreed to."}
    ]},
    {h:"Pricing, in general terms", body:[
      "If you do design for money, you will need to set a price. Common ways to do it:",
      {table:[["Model","How it works","Watch out for"],["Hourly or day rate","You charge for the time you spend","Clients may worry about open-ended costs"],["**[[project-fee|Project fee]]**","One price for the agreed scope","Scope creep eats your time unless the scope is clear"],["Value-based","The price reflects the value to the client’s business","Needs trust and good information"]]},
      "What usually affects a price: the time needed, your experience, the deadline, how widely the client will use the work, and local prices for similar work. Many designers ask for part of the fee before starting, and agree when the rest is paid. An **estimate** is a best guess; a **quote** is usually a fixed price for a fixed scope. Make clear which one you are giving.",
      "**[[spec-work|Spec work]]**, short for speculative work, means doing full design work for free in the hope of being chosen or paid later, as in many design “contests”. Professional groups have advised against it for many years. AIGA, the professional association for design in the United States, has said since at least 2009 that instead of working on spec, it “strongly encourages designers to enter into projects with full engagement”: an agreed project with an agreed fee. Free work for a cause you care about is different: it is your choice, and you can still agree on the scope in writing."
    ]},
    {h:"Agreements, in general terms", body:[
      "A **[[design-agreement|written agreement]]** sets out what both sides promise. It can be a formal contract or a clear email that both sides confirm. Professional groups in several countries publish example agreements for designers. Things that agreements commonly cover:",
      {list:[
        "The scope, deliverables, schedule and revision rounds.",
        "The fee, when it is paid and what happens if payment is late.",
        "**[[usage-rights|Usage rights]]:** what the client may do with the work, where and for how long. The designer may give a **license** (permission to use the work) or **transfer** the copyright. These are very different, and copyright law differs between countries: in some, such as Germany, copyright itself can’t be transferred, only licensed (see {{reuse-in-design|reuse in design}}).",
        "Credit: whether you may show the work in your portfolio.",
        "What happens if the project is canceled partway, sometimes with a **[[kill-fee|kill fee]]** for the work already done."
      ]},
      {warn:"Never sign something you don’t understand. If the project is large or the agreement is long, ask a qualified person in your country before you sign."}
    ]},
    {h:"Working across cultures", body:[
      "Your clients may come from a different culture, speak a different first language or work in a different business style. A few habits help:",
      {list:[
        "**Ask, don’t assume.** Tavita’s dance group may have patterns, colors or words with special meaning. Ask what they mean and who may use them ({{respectful-borrowing|respectful borrowing}}, Unit 2).",
        "**Confirm in writing,** in plain English, especially when neither of you is speaking a first language.",
        "**Notice styles of feedback and decisions.** Some clients say “interesting” when they mean “no”; others are very direct. Some decide alone; some need the whole family or committee to agree. The Articulation track’s {{working-across-cultures|working across cultures}} explains these differences.",
        "**Translations need native speakers.** Grace wants her menu in English and Swahili: a fluent speaker should write or check the Swahili, not a machine alone.",
        "**Colors and symbols carry different meanings in different places** ({{color-across-cultures|color across cultures}}, Unit 4). Check with the client and the audience."
      ]}
    ]},
    {h:"Write it back", body:[
      {h:"Your turn 2"},
      "In the conversation, Leila answered: the goal is to bring new neighbors into the store; the party is on Saturday, May 15, from 4 to 7 p.m.; she needs an A4 poster for the window and a square post for social media; the store colors are dark green and cream; she wants the files in three weeks; her business partner, Omar, also approves.",
      "In your notes, write the summary you would send to Leila, using the list in “Write the brief back”. Include two revision rounds and one thing that is **not** included.",
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Hi Leila, here is what we agreed. Please reply “confirmed”, or tell me what to change.\nGoal: bring new neighbors into Margin Notes for its 10th birthday.\nAudience: people living nearby who haven’t visited yet.\nDeliverables: 1 A4 poster (print PDF and PNG); 1 square post, 1080 × 1080 px (PNG).\nNot included: printing, other sizes, a website banner. Happy to quote for these.\nSchedule: two ideas by April 28; your feedback by April 30; final files by May 7. The party is Saturday, May 15, 4 to 7 p.m.\nRevision rounds: two rounds of changes after you choose an idea.\nApprovals: you and Omar send one combined set of comments each round. You give the final yes.\nColors: Margin Notes dark green and cream.", label:"Example answer to Your turn 2"},
      "“One combined set of comments” is a small line that saves a lot of time. Without it, two people may ask for opposite changes on different days."
    ]},
    {h:"Design the summary", body:[
      "Designers often design their own documents too. A clear project summary looks professional, and clients read it.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u14-l6-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a one-page project summary",
       prompt:"Design a one-page project summary for Leila, using your text from Your turn 2. Make it easy to scan: clear headings, short lines, and the dates easy to find. Then save it.",
       text:"**A one-page project summary for Margin Notes.**\n\nUse your text from Your turn 2. Make sure **Grid** is on.\n\n1. At the top: “Project summary: Margin Notes 10th birthday” and a line for the date you send it.\n2. Below, use clear headings: **Goal**, **Deliverables**, **Not included**, **Schedule**, **Revision rounds**, **Approvals**.\n3. Keep each part short: lists of one line each, not paragraphs.\n4. Make the **schedule dates** easy to find: bold, a small table, or a line of dates.\n5. Use Margin Notes’ colors (a dark green such as #1F4D3A and a cream such as #F5EFE0) with care: check that all text shows ✓ for contrast.\n6. Tap **☆ Save** and name the version **Summary**. Tap **Squint test**: can you still see the headings? If they fade into the text, make them bigger: about 1.5 times the text size or more, such as 18 pt bold over 11 pt text.",
       rubric:["The page has all six parts: goal, deliverables, not included, schedule, revision rounds, approvals","Headings are clearly stronger than the text under them","The schedule dates are easy to find","Each part uses short lines, not long paragraphs","All text shows ✓ for contrast in the lab","I saved a version named Summary"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Page: cream #F5EFE0. Two columns on the six-column grid.\nTop: “Project summary” 12 pt, #1F4D3A, letter-spaced; “Margin Notes 10th birthday” 30 pt bold #1F4D3A; “Sent April 21” 10 pt #444444.\nLeft column: Goal, Deliverables, Not included. Headings 18 pt bold #1F4D3A, text 11 pt #222222, with 24 pt of space above each heading, so the parts fill the page from top to bottom.\nRight column: Schedule as three lines with the dates in bold: “Apr 28 · two ideas”, “Apr 30 · your feedback”, “May 7 · final files”. Then Revision rounds and Approvals.\nBottom: a thin green line and “Party: Saturday, May 15, 4 to 7 p.m.”\nSquint test: the title, the six headings and the dates stand out clearly. (At 13 pt, the headings faded into the text.)", label:"Model answer to Your turn 3"},
      "This is information design (Unit 9) used for your own business. The same skills that make a poster clear make a summary clear."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting to design after one vague message","Have a first conversation with prepared questions"],["Keeping the agreement in your head","Write it back and ask the client to confirm"],["Unlimited changes","Agree on a number of revision rounds"],["Saying yes to every extra request","Say what it adds, and let the client choose"],["Signing what you don’t understand","Ask a qualified local person first"]]}
    ]},
    {h:"Key words", body:[
      {terms:["discovery-call","scope-of-work","scope-creep","revision-round"]}
    ]},
    {h:"More key words", body:[
      {terms:["project-fee","spec-work","design-agreement","usage-rights","kill-fee"]}
    ]}
   ],
   try:[
    {id:"d1u14-l6-x1", after:1, type:"match", q:"Match each question to its group.", pairs:[
      ["“What should be different after this?”","Goal","It asks what the design must achieve."],
      ["“Who must notice it?”","Audience","It asks who the design is for."],
      ["“What sizes and formats do you need?”","Deliverables","It asks what exactly you hand over."],
      ["“Who gives the final yes?”","Decisions","It asks who approves."]
    ]},
    {id:"d1u14-l6-x2", after:4, type:"mcq", q:"Rafael asked for one flyer. Now he also wants a banner, a sticker and “a quick video”. What is this called, and what is a good response?", options:[
      {t:"Scope creep; say what the extras would add in time and cost, and let him choose", ok:true, why:"It is friendly and clear, and the client decides with full information."},
      {t:"Scope creep; refuse all extra work", why:"Extras can be fine if they are agreed."},
      {t:"A revision round; do everything for free", why:"New items are not changes to the agreed flyer."},
      {t:"Normal; clients always get extra items included in the first price, as a sign of good service", why:"Only what was agreed is included."}
    ]},
    {id:"d1u14-l6-x3", after:4, type:"sort", q:"Leila’s agreed scope is one A4 poster and one square post, with two revision rounds. Is each request inside or outside the scope?", buckets:["Inside","Outside"], items:[
      {t:"Changing the poster headline in round one", b:0, why:"It is a change to an agreed deliverable, within the agreed rounds."},
      {t:"A website banner", b:1, why:"It is a new deliverable."},
      {t:"Moving the date on the post in round two", b:0, why:"It is a change inside the second round."},
      {t:"A third round of changes", b:1, why:"Two rounds were agreed."},
      {t:"Printing 200 posters", b:1, why:"Printing was listed as not included."}
    ]},
    {id:"d1u14-l6-x4", after:5, type:"mcq", q:"What is spec work?", options:[
      {t:"Doing full design work for free in the hope of being chosen or paid later", ok:true, why:"Many design “contests” are examples of spec work."},
      {t:"Writing the technical specifications for a print job: paper, size, colors and quantity", why:"That is a spec sheet, not spec work."},
      {t:"Any work for a charity", why:"Choosing to help a cause, with an agreed scope, is different."},
      {t:"Work paid by the hour instead of by the project", why:"That is an hourly rate."}
    ]},
    {id:"d1u14-l6-x5", after:5, type:"mcq", q:"Which statement about pricing is accurate?", options:[
      {t:"An estimate is a best guess; a quote is usually a fixed price for a fixed scope", ok:true, why:"Make clear which one you are giving."},
      {t:"Every country has one official price for a poster", why:"Prices vary widely."},
      {t:"A project fee protects you even if the scope is unclear", why:"An unclear scope lets the work grow without the fee growing."},
      {t:"Designers should never ask for any part of the fee before starting, because it looks untrustworthy", why:"Many designers ask for part of the fee first."}
    ]},
    {id:"d1u14-l6-x6", after:6, type:"mcq", q:"In an agreement, what is the difference between a license and a transfer of copyright?", options:[
      {t:"A license gives permission to use the work; a transfer moves the ownership", ok:true, why:"They are very different, and laws differ by country."},
      {t:"There is no difference", why:"They give the client very different rights."},
      {t:"A license is only for photos", why:"Licenses apply to all kinds of creative work."},
      {t:"A transfer only lasts one year, and after that the copyright returns to you", why:"That is not how a transfer works."}
    ]},
    {id:"d1u14-l6-x7", after:7, type:"mcq", q:"Grace wants her catering menu in English and Swahili. What is the safest approach?", options:[
      {t:"Ask a fluent Swahili speaker to write or check the Swahili text", ok:true, why:"Machine translation alone can make embarrassing mistakes."},
      {t:"Use a translation app and send it straight to print", why:"No fluent check means errors may print."},
      {t:"Only use English, since it is easier", why:"Grace asked for both languages for her audience."},
      {t:"Write the Swahili yourself from a phrasebook to save time and money", why:"A phrasebook is not enough for a menu people rely on."}
    ]},
    {id:"d1u14-l6-x8", after:11, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="8" y="16" font-weight="bold">B</text><rect class="d-panel" x="8" y="24" width="150" height="140" stroke-width="1.5"/><rect class="d-softf" x="16" y="34" width="134" height="5"/><rect class="d-softf" x="16" y="44" width="128" height="5"/><rect class="d-softf" x="16" y="54" width="134" height="5"/><rect class="d-softf" x="16" y="64" width="120" height="5"/><rect class="d-softf" x="16" y="74" width="134" height="5"/><rect class="d-softf" x="16" y="84" width="130" height="5"/><rect class="d-softf" x="16" y="94" width="134" height="5"/><rect class="d-softf" x="16" y="104" width="110" height="5"/><rect class="d-softf" x="16" y="114" width="134" height="5"/><rect class="d-softf" x="16" y="124" width="126" height="5"/><text x="178" y="16" font-weight="bold">A</text><rect class="d-panel" x="178" y="24" width="154" height="140" stroke-width="1.5"/><rect class="d-inkf" x="186" y="32" width="110" height="10"/><rect class="d-inkf" x="186" y="54" width="40" height="6"/><rect class="d-softf" x="186" y="64" width="60" height="4"/><rect class="d-softf" x="186" y="72" width="54" height="4"/><rect class="d-inkf" x="186" y="88" width="40" height="6"/><rect class="d-softf" x="186" y="98" width="60" height="4"/><rect class="d-inkf" x="262" y="54" width="40" height="6"/><rect class="d-gold" x="262" y="64" width="62" height="10" stroke-width="1"/><rect class="d-gold" x="262" y="78" width="62" height="10" stroke-width="1"/><rect class="d-gold" x="262" y="92" width="62" height="10" stroke-width="1"/><rect class="d-inkf" x="186" y="118" width="40" height="6"/><rect class="d-softf" x="186" y="128" width="60" height="4"/></svg>', alt:"Two project summaries. B is one long block of even gray lines. A has a dark title, short bold headings with one or two short lines each, and on the right three highlighted date boxes.", q:"Which project summary will a busy client read and check more easily?", options:[
      {t:"A", ok:true, why:"Headings, short lines and highlighted dates make it easy to scan."},
      {t:"B", why:"One long block hides the dates and decisions."}
    ]},
    {id:"d1u14-l6-x9", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-sage" x="10" y="10" width="190" height="130" rx="10" stroke-width="2"/><text x="105" y="34" text-anchor="middle" font-weight="bold">Agreed scope</text><text class="s" x="24" y="62">A4 poster</text><text class="s" x="24" y="84">Square post</text><text class="s" x="24" y="106">2 revision rounds</text><rect class="d-rose" x="230" y="56" width="100" height="40" rx="8" stroke-width="1.5"/><text class="s" x="280" y="81" text-anchor="middle">Window banner</text></svg>', alt:"A box labeled Agreed scope, with A4 poster, Square post and 2 revision rounds inside. Outside the box is a separate label: Window banner.", q:"Leila now asks for the window banner. What is the best reply?", options:[
      {t:"“Happy to. It isn’t in what we agreed, so here is the extra time and cost.”", ok:true, why:"It is friendly and clear, and the client chooses."},
      {t:"Make it quietly, without saying anything", why:"Unnoticed extra work is how scope creep grows."},
      {t:"“No, that is not my job.”", why:"Extras can be fine if they are agreed."},
      {t:"Count it as the second revision round", why:"A new item is not a change to an agreed one."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Write one thing back", how:["Next time someone asks you to make something, even a small favor, write back two or three lines: what you will make, by when, and what is not included.","Ask them to confirm."]},
     {t:"Learn your local rules", how:["Find one free, official source of small-business or freelance advice where you live.","Note what it says about written agreements. Don’t share personal details anywhere to do this."]},
     {t:"Reflect", how:["Which first-conversation question would have saved you trouble in the past?","How do people in your culture or workplace say “no” politely?"]}
   ], proof:"Eight discovery questions, a written-back brief, and a project summary saved in the lab."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. Its parts on the client brief and on presenting to clients."}],
   sources:[
     {t:"AIGA: Position on spec work", url:"https://www.aiga.org/resources/aiga-position-on-spec-work"}
   ]
  },
  /* ===================== LESSON 7 · Presenting your design ===================== */
  {id:"d1u14-l7", title:"Presenting your design", minutes:65,
   hook:{q:"You show a client your poster. Where should your presentation start?", options:["With the goal and audience you agreed on","With the typeface you chose","With an apology that it isn’t finished"], answer:0,
     reveal:"**With the agreed goal.** When you start with the goal and audience, everyone judges the design against the same thing. When you start with the typeface, people judge by taste. This lesson shows how to present a design with reasons, in context, and how to handle questions."},
   goals:[
     "Structure a short design presentation, from goal to decision",
     "Explain design choices with reasons linked to the brief",
     "Show work in context, and choose how many options to present",
     "Handle taste comments and questions, in person and at a distance"
   ],
   learn:[
    {h:"A presentation is part of the design", body:[
      {lead:"A good design can fail in a bad presentation. People decide in a few minutes, and they decide on what they understood."},
      "Presenting a design is a kind of spoken explanation. The Articulation track teaches the speaking skills: planning main points ({{main-points-structure|main points and structure}}), explaining clearly and handling questions ({{handling-questions|handling questions}}). Digital Foundations covers slides ({{slide-design|slide design}}). This lesson adds what is special about showing design work.",
      {key:"You are not asking “Do you like it?” You are showing “Here is how this meets the goal we agreed on.”"}
    ]},
    {h:"Start with the brief", body:[
      "A simple order works for most design presentations, from a two-minute chat to a full meeting:",
      {fig:'<svg viewBox="0 0 340 240"><defs><marker id="m14p" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L6 3 L0 6 Z"/></marker></defs><rect class="d-sage" x="60" y="4" width="220" height="32" rx="16" stroke-width="2"/><text x="170" y="25" text-anchor="middle">1 Goal and audience</text><rect class="d-lup" x="60" y="50" width="220" height="32" rx="16" stroke-width="2"/><text x="170" y="71" text-anchor="middle">2 What we learned</text><rect class="d-gold" x="60" y="96" width="220" height="32" rx="16" stroke-width="2"/><text x="170" y="117" text-anchor="middle">3 The idea, in one sentence</text><rect class="d-panel" x="60" y="142" width="220" height="32" rx="16" stroke-width="2"/><text x="170" y="163" text-anchor="middle">4 Walk through the design</text><rect class="d-rose" x="60" y="188" width="220" height="32" rx="16" stroke-width="2"/><text x="170" y="209" text-anchor="middle">5 What I need from you</text><path class="d-ink" d="M170 36 V48 M170 82 V94 M170 128 V140 M170 174 V186" stroke-width="2" marker-end="url(#m14p)"/></svg>', alt:"Five steps from top to bottom: 1 Goal and audience, 2 What we learned, 3 The idea in one sentence, 4 Walk through the design, 5 What I need from you.", cap:"A five-step order for presenting a design."},
      {ol:[
        "**Goal and audience:** “We agreed the poster should bring neighbors who have never visited.”",
        "**What we learned:** one or two insights from research. “Two neighbors asked whether it costs money.”",
        "**The idea:** one sentence. “The poster opens the door: it says ‘Come in. It’s free.’ before anything else.”",
        "**Walk through the design** in the order people will see it: first, second, third.",
        "**What I need from you:** a decision, feedback on one question, or approval. Say it clearly."
      ]}
    ]},
    {h:"Show it in context", body:[
      "A poster on a big screen in a meeting room looks different from a poster on a café wall. Show the work as people will meet it:",
      {list:[
        "Print it at real size and hold it up, or tape it to a wall and step back two meters.",
        "Show a social post on a phone, inside a feed, not alone on a large screen.",
        "Use a **[[mockup|mockup]]** (Unit 10): the design placed into a photo of the real setting. Make it honest: the same size and light as in real life."
      ]},
      "A **[[presentation-board|presentation board]]** puts the design next to its context on one page: the brief in a few words, the design, and two or three reasons. It is useful when you can’t be in the room."
    ]},
    {h:"How many options?", body:[
      "Designers disagree about this. Some present one strong recommendation. Others present two or three real directions. Both can work if you follow some rules:",
      {list:[
        "**Present only options you would be happy to deliver.** Clients often pick the weak one you added to fill space.",
        "**Make the options really different** (lesson 4), and explain what each one does well.",
        "**Say which you recommend, and why,** linked to the goal.",
        "**Don’t show ten.** Too many options make it hard to decide, and they suggest you didn’t choose."
      ]},
      "Early in a project, two or three directions, as moodboards or sketches, help the client choose the path. Later, one design with small, clear choices is usually better."
    ]},
    {h:"Reasons, not adjectives", body:[
      "A **[[design-rationale|design rationale]]** is the reason behind a choice, linked to the goal. Adjectives such as “clean”, “modern” or “fun” are not reasons. They are opinions, and the client may have different ones.",
      {table:[["Adjective","Rationale"],["“I made it clean and modern.”","“There are only three sizes of text, so people see the name, then the date, then the details.”"],["“Yellow is fun.”","“Visitors follow yellow flags on the day, so the yellow on the poster connects the two.”"],["“I used a nice font.”","“This typeface has open, round letters that are easy to read from two meters, and it feels friendly rather than formal.”"]]},
      "The pattern is: **choice + because + goal or audience**. If you can’t find a reason for a choice, maybe it isn’t needed."
    ]},
    {h:"Give reasons", body:[
      {fig:'<svg viewBox="0 0 340 260"><rect class="d-inkf" x="90" y="6" width="160" height="246"/><path class="d-gold" d="M110 40 Q170 0 230 40 Q170 80 110 40 Z" stroke-width="2"/><text class="d-panel" stroke-width="0" x="170" y="112" text-anchor="middle" font-weight="bold">PACIFIC</text><text class="d-panel" stroke-width="0" x="170" y="134" text-anchor="middle" font-weight="bold">DANCE NIGHT</text><rect class="d-gold" x="110" y="152" width="120" height="30" rx="15" stroke-width="0"/><text x="170" y="172" text-anchor="middle" font-weight="bold">Fri, Oct 22 · 7 p.m.</text><text class="d-panel" stroke-width="0" x="170" y="206" text-anchor="middle">Harbor Hall · all ages</text><text class="d-panel" stroke-width="0" x="170" y="236" text-anchor="middle">Tickets at the door</text></svg>', alt:"Poster F on a dark background: a gold leaf-like shape at the top, PACIFIC DANCE NIGHT in large white bold letters, a gold pill with Fri, Oct 22, 7 p.m. in dark text, then Harbor Hall, all ages, and Tickets at the door in white.", cap:"Poster F, for Tavita Faleolo’s dance group. The goal: fill the hall with families from the whole neighborhood."},
      {h:"Your turn 1"},
      "Imagine you designed poster F. In your notes, write a **rationale** for each of these four choices, using the pattern **choice + because + goal or audience**:",
      {ol:["The dark background","The date in a gold pill","“all ages” on the place line","The gold shape at the top (Tavita told you it is based on a frangipani flower, which the group uses on its costumes)"]},
      "Example answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. The background is dark because the show is in the evening, and light text and gold stand out on it from across the street.\n2. The date is in a gold pill because it is the second thing people need after the name, and the pill makes it the brightest shape on the page.\n3. “all ages” is on the place line because the goal is families, and parents need to know children can come before they look for tickets.\n4. The gold shape is a frangipani because the group uses it on its costumes, so the poster matches what people will see on stage, and the group agreed to its use.", label:"Example answers to Your turn 1"},
      "Notice reason 4. It mentions the group’s agreement. When a design uses a culture’s symbols, the rationale should show that the people it belongs to were asked."
    ]},
    {h:"Questions and taste", body:[
      "Someone will say, “I don’t like the green.” Don’t argue, and don’t change it on the spot. Treat it as feedback (lesson 6):",
      {ol:[
        "**Ask about the problem:** “What does the green make you think of?”",
        "**Link back to the goal:** “We chose it because …, for …”",
        "**Offer a way to decide:** “Shall I try a version in another color, and we check which one reads better from the door?”"
      ]},
      "Some people in the room may not see the screen well, or may be listening by phone. **Describe what you show**: “On the left, a dark poster with the name in large white letters.” The Articulation track calls this [[visual-description|visual description]]. It helps everyone follow, and it makes you say clearly what you made.",
      {tip:"Write down every question you can’t answer, and promise an answer by a date. Then send it."}
    ]},
    {h:"Presenting from far away", body:[
      "Many presentations happen on a video call or with no meeting at all.",
      {list:[
        "**On a call:** share only the window with the design, zoom in on details, and pause for questions. The Articulation track’s {{speaking-online-talks|speaking online}} has more on this.",
        "**With no meeting:** send a written walkthrough or a short screen recording. Follow the same five steps. End with a clear question and a date: “Please choose A or B by Friday.”",
        "**After any presentation:** send a short summary of what was decided and what happens next. This prevents “I thought we agreed …” later."
      ]}
    ]},
    {h:"Plan a short presentation", body:[
      {h:"Your turn 2"},
      "Plan a three-minute presentation of your Kiln Street poster to Ama, using the five steps. In your notes, write one or two sentences for each step. For step 4, list three things in the order people will see them, each with a rationale. Then say it out loud once, with a timer.",
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Goal and audience: “We agreed the poster should bring neighbors who have never been to an open studio, especially families.”\n2. What we learned: “Two neighbors asked if they had to buy something, and a parent asked whether children could come.”\n3. The idea: “The poster opens the door: it invites people in before it talks about art.”\n4. Walk through: “First you see ‘Come in. It’s free.’, very large, because that answers the neighbors’ question. Second, the name and ‘18 artists open their doors’, so people know what it is. Third, the dates in a yellow strip at the bottom, because yellow matches the flags people follow on the day.”\n5. What I need: “Can you check that every word and date is correct, and tell me by Thursday if the artists are happy with no photo of one artist’s work?”", label:"Example answer to Your turn 2"},
      "If your talk went over three minutes, cut words from step 4, not from steps 1 and 5. The goal and the request are the parts people need most."
    ]},
    {h:"A presentation board", body:[
      "Now build a presentation board you could send to Ama if you can’t meet.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u14-l7-s3", start:"spread-blank", textLabel:"Your brief", t:"Your turn 3: a presentation board",
       prompt:"Make a two-page presentation board: on the left, the goal, the idea and three rationale points; on the right, your Kiln Street poster as an image. Then save it.",
       text:"**A presentation board for Ama.**\n\n1. First, open the task **Your turn 3: act on the log** (lesson 6). If its page doesn’t show **After feedback**, choose it under **Start from a saved version…**. Tap **⤓ Export PNG**. The PNG is saved where your browser keeps downloads. On a computer, that is usually the **Downloads** folder. On a phone, it is usually **Downloads** in the **Files** app (on Android it may be called **My Files** or **Downloads**).\n2. Come back to this task and tap **📷 Your photo**. On a phone, the picker may open your photos first, and the PNG isn’t there. Look for **Browse**, **Files** or **Choose File**, open **Downloads**, and choose the PNG. The names differ between phones, so look for whichever one opens your files.\n3. Put the poster on the **right page**, which starts at X 595. Type these numbers: X 680, Y 124, Width 420, Height 594, then choose **Fit the whole photo**, so none of the poster is cut off. If the poster’s background is the same as the board’s, add a gray rectangle (#999999) at X 676, Y 120, Width 428, Height 602, and tap **↓ Send backward** until it is behind the poster, as a thin frame.\n4. On the **left page**, add with **＋ Heading** and **＋ Text**:\n   • “Kiln Street Open Studios: poster”\n   • **Goal:** one sentence about goal and audience\n   • **Idea:** one sentence\n   • **Why it works:** three rationale points, each “choice + because + goal or audience”\n   • **I need from you:** one clear question and a date\n5. Make the left page easy to scan, with clear headings. Make sure all text shows ✓ for contrast.\n6. Tap **☆ Save** and name the version **Board for Ama**.\n\nIf you can’t export or add a photo on your device, draw a simple version of your poster on the right page with shapes and text.",
       rubric:["The left page states the goal and audience and the idea","There are three rationale points, each with a reason linked to the goal or audience","The board ends with one clear request and a date","The whole poster is visible on the right page, not cut off","All text shows ✓ for contrast in the lab","I saved a version named Board for Ama"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Left page, on a cream background:\n“Kiln Street Open Studios: poster” (24 pt, bold, clay brown)\nGoal: bring neighbors who have never visited, especially families.\nIdea: the poster opens the door before it talks about art.\nWhy it works:\n• “Come in. It’s free.” is the largest text, because neighbors asked whether they had to pay.\n• “Families and children too” is next to the people symbol, because parents asked whether children could come.\n• The dates are in a yellow strip, because visitors follow yellow flags on the day.\nI need from you: please check every word and date by Friday, October 1.\nRight page: the exported poster at X 680, Y 124, Width 420, Height 594, Fit the whole photo, with a thin gray frame behind it.", label:"Model answer to Your turn 3"},
      "This board works without you in the room. That is the test of a good presentation board."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with typefaces and colors","Start with the goal and audience"],["Adjectives such as “clean” and “fun”","Reasons linked to the goal"],["Showing a weak option to fill space","Show only options you would deliver"],["Showing the design small on a big screen only","Show it in context, at real size"],["Ending without a clear request","Say what you need, and by when"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-rationale","presentation-board","mockup","visual-description"]}
    ]}
   ],
   try:[
    {id:"d1u14-l7-x1", after:1, type:"order", q:"Put the five steps of a design presentation in order.", items:[
      {t:"Goal and audience", why:"Everyone judges against the same thing."},
      {t:"What we learned", why:"Research explains the choices that follow."},
      {t:"The idea, in one sentence", why:"You give a short summary before the details."},
      {t:"Walk through the design", why:"You walk through it in the order people will see it."},
      {t:"What I need from you", why:"End with a clear request."}
    ]},
    {id:"d1u14-l7-x2", after:4, type:"sort", q:"Is each sentence a design rationale or only an adjective?", buckets:["Rationale","Only an adjective"], items:[
      {t:"“The date is bold because people must find it in two seconds.”", b:0, why:"It names a choice, a reason and the audience."},
      {t:"“It’s clean and modern.”", b:1, why:"These are opinions, with no reason."},
      {t:"“I used green because the bookstore’s sign is green, so people connect them.”", b:0, why:"It links the choice to what the audience will recognize."},
      {t:"“The layout is fun.”", b:1, why:"It is an adjective, not a reason."},
      {t:"“The photo shows families because families are the audience.”", b:0, why:"It links the choice to the audience."}
    ]},
    {id:"d1u14-l7-x3", after:3, type:"mcq", q:"Which rule about presenting options is good advice?", options:[
      {t:"Present only options you would be happy to deliver", ok:true, why:"Clients often choose a weak option added to fill space."},
      {t:"Always present exactly ten options", why:"Too many options make it hard to decide."},
      {t:"Never say which option you recommend", why:"Your recommendation, with reasons, helps the client decide."},
      {t:"Make the options nearly identical so the choice feels easy", why:"Real options should differ in a big way."}
    ]},
    {id:"d1u14-l7-x4", after:7, type:"mcq", q:"During your presentation, the client says, “I don’t like the green.” What is the best response?", options:[
      {t:"Ask what the green suggests, link it to the goal, offer a test", ok:true, why:"Treat it as feedback: find the problem, explain, offer a way to decide."},
      {t:"Explain color theory until they agree", why:"Arguing makes people defensive."},
      {t:"Change it immediately to their favorite color", why:"First find the problem behind the comment."},
      {t:"Ignore the comment and continue with the next slide", why:"The client’s concern needs an answer."}
    ]},
    {id:"d1u14-l7-x5", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">B</text><rect class="d-panel" x="8" y="24" width="150" height="120" stroke-width="1.5"/><rect class="d-gold" x="48" y="36" width="70" height="96" stroke-width="1.5"/><rect class="d-inkf" x="56" y="46" width="54" height="10"/><text x="178" y="16" font-weight="bold">A</text><rect class="d-lup" x="178" y="24" width="154" height="120" stroke-width="1.5"/><rect class="d-soft" x="186" y="40" width="70" height="90" stroke-width="1"/><rect class="d-softf" x="194" y="48" width="54" height="8"/><rect class="d-softf" x="194" y="62" width="40" height="8"/><rect class="d-gold" x="264" y="56" width="34" height="46" stroke-width="1.5"/><rect class="d-inkf" x="268" y="62" width="26" height="5"/><rect class="d-soft" x="304" y="44" width="22" height="70" stroke-width="1"/><path class="d-ink" d="M178 132 H332" stroke-width="1.5"/></svg>', alt:"B: a poster alone on a plain white background, filling the space. A: the same poster, small, on a wall between other notices and next to a door, with the floor line below.", q:"Which picture better shows a client how the poster will work in real life?", options:[
      {t:"A", ok:true, why:"It shows the poster at its real size, among other notices, as people will meet it."},
      {t:"B", why:"Alone and large, it looks stronger than it will on a busy wall."}
    ]},
    {id:"d1u14-l7-x6", after:7, type:"mcq", q:"Why describe the design out loud while you present it?", options:[
      {t:"Some people can’t see the screen well or are only listening", ok:true, why:"Visual description helps everyone follow."},
      {t:"To fill time in a short meeting", why:"It is for access and clarity, not filler."},
      {t:"Because clients can’t understand pictures", why:"It is about access, not ability."},
      {t:"So you don’t need to show the design at all, which saves time", why:"Description adds to the picture; it doesn’t replace it."}
    ]},
    {id:"d1u14-l7-x7", after:8, type:"mcq", q:"You can’t meet the client, so you send a written walkthrough. How should it end?", options:[
      {t:"With a clear question and a date, such as “Please choose A or B by Friday.”", ok:true, why:"Without a request and a date, nothing gets decided."},
      {t:"With “Let me know what you think!”", why:"It is too open; it invites taste comments without a decision."},
      {t:"With a list of every typeface you tried", why:"That doesn’t help the client decide."},
      {t:"With an apology for not meeting in person, and an offer to meet whenever they are free", why:"A clear request is more useful."}
    ]},
    {id:"d1u14-l7-x8", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="16" font-weight="bold">B</text><g stroke-width="1"><rect class="d-panel" x="8" y="24" width="26" height="36"/><rect class="d-panel" x="38" y="24" width="26" height="36"/><rect class="d-panel" x="68" y="24" width="26" height="36"/><rect class="d-panel" x="98" y="24" width="26" height="36"/><rect class="d-panel" x="128" y="24" width="26" height="36"/><rect class="d-panel" x="8" y="66" width="26" height="36"/><rect class="d-panel" x="38" y="66" width="26" height="36"/><rect class="d-panel" x="68" y="66" width="26" height="36"/><rect class="d-panel" x="98" y="66" width="26" height="36"/><rect class="d-panel" x="128" y="66" width="26" height="36"/></g><text x="178" y="16" font-weight="bold">A</text><rect class="d-gold" x="190" y="24" width="56" height="78" stroke-width="2"/><rect class="d-lup" x="262" y="24" width="56" height="78" stroke-width="1.5"/><text class="s" x="218" y="120" text-anchor="middle">recommended</text></svg>', alt:"B shows ten small poster options in two rows. A shows two clearly different options, one labeled recommended.", q:"Which presentation follows the advice in this lesson?", options:[
      {t:"A", ok:true, why:"It shows a few real options, with a clear recommendation."},
      {t:"B", why:"Ten options make it hard to decide and suggest you didn’t choose."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Present something small", how:["Show a friend or family member something you made: a card, a post, a plan.","Use the five steps, even in one minute, and end with a clear question."]},
     {t:"Rationale practice", how:["Choose a design you see often, such as a sign or app screen.","Write three rationale sentences as if you had designed it."]},
     {t:"Reflect", how:["Which step was hardest to say clearly?","Did anyone comment on taste? How did you respond?"]}
   ], proof:"Four rationale sentences for poster F, a three-minute presentation plan, and a presentation board saved in the lab."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. Its part on presenting concepts to a client."}],
   sources:[
     {t:"Nielsen Norman Group: Design Critiques (presenter and critiquer roles)", url:"https://www.nngroup.com/articles/design-critiques/"}
   ]
  },
  /* ===================== LESSON 8 · Version control for designers ===================== */
  {id:"d1u14-l8", title:"Version control for designers", minutes:60,
   hook:{q:"A folder has poster_final.png, poster_final2.png, poster_FINAL_new.png and poster_final_really.png. Which is the newest?", options:["You can’t tell from the names","poster_final_really.png","poster_FINAL_new.png"], answer:0,
     reveal:"**You can’t tell.** “Final” is the most common word in design file names, and the least useful. This lesson shows how to name, save, compare and share versions so you can always go back, and always know which file is which."},
   goals:[
     "Explain why designers keep versions",
     "Name files with a clear pattern: project, item, version number and ISO date",
     "Write a short changelog",
     "Save, name, compare and choose versions in the Design Lab and other apps"
   ],
   learn:[
    {h:"Why keep versions", body:[
      {lead:"In this unit you have already saved versions named Start, Loop 1, Idea A, Before feedback. That is version control, in its simplest form."},
      "**[[version-control|Version control]]** means keeping a history of a project: what changed, when, by whom and why, so any earlier version can be seen or brought back. Programmers use special tools for it (Making with Code covers {{why-version-control|Git}}). Designers need the same idea, with simpler tools.",
      {list:[
        "**Go back** when a change makes things worse, or a client says, “Actually, I preferred the second one.”",
        "**Compare** two versions side by side, to see what a change really did.",
        "**Try boldly**, because nothing is lost.",
        "**Show your process** in a portfolio (Unit 15): clients and employers like to see how a design grew.",
        "**Work with others** without overwriting each other’s work."
      ]}
    ]},
    {h:"A naming pattern", body:[
      "Choose one pattern for file names and use it every time. One pattern that works well:",
      {ex:"kilnstreet_poster_v03_2027-09-21.png\nproject _ item _ version _ date . type", label:"A file name in four parts", mono:true},
      {list:[
        "**Project and item** first, so related files sort together.",
        "**A version number with leading zeros:** v01, v02 … v10. Without the zero, many programs and websites sort v10 before v2.",
        "**The date as YYYY-MM-DD**, the international standard ISO 8601. Dates in this order sort correctly by name. Dates like 09-21-2027 or 21-09-2027 do not, and readers in different countries read them differently.",
        "**No “final”.** Everything is final until the next change. If you must mark the delivered file, add “delivered” and the date."
      ]},
      {fig:'<svg viewBox="0 0 340 200"><text x="10" y="18" font-weight="bold">Unclear</text><rect class="d-rose" x="6" y="26" width="160" height="164" rx="6" stroke-width="1.5"/><text class="s" x="14" y="50">poster final.png</text><text class="s" x="14" y="72">poster final2.png</text><text class="s" x="14" y="94">poster FINAL new.png</text><text class="s" x="14" y="116">poster v10.png</text><text class="s" x="14" y="138">poster v2.png</text><text class="s" x="14" y="160">poster 21-9.png</text><text x="180" y="18" font-weight="bold">Clear</text><rect class="d-sage" x="176" y="26" width="160" height="164" rx="6" stroke-width="1.5"/><text class="s" x="184" y="50">poster_v01_2027-09-14</text><text class="s" x="184" y="72">poster_v02_2027-09-15</text><text class="s" x="184" y="94">poster_v03_2027-09-21</text><text class="s" x="184" y="116">poster_v04_2027-09-22</text><text class="s" x="184" y="138">poster_v10_2027-10-01</text><text class="s" x="184" y="160">delivered_2027-10-02</text></svg>', alt:"Two lists of file names. Unclear: poster final, poster final2, poster FINAL new, poster v10 listed before poster v2, and poster 21-9. Clear: poster_v01 to v04 and v10 with ISO dates from 2027-09-14 to 2027-10-01, in order, and delivered_2027-10-02.", cap:"Left: you can’t tell the order. Right: the names sort themselves."},
      "Digital Foundations has more on {{file-naming|file naming}}. Spaces work in most systems, but underscores or hyphens avoid problems when files go to websites and printers."
    ]},
    {h:"Rename a messy folder", body:[
      {h:"Your turn 1"},
      "Rafael’s bike co-op folder has these files. In your notes, rename each one with the pattern **project_item_vNN_YYYY-MM-DD**, using the dates in parentheses. Then list them in the order they will sort.",
      {ex:"flyer.png (made March 3, 2027)\nflyer NEW.png (March 5, 2027)\nflyer final.png (March 9, 2027)\nflyer final 2 (rafael changes).png (March 12, 2027)\nsticker.png (March 5, 2027)\nflyer printed version.pdf (March 14, 2027)", label:"Your turn 1: the folder", mono:true},
      "The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"bikecoop_flyer_v01_2027-03-03.png\nbikecoop_flyer_v02_2027-03-05.png\nbikecoop_flyer_v03_2027-03-09.png\nbikecoop_flyer_v04_2027-03-12.png\nbikecoop_flyer_v05_delivered_2027-03-14.pdf\nbikecoop_sticker_v01_2027-03-05.png", label:"Answer to Your turn 1", mono:true},
      "The flyer files sort in order, and the sticker sorts after them, in its own group. The printed PDF keeps a version number before “delivered”, so it sorts after v04. Without the number, “delivered” would sort before “v01”, because d comes before v. Rafael’s comments are no longer in a file name: they belong in a changelog, below."
    ]},
    {h:"When to save a version", body:[
      "Saving every minute makes a history too long to use. Save a named version at meaningful moments:",
      {list:[
        "**Before a big change**, so you can go back.",
        "**For each different idea** (lesson 4), so you can compare them.",
        "**Before and after each round of feedback** (lesson 6).",
        "**When you send something** to a client or a printer."
      ]},
      "Where you can, make **one main change per version**. Then, when you compare, you know which change made the difference (Unit 1’s [[iteration|iteration]]).",
      "A **[[changelog|changelog]]** is a short list of what changed in each version and why. One line each is enough:",
      {ex:"v03 2027-09-21: “Come in. It’s free.” moved to the top, because two neighbors asked about cost.\nv04 2027-09-22: added “Families and children too”, because a parent asked.\nv05 2027-09-24: yellow date strip, to match the flags. Ama approved.", label:"A changelog", mono:true}
    ]},
    {h:"Version history in apps", body:[
      "Many apps keep versions for you. Names and menus change between versions of each app, so if yours looks different, search its help for “version” or “history”.",
      {list:[
        "**Online documents and design tools** often keep a **[[version-history|version history]]** automatically. Penpot, the free design tool in the browser, added a version history in 2024 (it needs a computer).",
        "**Krita** (free, on computers) has **File → Save Incremental Version**, which saves a new numbered copy of the file each time.",
        "**ibisPaint X:** before a big change, make a copy of the artwork in My Gallery. Then you can always go back to the copy.",
        "**Inkscape** (free, needs a computer): use **Save As** with the next version number in the name.",
        "**Git** is excellent for text and code. Large image files make Git repositories heavy, so teams that use Git for design files often add an extension called Git LFS (Large File Storage). Many designers use their app’s history instead."
      ]},
      {warn:"Version history is not a backup. If the device or account is lost, the history goes with it. Keep important work in a second place too ({{backup|backups}})."}
    ]},
    {h:"Versions in the Design Lab", body:[
      "The Design Lab saves versions for each task, on this device only:",
      {list:[
        "**☆ Save** keeps a version. The lab keeps your 10 latest versions for each task, plus the one you mark **★ Best**.",
        "Each version under **Saved versions** has a thumbnail and a **name box**: type a name such as *Before* or *Try 2*.",
        "**Compare with…** under a version opens **Compare two versions**, with a line you drag, or a **Wipe** slider.",
        "**☆ Mark best** marks the version later tasks will use as your “before”.",
        "**Start from a saved version…**, when a task opens, lets you bring in a version from an earlier task.",
        "**⤓ Export PNG** saves a picture of your design as a file. Do this for versions you want to keep outside the lab, or on another device."
      ]},
      "Because the lab keeps only 10 versions per task, mark your best and export the ones that matter."
    ]},
    {h:"Working on files together", body:[
      "When several people work on one design, versions get confusing fast. A few habits help:",
      {list:[
        "**One source of truth.** Keep the working file in one shared place, and agree that this is the real one. A **[[source-of-truth|source of truth]]** stops five copies drifting apart by email.",
        "**Say who is editing.** Two people changing the same file at the same time can overwrite each other’s work.",
        "**Send exports, not working files,** to people who only need to look: a PNG or PDF with a version name.",
        "**Keep the changelog where everyone can read it.**"
      ]}
    ]},
    {h:"Write a changelog", body:[
      {h:"Your turn 2"},
      "Look at your saved Kiln Street versions so far, in the lab or in your notes: Start, Loop 1, Ideas A to C, Before feedback, After feedback. In your notes, write a **changelog** with one line for each version: number, date, what changed and **why**.",
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"v01 Start: first poster in 20 minutes, no research.\nv02 Loop 1: “Free, and everyone is welcome” moved under the title, because of my problem statement.\nv03 Idea A: the flag leads, to stop people from far away.\nv04 Idea B (★): “Come in. It’s free.” leads, because the problem is that neighbors don’t feel welcome.\nv05 Idea C: a photo leads, to test a warmer feeling.\nv06 After feedback: “18 artists” larger; “Families and children too” added, because two neighbors and Ama asked.", label:"Example answer to Your turn 2"},
      "Every line has a **why**. In six months, the why is the part you will have forgotten, and it is the part a client or employer will ask about."
    ]},
    {h:"One change per version", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u14-l8-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: three versions, one change each",
       prompt:"Open your newest Kiln Street poster, then make three versions with one main change each, name them with version numbers, compare the first and last, mark the best, and export it with a clear file name.",
       text:"**Three versions, one change each.**\n\n1. Under **Start from a saved version…**, find the group **Your turn 3: act on the log** and open **After feedback**. If you have none on this device, add the seven lines of the brief quickly.\n2. Tap **☆ Save** and name it **v07 start**.\n3. Make **one** main change, for example the headline size. Save it as **v08 headline**.\n4. Make one different change, for example the background color. Save it as **v09 color**.\n5. Make one more change, for example the spacing between groups (**↧ Make room below** helps). Save it as **v10 spacing**.\n6. Under **v10 spacing**, choose **v07 start** in **Compare with…**. Is every change an improvement? If one made it worse, open an earlier version with **Open** and continue from there.\n7. Tap **☆ Mark best** on the strongest version, and **⤓ Export PNG**. Rename the file to a clear name, such as kilnstreet_poster_v10_2027-09-28.png. On a computer, rename it in the **Downloads** folder. On a phone, open the **Files** app (or **My Files**), go to **Downloads**, press and hold the file (or tap **⋯** or **⋮** beside it) and choose **Rename**.",
       rubric:["I saved four versions named v07 to v10, each with a short label","Each new version has one main change","I compared the first and last versions with Compare with…","I marked the strongest version as ★ best","I exported the best version and gave the file a clear name with an ISO date","All text shows ✓ for contrast in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"v07 start: the After feedback poster.\nv08 headline: “Come in. It’s free.” from 54 pt to 66 pt. Better: it reads from farther away.\nv09 color: page from cream to light yellow. Worse: the yellow date strip no longer stands out.\nv10 spacing: I opened v08 again, then added more space between the name group and the date group. Better: three clear groups.\nCompare v07 with v10: the headline is bigger and the groups are clearer.\n★ best: v10. Exported as kilnstreet_poster_v10_2027-09-28.png.", label:"Model answer to Your turn 3"},
      "The color change made things worse, and because it was a separate version, it was easy to leave out. That is the whole reason for one change per version."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“final”, “final2”, “FINAL_new”","Version numbers and ISO dates"],["v1, v2 … v10 sorting wrongly","Leading zeros: v01, v02 … v10"],["Many changes in one version","One main change per version"],["Comments in file names","A changelog with the why"],["Trusting version history as a backup","Keep a second copy elsewhere"]]}
    ]},
    {h:"Key words", body:[
      {terms:["version-control","version-history","changelog","iso-8601-date","source-of-truth","backup"]}
    ]}
   ],
   try:[
    {id:"d1u14-l8-x1", after:1, type:"mcq", q:"Which file name follows the pattern from this lesson?", options:[
      {t:"bookstore_poster_v04_2027-05-02.png", ok:true, why:"It has the project, the item, a version with a leading zero and an ISO date."},
      {t:"poster final NEW.png", why:"“Final” and “new” say nothing about order."},
      {t:"bookstore_poster_v4_05-02-27_final_ok.png", why:"It has no leading zero, and the date is in a local order that doesn’t sort."},
      {t:"2.png", why:"It has no project, item or date."}
    ]},
    {id:"d1u14-l8-x2", after:1, type:"order", q:"Put these file names in the order a computer sorts them by name.", items:[
      {t:"flyer_v01_2027-03-03.png", why:"v01 comes first."},
      {t:"flyer_v02_2027-03-05.png", why:"Version v02 comes next."},
      {t:"flyer_v09_2027-03-20.png", why:"v09 comes before v10, because of the leading zero."},
      {t:"flyer_v10_2027-04-01.png", why:"v10 sorts last."}
    ]},
    {id:"d1u14-l8-x3", after:1, type:"mcq", q:"Why use dates in the form YYYY-MM-DD in file names?", options:[
      {t:"They sort correctly by name and mean the same in every country", ok:true, why:"It is the international standard ISO 8601."},
      {t:"They are shorter than other date forms", why:"They are about the same length."},
      {t:"Computers can’t read other date forms", why:"Computers can store them; they just don’t sort well by name."},
      {t:"It is required by law in most countries for all business documents", why:"It is a standard, not a law."}
    ]},
    {id:"d1u14-l8-x4", after:4, type:"mcq", q:"Why make one main change per version when you can?", options:[
      {t:"So when you compare, you know which change helped or hurt", ok:true, why:"Several changes at once hide each other’s effects."},
      {t:"Because most design apps only allow one change between two saves of a file", why:"Apps allow any number of changes."},
      {t:"Because clients pay per version", why:"This is about learning what works."},
      {t:"So the version list is as long as possible", why:"Long lists aren’t the goal."}
    ]},
    {id:"d1u14-l8-x5", after:6, type:"mcq", q:"How many versions does the Design Lab keep for each task?", options:[
      {t:"The 10 latest, plus the one marked ★ Best", ok:true, why:"So mark your best and export the versions that matter."},
      {t:"Every version forever, on every device", why:"Versions stay on this device, and only the 10 latest plus the best."},
      {t:"Only one", why:"It keeps up to 10, plus the best."},
      {t:"As many as you like, but only after you sign in with an account", why:"The lab has no accounts; work stays on the device."}
    ]},
    {id:"d1u14-l8-x6", after:5, type:"mcq", q:"A designer’s laptop is stolen. Her app kept a full version history of her work. What is the problem?", options:[
      {t:"Version history isn’t a backup: it was on the same laptop", ok:true, why:"Keep important work in a second place too."},
      {t:"There is no problem; version history is always stored online", why:"Some version history is stored online and some isn’t, so don’t assume."},
      {t:"Version history only keeps text files, not images", why:"Many design apps keep image versions."},
      {t:"She should have named the files with “final”", why:"Names don’t protect against loss."}
    ]},
    {id:"d1u14-l8-x7", after:7, type:"sort", q:"Is each habit good or risky when several people work on one design?", buckets:["Good","Risky"], items:[
      {t:"Keeping one working file in one shared place", b:0, why:"It gives a single source of truth."},
      {t:"Emailing working files back and forth", b:1, why:"Copies drift apart."},
      {t:"Saying who is editing now", b:0, why:"It stops people overwriting each other’s work."},
      {t:"Sending a PNG to people who only need to look", b:0, why:"They see it without touching the working file."},
      {t:"Two people editing the same file at the same time without telling each other", b:1, why:"One can overwrite the other."}
    ]},
    {id:"d1u14-l8-x8", after:3, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="90" rx="6" stroke-width="1.5"/><text class="s" x="16" y="46">menu_v01_2027-06-01</text><text class="s" x="16" y="68">menu_v02_2027-06-03</text><text class="s" x="16" y="90">menu_v03_2027-06-08</text><text x="178" y="16" font-weight="bold">B</text><rect class="d-panel" x="178" y="24" width="154" height="90" rx="6" stroke-width="1.5"/><text class="s" x="186" y="46">menu NEW</text><text class="s" x="186" y="68">menu (Grace edits)</text><text class="s" x="186" y="90">menu final ok</text></svg>', alt:"Two folders. A has menu_v01_2027-06-01, menu_v02_2027-06-03 and menu_v03_2027-06-08. B has menu NEW, menu (Grace edits) and menu final ok.", q:"In which folder can a new teammate find the latest menu without asking?", options:[
      {t:"A", ok:true, why:"Version numbers and ISO dates show the order at once."},
      {t:"B", why:"“NEW”, “edits” and “final ok” don’t show which came last."}
    ]},
    {id:"d1u14-l8-x9", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="88" rx="6" stroke-width="1.5"/><text class="s" x="16" y="48">v03: changed stuff</text><text class="s" x="16" y="70">v04: more changes</text><text class="s" x="16" y="92">v05: fixed</text><text x="178" y="16" font-weight="bold">B</text><rect class="d-panel" x="178" y="24" width="154" height="88" rx="6" stroke-width="1.5"/><text class="s" x="186" y="48">v03: date larger;</text><text class="s" x="186" y="62">Ama couldn’t find it</text><text class="s" x="186" y="84">v04: map link; two</text><text class="s" x="186" y="98">neighbors asked</text></svg>', alt:"Two changelogs. A says: v03 changed stuff, v04 more changes, v05 fixed. B says: v03 date larger, Ama couldn’t find it; v04 map link, two neighbors asked.", q:"Which changelog will help you most in six months?", options:[
      {t:"A", why:"It says nothing about what changed or why."},
      {t:"B", ok:true, why:"Each line says what changed and why."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Tidy one folder", how:["Choose one folder of your own files: photos, documents or designs.","Rename the files in one project with the pattern from this lesson, and delete true duplicates only after checking."]},
     {t:"Find your app’s history", how:["In one app you use for writing or drawing, find its version history or a way to save numbered copies.","Write down where it is, so you can find it when you need it."]},
     {t:"Reflect", how:["Have you ever lost work, or sent the wrong version? What would have prevented it?","Which habit from this lesson will you keep?"]}
   ], proof:"A renamed file list, a changelog for your Kiln Street versions, and versions v07 to v10 in the lab with an exported, clearly named PNG."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. Background on the stages that versions record."}],
   sources:[
     {t:"Krita Manual: File Menu (Save Incremental Version)", url:"https://docs.krita.org/en/reference_manual/main_menu/file_menu.html"},
     {t:"Penpot 2.4 release: version history (AlternativeTo news, 2024)", url:"https://alternativeto.net/news/2024/12/penpot-2-4-brings-viewer-roles-version-history-new-penpot-file-format-and-more"}
   ]
  },
  /* ===================== LESSON 9 · Designing with real users ===================== */
  {id:"d1u14-l9", title:"Designing with real users", minutes:70,
   hook:{q:"Disability rights activists made the slogan “Nothing about us without us” famous. What does it ask designers to do?", options:["Include the people affected in the decisions, from the start","Test the finished design with a few users","Follow accessibility rules carefully"], answer:0,
     reveal:"**Include people in the decisions.** Testing and rules matter too, but the slogan asks for more: people should help decide what is made, not only react to it at the end. This lesson shows where co-design comes from, how much say people can have, and how to run a small, fair co-design session."},
   goals:[
     "Explain the difference between testing with users and designing with them",
     "Describe where participatory design and co-design come from",
     "Place a project on a ladder of participation",
     "Plan a small co-design session that is fair, safe and accessible"
   ],
   learn:[
    {h:"Testing, or designing together?", body:[
      {lead:"In Unit 12 you watched people use a design and found problems ({{small-budget-testing|small-budget testing}}). Here people help make the design."},
      "There are two different ways to work with users:",
      {table:[["Designing for people","Designing with people"],["The designer decides; people test the result","People help decide what to make and how"],["People react to options","People also create ideas, words and sketches"],["Good for finding problems","Good for finding the right problem and the right language"]]},
      "Both are useful. Testing tells you whether people can use something. Designing with people tells you whether you are making the right thing at all, and in words people really use."
    ]},
    {h:"Where co-design comes from", body:[
      "**[[participatory-design|Participatory design]]** started in Scandinavia in the 1970s. Researchers worked with trade unions when computers were changing people’s jobs. The idea was that workers should have a say in the tools that would change their work.",
      "A well-known example is the **UTOPIA** project (Sweden and Denmark, from 1981 to the mid-1980s). It began with the Nordic unions for graphic workers. Researchers and newspaper graphic workers designed computer tools for page make-up and image processing together. Because the real computers didn’t exist yet, they built **mock-ups**: wooden mice, a cardboard laser printer, paper menus. The workers could try a future tool with their hands and say what it should do.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-gold" x="20" y="40" width="120" height="80" rx="4" stroke-width="2"/><rect class="d-panel" x="32" y="52" width="96" height="44" stroke-width="1.5"/><rect class="d-softf" x="40" y="60" width="50" height="6"/><rect class="d-softf" x="40" y="72" width="76" height="4"/><rect class="d-softf" x="40" y="80" width="70" height="4"/><text class="s" x="80" y="142" text-anchor="middle">cardboard screen,</text><text class="s" x="80" y="156" text-anchor="middle">paper page</text><ellipse class="d-gold" cx="190" cy="96" rx="18" ry="26" stroke-width="2"/><path class="d-ink" d="M190 70 V84" stroke-width="1.5"/><text class="s" x="190" y="142" text-anchor="middle">wooden</text><text class="s" x="190" y="156" text-anchor="middle">mouse</text><rect class="d-panel" x="240" y="44" width="84" height="76" rx="4" stroke-width="1.5"/><rect class="d-softf" x="250" y="54" width="64" height="8"/><rect class="d-softf" x="250" y="70" width="64" height="8"/><rect class="d-softf" x="250" y="86" width="64" height="8"/><rect class="d-softf" x="250" y="102" width="64" height="8"/><text class="s" x="282" y="142" text-anchor="middle">paper menus</text></svg>', alt:"Three simple mock-ups: a cardboard screen with a paper page in it, a wooden mouse, and a sheet of paper menus.", cap:"Low-tech mock-ups like those in the UTOPIA project let people try a future tool before it exists."},
      "The lesson for graphic designers is direct: the people who will use or read the work can help shape it early, with paper, cardboard and conversation."
    ]},
    {h:"Co-design today", body:[
      "**[[co-design|Co-design]]** is the wider, modern name for designers and non-designers creating together through the whole process. In a 2008 article, Elizabeth Sanders and Pieter Jan Stappers described this as a change of roles: people are no longer only “users” to be studied, but **co-designers**, experts in their own lives.",
      "Co-design often uses **making activities**, because many people can show what they mean more easily than they can say it:",
      {list:[
        "Collage: choose and arrange pictures and words that feel right.",
        "Rough sketches of “the poster I would stop for”.",
        "Ranking or sorting possible messages.",
        "Rewriting a headline in their own words."
      ]},
      "People who live with a situation have **[[lived-experience|lived experience]]**: knowledge you can’t get from reading. A neighbor who has never entered an art studio knows exactly what made them hesitate."
    ]},
    {h:"Nothing about us without us", body:[
      "The slogan **“Nothing about us without us”** became widely known through the disability rights movement in the 1990s. The scholar James Charlton used it as the title of his 1998 book, and wrote that he first heard it from South African disability activists.",
      "For designers, it means: when you design something about a group of people, such as a sign for a clinic, a service for older people or a poster for a community, people from that group should help decide, not only be asked at the end.",
      {key:"Accessibility rules tell you what must work. Co-design tells you what people actually need. Use both."}
    ]},
    {h:"How much say?", body:[
      "Projects give people different amounts of power. In a 1969 article, the American policy adviser Sherry Arnstein described citizen participation as a ladder with eight rungs, from manipulation at the bottom to citizen control at the top. Designers often use a simpler **[[participation-ladder|ladder of participation]]**:",
      {fig:'<svg viewBox="0 0 340 230"><path class="d-ink" d="M60 220 V10 M140 220 V10" stroke-width="2.5"/><path class="d-ink" d="M60 190 H140 M60 150 H140 M60 110 H140 M60 70 H140 M60 30 H140" stroke-width="2.5"/><text x="152" y="194">Inform</text><text class="s" x="214" y="194">“Here is the poster.”</text><text x="152" y="154">Consult</text><text class="s" x="214" y="154">“What do you think?”</text><text x="152" y="114">Involve</text><text class="s" x="214" y="114">“Help us test ideas.”</text><text x="152" y="74">Co-design</text><text class="s" x="152" y="90">“Let’s make it together.”</text><text x="152" y="34">Community-led</text><text class="s" x="258" y="48" text-anchor="middle">“You lead; we help.”</text><text class="s" x="30" y="200" text-anchor="middle">less</text><text class="s" x="30" y="214" text-anchor="middle">say</text><text class="s" x="30" y="22" text-anchor="middle">more</text><text class="s" x="30" y="36" text-anchor="middle">say</text></svg>', alt:"A ladder with five rungs, from bottom to top: Inform, here is the poster; Consult, what do you think; Involve, help us test ideas; Co-design, let’s make it together; Community-led, you lead, we help. Less say at the bottom, more say at the top.", cap:"A simple ladder of participation. Higher is not always better, but it should be honest."},
      "Higher is not always possible for a small poster. What matters is **honesty**: don’t call a quick survey “co-design”, and don’t ask for ideas you have no plan to use."
    ]},
    {h:"Place it on the ladder", body:[
      {h:"Your turn 1"},
      "In your notes, place each project on the ladder (inform, consult, involve, co-design or community-led), with one sentence of reason.",
      {ol:["A clinic puts up new signs and posts a photo of them online.","A library shows three poster designs at the desk and asks visitors to vote.","Older residents and a designer meet four times to make a guide to the bus routes together; they choose the words and test the maps.","A youth group writes, designs and prints its own zine; a designer teaches two workshops when they ask.","A café asks five customers to try reading a new menu while the designer watches."]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Inform: people are only told about the result.\n2. Consult: people give opinions on options someone else made.\n3. Co-design: residents help decide the words and test the maps across several meetings.\n4. Community-led: the youth group leads; the designer helps when asked.\n5. Involve: customers help test the design, but don’t shape it.", label:"Answers to Your turn 1"},
      "Number 2 is often called “co-design”, but voting on finished options is consulting. That is fine, as long as it is called what it is."
    ]},
    {h:"Plan a small session", body:[
      "A co-design session for a poster can be 45 minutes with four to six people. Plan these parts:",
      {list:[
        "**Who:** the people the design is for, especially those who are usually missed. Not only your friends. For Kiln Street: neighbors who have never visited.",
        "**Thanks:** people give their time. Offer something fair: food, a voucher, a fee, or a clear benefit. This is a **[[participant-incentive|participant incentive]]**. Agree on it before the session.",
        "**Consent:** explain what you will do with their ideas, words and any photos, and that they can stop at any time ([[informed-consent|informed consent]]). Don’t photograph faces without permission. Don’t collect personal details you don’t need.",
        "**Access:** a step-free place, a time that suits people with jobs or children, large-print materials, and the languages people speak. Ask what people need.",
        "**Activities:** short making tasks, such as a collage from moodboard cards, ranking five possible headlines, and sketching “the poster I would stop for”.",
        "**Facilitation:** ask open questions, don’t defend your ideas, and write down people’s exact words.",
        "**Share back:** after the session, show people what you made with their ideas, and credit them if they want ([[closing-the-loop|closing the loop]])."
      ]}
    ]},
    {h:"Risks to avoid", body:[
      {list:[
        "**[[tokenism|Tokenism]]:** inviting one person from a group so the project can say it “included” them, without giving them any real say.",
        "**Taking without giving:** using people’s ideas and words without thanks, credit or payment.",
        "**Over-promising:** saying “we’ll do what you choose” when the client will decide. Be clear about who decides what.",
        "**Asking the same people again and again:** a few community members can get tired of being everyone’s “voice”.",
        "**Leading the group:** “Don’t you think the yellow one is friendlier?” gets your idea back, not theirs. Use neutral questions (lesson 5)."
      ]}
    ]},
    {h:"Plan a session", body:[
      {h:"Your turn 2"},
      "Plan a 45-minute co-design session for the Kiln Street poster with five neighbors who have never visited an open studio. In your notes, write:",
      {ol:["Who you will invite and how (without collecting more personal data than you need).","How you will thank them.","What you will say about consent, in two or three sentences.","Three activities with times that add up to about 40 minutes.","How you will share the result back."]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Who: a note at the library and the school gate: “Never been to Kiln Street Studios? Help us make our poster. 45 minutes, Saturday 10 a.m., tea and cake, and a free clay workshop place.” Only a first name is needed to sign up.\nThanks: tea and cake, and a free place at a clay workshop during the open weekend.\nConsent: “We will use your words and ideas to make the poster. We won’t photograph faces or write down your names unless you want credit. You can stop at any time.”\nActivities: 10 min: each person picks five moodboard cards that feel “welcoming” and says why. 15 min: rank six possible headlines, then rewrite the best one in their own words. 15 min: sketch “the poster I would stop for” on A5 paper.\nShare back: send the final poster to everyone who came, with a thank-you, before it goes up.", label:"Example answer to Your turn 2"},
      "Notice the consent sentence: it says what happens to people’s words, and that they can stop. Also notice that the thanks is something people value, not an afterthought."
    ]},
    {h:"A co-designed round", body:[
      "Here are invented results from such a session. You will use them to revise your poster.",
      {ex:"Headline ranking: “Come in. It’s free.” came second. The favorite was a neighbor’s rewrite: “Come and see artists at work.”\nWords people used: “see how it’s made”, “can I touch?”, “just walk in”, “kids”.\nMoodboard cards chosen most: hands with clay, an open door, sunlight.\nSketches: four of five put the place, Kiln Street, near the top. Two said they didn’t know where it was.\nOne person (Mr. Arslan) asked whether the factory has stairs. It has a ramp at the side gate.", label:"Session results (invented)"},
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u14-l9-s3", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a co-designed round",
       prompt:"Open your newest Kiln Street poster and revise it using the co-design session results. Save it as “Co-design round” and compare it with the version you started from.",
       text:"**A co-designed round.**\n\nUse the session results in the lesson.\n\n1. Under **Start from a saved version…**, find the group **Your turn 3: three versions, one change each** and open the version you marked ★ best there (in the model, **v10 spacing**). Don’t open the ★ versions in the groups **Starting task: an open studios poster** or **Your turn 3: three directions**: they miss your later changes. Save it as **Before co-design**.\n2. Use the neighbors’ favorite headline, or a close version of it, in their words: “Come and see artists at work.”\n3. Make the place easier to find, near the top: “Kiln Street, the old pottery factory”.\n4. Add access information people asked for, such as “Step-free entrance by the side gate”.\n5. If you use images, choose ones that match the cards people chose: hands, an open door, sunlight. Use your own photos or patterns.\n6. Keep the dates, times and “Free, and everyone is welcome”.\n7. Save as **Co-design round**, and choose **Before co-design** in **Compare with…**.",
       rubric:["The headline uses the neighbors’ own words","The place appears near the top and is easy to find","Step-free access information is on the poster","Dates, times and “Free, and everyone is welcome” are still easy to find","All text shows ✓ for contrast in the lab","I saved two versions named Before co-design and Co-design round, and compared them"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Headline: “Come and see artists at work.” 54 pt, bold, clay brown, top left.\nUnder it: “Kiln Street Open Studios · the old pottery factory on Kiln Street” 20 pt.\nImage: my photo of hands shaping clay, in a frame on the right half, Fill the frame.\nMiddle: “18 artists open their doors · Free, and everyone is welcome · Families and children too”.\nBottom strip in yellow: “Sat and Sun, October 9 and 10 · 11 a.m. to 5 p.m.”, with “Step-free entrance by the side gate” and the website in a smaller line.\nCompare: the old headline spoke to cost; the new one speaks to curiosity, in a neighbor’s words.", label:"Model answer to Your turn 3"},
      "The best line on this poster was written by a neighbor, not by the designer. That is what co-design can do."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Calling a vote on finished options “co-design”","Name it honestly: consulting"],["Inviting only friends","Invite the people the design is for, especially those usually missed"],["No thanks, or thanks as an afterthought","Plan a fair incentive in advance"],["Collecting names and photos “just in case”","Collect only what you need, with consent"],["Never showing people the result","Share back and credit people who want it"]]}
    ]},
    {h:"Key words", body:[
      {terms:["participatory-design","co-design","lived-experience","participation-ladder","participant-incentive","informed-consent","tokenism"]}
    ]}
   ],
   try:[
    {id:"d1u14-l9-x1", after:0, type:"mcq", q:"What is the main difference between a usability test and co-design?", options:[
      {t:"In co-design, people help decide what is made; in a test, they try what the designer made", ok:true, why:"Co-design shares decisions; testing checks a result."},
      {t:"Co-design uses more people", why:"Group size isn’t the difference."},
      {t:"A test is always online; co-design is always in person", why:"Both can be in person or online."},
      {t:"There is no difference; they are two names for the same activity, used by different companies", why:"They give people very different roles."}
    ]},
    {id:"d1u14-l9-x2", after:1, type:"mcq", q:"In the UTOPIA project, why did graphic workers and researchers use cardboard and wooden mock-ups?", options:[
      {t:"The real computer tools didn’t exist yet, and mock-ups let workers try future tools", ok:true, why:"Low-tech mock-ups make a future tool something people can handle and discuss."},
      {t:"The unions wanted to keep computers out of newspapers", why:"They wanted a say in the new tools, not to block them."},
      {t:"Workers were not allowed to touch the real computers", why:"The real tools didn’t exist yet."},
      {t:"To make the final product out of cardboard and sell it to newspapers across Scandinavia", why:"The mock-ups were for designing, not selling."}
    ]},
    {id:"d1u14-l9-x3", after:4, type:"order", q:"Put the rungs of the simple participation ladder in order, from least say to most say.", items:[
      {t:"Inform", why:"People are only told."},
      {t:"Consult", why:"People give opinions."},
      {t:"Involve", why:"People help test ideas."},
      {t:"Co-design", why:"People create together with designers."},
      {t:"Community-led", why:"The community leads; designers help."}
    ]},
    {id:"d1u14-l9-x4", after:7, type:"mcq", q:"Which consent statement is best for a co-design session?", options:[
      {t:"“We’ll use your ideas for the poster. We won’t photograph faces or note names unless you want credit. You can stop at any time.”", ok:true, why:"It says what happens to their input, protects privacy and gives the right to stop."},
      {t:"“By coming in, you agree to everything.”", why:"Consent must be informed and voluntary."},
      {t:"“Please give us your full name, home address, age and phone number for our records before we start the session.”", why:"Don’t collect data you don’t need."},
      {t:"“We may use your photo in our advertising.”", why:"That needs a clear, separate yes."}
    ]},
    {id:"d1u14-l9-x5", after:8, type:"mcq", q:"A project invites one wheelchair user to one meeting, then says the design was “co-designed with disabled people”. What is this?", options:[
      {t:"Tokenism", ok:true, why:"One invited person without real say is used to claim inclusion."},
      {t:"Community-led design", why:"The community didn’t lead anything."},
      {t:"A usability test", why:"Nothing was tested."},
      {t:"Good practice, because at least one disabled person was asked", why:"Claiming co-design from one meeting misleads."}
    ]},
    {id:"d1u14-l9-x6", after:7, type:"match", q:"Match each session activity to what it helps you learn.", pairs:[
      ["Choosing moodboard cards that feel welcoming","The feeling people want","Pictures show feelings that are hard to say."],
      ["Ranking and rewriting headlines","The words people really use","You learn their language, not yours."],
      ["Sketching “the poster I would stop for”","What people expect to see first","You learn their hierarchy: what they look for first."]
    ]},
    {id:"d1u14-l9-x7", after:8, type:"mcq", q:"In a session, a facilitator asks, “Don’t you think the yellow one is friendlier?” What is wrong?", options:[
      {t:"It leads people toward the facilitator’s own idea", ok:true, why:"Use neutral questions to hear their ideas."},
      {t:"Nothing; it is a useful question", why:"“Don’t you think” pushes an opinion."},
      {t:"It asks about color, which a co-design session shouldn’t discuss", why:"Color can be discussed; the problem is the leading question."},
      {t:"Facilitators should never ask any questions during a session", why:"They should ask open, neutral ones."}
    ]},
    {id:"d1u14-l9-x8", after:3, type:"mcq", q:"Where did James Charlton say he first heard “Nothing about us without us”?", options:[
      {t:"From South African disability activists", ok:true, why:"He wrote this in his 1998 book of that title."},
      {t:"From a design textbook", why:"It came from the disability rights movement."},
      {t:"From a company’s advertising", why:"It is a rights slogan, not an ad."},
      {t:"From the UTOPIA project in Sweden and Denmark during the 1980s", why:"UTOPIA is part of participatory design history, not the slogan’s source."}
    ]},
    {id:"d1u14-l9-x9", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 130"><path class="d-ink" d="M40 124 V6 M100 124 V6" stroke-width="2"/><path class="d-ink" d="M40 104 H100 M40 80 H100 M40 56 H100 M40 32 H100 M40 10 H100" stroke-width="2"/><text class="s" x="110" y="108">Inform</text><text class="s" x="110" y="84">Consult</text><text class="s" x="110" y="60">Involve</text><text class="s" x="110" y="36">Co-design</text><text class="s" x="110" y="14">Community-led</text><rect class="d-gold" x="200" y="40" width="134" height="56" rx="8" stroke-width="1.5"/><text class="s" x="210" y="62">Visitors vote on</text><text class="s" x="210" y="80">three finished posters</text></svg>', alt:"A five-rung ladder: Inform, Consult, Involve, Co-design, Community-led. Beside it a note: Visitors vote on three finished posters.", q:"Where does the project in the note belong on the ladder?", options:[
      {t:"Consult", ok:true, why:"People give opinions on options someone else made."},
      {t:"Co-design", why:"Voting on finished options doesn’t share the making."},
      {t:"Inform", why:"People do give an opinion, so it is more than informing."},
      {t:"Community-led", why:"The visitors lead nothing."}
    ]},
    {id:"d1u14-l9-x10", after:7, type:"mcq", fig:'<svg viewBox="0 0 340 130"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="100" rx="6" stroke-width="1.5"/><text class="s" x="16" y="46">Help design our poster!</text><text class="s" x="16" y="66">Bring photo ID.</text><text class="s" x="16" y="86">Full name, address,</text><text class="s" x="16" y="104">phone and age needed.</text><text x="178" y="16" font-weight="bold">B</text><rect class="d-panel" x="178" y="24" width="154" height="100" rx="6" stroke-width="1.5"/><text class="s" x="186" y="46">Help design our poster!</text><text class="s" x="186" y="66">45 min, Sat 10 a.m.</text><text class="s" x="186" y="86">Tea, cake, step-free.</text><text class="s" x="186" y="104">First name only.</text></svg>', alt:"Two invitations. A: Help design our poster! Bring photo ID. Full name, address, phone and age needed. B: Help design our poster! 45 min, Sat 10 a.m. Tea, cake, step-free. First name only.", q:"Which invitation follows this lesson’s advice?", options:[
      {t:"A", why:"It asks for personal data the session doesn’t need."},
      {t:"B", ok:true, why:"It says how long, offers thanks and access, and asks for very little personal data."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Ask before you make", how:["Next time you make something for a group (a family event, a club, a class), ask two or three people from the group to help with one decision, such as the words.","Use their exact words where you can."]},
     {t:"Spot the ladder", how:["Find one local project that says it “involved the community”: a park, a sign, a service.","Where on the ladder was it, as far as you can tell?"]},
     {t:"Reflect", how:["What did people say that you would never have thought of?","Who is usually missing when decisions are made in your community?"]}
   ], proof:"Five projects placed on the ladder, a 45-minute session plan, and two saved versions named Before co-design and Co-design round."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. Its research steps, read with this lesson’s idea of working with people, not only studying them."}],
   sources:[
     {t:"Sanders and Stappers (2008): Co-creation and the new landscapes of design, CoDesign 4(1)", url:"https://repository.tudelft.nl/record/uuid:97de0e1c-c6d0-4f74-885b-fa46d0a4e204"},
     {t:"Bødker and others: Co-operative Design, perspectives on 20 years with the Scandinavian IT design model (UTOPIA)", url:"https://www.lri.fr/~mbl/ENS/DEA-IHM/papers/Utopia.pdf"},
     {t:"University of California Press: Nothing About Us Without Us (Charlton, 1998)", url:"https://ucpress.edu/books/nothing-about-us-without-us/paper"}
   ]
  },
  /* ===================== LESSON 11 · Practice: plan and run a critique ===================== */
  {id:"d1u14-l10", title:"Practice: plan and run a critique", minutes:75,
   hook:{q:"Nobody is free to critique your poster today. What is the best plan?", options:["Wait a night, check it against the brief with a clear format, and send one person three questions by message","Skip critique this time","Ask yourself “Do I like it?” and decide"], answer:0,
     reveal:"**Fresh eyes, a format, and one outside view.** Critique with other people is best, but you can still critique your own work well. In this lesson you plan and run a critique of your Kiln Street poster, with a group or on your own. In the next lesson you use it to make the final version."},
   goals:[
     "Plan a critique with roles, times and ground rules",
     "Make a one-page critique sheet in the Design Lab",
     "Run a critique with a group, or critique your own work alone with fresh eyes",
     "Turn critique into a feedback log"
   ],
   learn:[
    {h:"Everything from this unit", body:[
      {lead:"The last two lessons use every lesson in the unit. Here they are on one page."},
      {table:[["Lesson","What you use"],["1 Process models","Your problem statement; plan to loop back"],["2 Research","Your insights and research summary"],["3 Moodboards","Your chosen direction"],["4 Many ideas","Your ★ best idea"],["5 Giving critique","The Critical Response Process; neutral questions"],["6 Receiving feedback","Problems behind comments; the feedback log"],["7 Clients and briefs","The agreed brief and its words"],["8 Presenting","Goal first; reasons, not adjectives"],["9 Versions","Named versions; one change each; compare"],["10 Real users","The neighbors’ words"]]},
      {tip:"Plan this lesson as **two sittings**: Your turns 1 and 2 first, then the critique (Your turn 3) when the group meets, or the next day if you work alone. In lesson 12 you make the final poster."}
    ]},
    {h:"Plan the critique", body:[
      "Use a short version of Liz Lerman’s Critical Response Process (lesson 5). With a group of three to six people, it takes about 30 minutes:",
      {table:[["Step","Time","Who speaks"],["The designer shows the poster and reads the goal","2 min","Designer"],["1 Statements of meaning","5 min","Responders"],["2 Artist as questioner: your three questions","8 min","Designer asks, responders answer"],["3 Neutral questions","7 min","Responders ask, designer answers"],["4 Permissioned opinions","6 min","Responders, if the designer agrees"],["Thank everyone; say what happens next","2 min","Designer"]]}
    ]},
    {h:"Roles and rules", body:[
      "Each step has a **[[time-box|time-box]]**: a fixed number of minutes. The **[[critique-facilitator|facilitator]]** keeps time, keeps each step to its own kind of comment, and helps people turn opinions into neutral questions. The designer shouldn’t facilitate their own critique. A **note-taker** writes down every comment in people’s words.",
      "Agree on a few **[[ground-rules|ground rules]]** at the start, such as: one person speaks at a time; comments are about the poster, not the person; and the designer decides what to change."
    ]},
    {h:"Prepare", body:[
      {h:"Your turn 1"},
      "Prepare your critique in your notes:",
      {ol:["Write the poster’s **goal** in one sentence, to read out at the start.","Write **three questions** for step 2: things you really want to know. Make them specific. “Is it good?” is not useful; “What do you read second?” is.","Write three **ground rules**.","Decide: **group** (who, where, when, and who facilitates) or **on your own** (see the part “On your own” below)."]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Goal: bring neighbors who have never been to an open studio, especially families, to Kiln Street on October 9 and 10.\nMy questions:\n1. After the headline, what do you read second?\n2. From two meters away, can you read the dates?\n3. Does anything make it feel like it’s not for you?\nGround rules: one person at a time; talk about the poster, not about me; I decide what to change.\nPlan: group of four (two neighbors, a friend, my cousin), Saturday 11 a.m. at the library café. My friend Amara facilitates and keeps time; my cousin takes notes. I print the poster at A4 and tape it to the wall.", label:"Example answer to Your turn 1"},
      "Question 3 is the bravest one, and the most useful for this brief. Ask the questions you are a little afraid of."
    ]},
    {h:"A critique sheet", body:[
      "A one-page sheet keeps a critique on track. Tape it next to the poster, or share it on screen. If you work alone, it is your checklist.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u14-l10-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: a critique sheet",
       prompt:"Make a one-page critique sheet for your Kiln Street critique: the poster’s goal, the four steps with their minutes, your three questions and your ground rules. Save it as “Critique sheet”.",
       text:"**A critique sheet for Kiln Street.**\n\nUse your notes from Your turn 1. Make sure **Grid** is on.\n\n1. At the top, add the heading “Kiln Street poster: critique” with **＋ Heading**, and the poster’s goal in one sentence under it.\n2. Add the four steps, each on its own line with its minutes: “1 What stood out · 5 min”, “2 My three questions · 8 min”, “3 Your neutral questions · 7 min”, “4 Opinions, if I say yes · 6 min”.\n3. Under step 2, add your three questions.\n4. At the bottom, add your three ground rules on a light box (such as #FFF3B0).\n5. Use one typeface with clear sizes: about 28 pt for the heading, 16 pt bold for the steps and 12 pt for the rest. Check that all text shows ✓ for contrast.\n6. Tap **☆ Save** and name the version **Critique sheet**. Tap **Squint test**: can you still see the four steps?",
       rubric:["The sheet states the poster’s goal","It shows the four steps in order, each with its minutes","My three questions are specific, and none hides an opinion","The ground rules are easy to find","The four steps stay visible in the Squint test","All text shows ✓ for contrast, and I saved a version named Critique sheet"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Page: white, one typeface (Atkinson Hyperlegible).\nTop: “Kiln Street poster: critique”, 28 pt bold. Goal, 12 pt: “Bring neighbors who have never been to an open studio, especially families, on October 9 and 10.”\nSteps, 16 pt bold, with 24 pt between them:\n1 What stood out · 5 min\n2 My three questions · 8 min. Under it, in 12 pt: “After the headline, what do you read second?” “From two meters away, can you read the dates?” “Does anything make it feel like it’s not for you?”\n3 Your neutral questions · 7 min\n4 Opinions, if I say yes · 6 min\nBottom: a #FFF3B0 box with “One person at a time · Talk about the poster, not about me · I decide what to change”.", label:"Model answer to Your turn 2"},
      "The four steps add up to 26 minutes. With a welcome and thanks, the session fits in 30."
    ]},
    {h:"Running it with a group", body:[
      "A short script helps the facilitator:",
      {ex:"Facilitator: “Thank you for coming. We have 30 minutes. [Name] will show a poster and read its goal. We go in four steps. First, what stood out for you. Then [name] asks three questions. Then you ask neutral questions, with no opinion inside. Last, opinions, but only if [name] says yes. [Name] decides what to change. Let’s start.”", label:"A facilitator’s opening"},
      {list:[
        "If someone gives an opinion too early, the facilitator says kindly: “Hold that one for step 4. Can you make it a question for now?”",
        "If the designer starts to defend the poster, the facilitator says: “Let’s just note that, and keep listening.”",
        "**Online:** share the poster on screen at its real size, or send it before the call. Use the chat for silent statements of meaning in step 1, so everyone writes at the same time."
      ]},
      {tip:"End on time. A critique that runs over makes people less willing to come back."}
    ]},
    {h:"On your own", body:[
      "If you work alone, you can still run a strong **[[self-critique|self-critique]]**. The main problem is that you know the poster too well. These methods give you **[[fresh-eyes-check|fresh eyes]]**:",
      {list:[
        "**Wait.** Leave the poster for a night, or at least a few hours. Then look at it as if a stranger made it.",
        "**See it as people will.** Print it, or show it on your phone at its real size. Stand two meters away from a wall, or hold the phone at arm’s length.",
        "**Squint test** in the lab, and look at it in gray: take a black-and-white photo of it. Does the hierarchy still work?",
        "**Flip it.** Many phone photo editors can mirror a picture. A mirrored design looks new, and mistakes in balance jump out.",
        "**Do the four steps yourself, in writing.** Write statements of meaning as a stranger would. Answer your three questions honestly. Write neutral questions to yourself. Then give yourself one opinion with a reason linked to the brief.",
        "**Get one outside view.** Send the poster to one person by message with your three questions, or do a five-second test (Unit 1) with anyone nearby. One answer is better than none."
      ]}
    ]},
    {h:"Run it and log it", body:[
      {h:"Your turn 3"},
      "On the day the group meets, or the day after Your turns 1 and 2 if you work alone, run your critique: with a group, using the steps and times above, or on your own, using at least four of the self-critique methods and one outside view.",
      "Then make a **feedback log** (lesson 6) in your notes: **who**, **said**, **problem**, **decision** (act, test, park or decline) and **reason**. Choose no more than **three** “act” changes for the final version.",
      "An example log is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Neighbor 1 | “I read the headline, then the photo, then I looked for the date.” | dates are found third, not second | Act: move the date strip up, or make it stronger.\nNeighbor 2 | “I’d go. Is there parking?” | practical question not answered | Park: put parking on the website, not on the poster.\nFriend | “The website is tiny.” | people need the map | Act: make the website line larger and add “for the map”.\nCousin | (opinion, with permission) “The photo feels a bit dark.” | the photo may look closed, not welcoming | Test: try a lighter crop; ask a neighbor.\nMe, next morning, from two meters | the step-free line is very small | access info could be missed | Act: give it its own line and a slightly larger size.", label:"Example answer to Your turn 3"},
      "Three “act” changes is enough for one round. In lesson 12 you make them in the lab, one at a time. The “test” item can wait for a later round."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["The designer facilitates their own critique","Ask someone else to facilitate and keep time"],["No time limits","Time-box each step and end on time"],["Questions such as “Is it good?”","Ask specific questions you really want answered"],["Defending the poster during the critique","Listen, note it, and decide later"],["Skipping critique when alone","Fresh eyes, a format, and one outside view"]]}
    ]},
    {h:"Key words", body:[
      {terms:["critique-facilitator","time-box","ground-rules","self-critique","fresh-eyes-check","critical-response-process"]}
    ]}
   ],
   try:[
    {id:"d1u14-l10-x1", after:1, type:"order", q:"Put the parts of a short critique session in order.", items:[
      {t:"The designer shows the poster and reads its goal", why:"Everyone needs the goal first."},
      {t:"Statements of meaning", why:"People say what stood out, without judging."},
      {t:"The designer’s own questions", why:"The designer steers toward what they need."},
      {t:"Neutral questions", why:"Responders ask, without opinions."},
      {t:"Permissioned opinions", why:"Opinions come last, and only when the designer says yes."},
      {t:"Thanks, and what happens next", why:"Close the session, and later close the loop."}
    ]},
    {id:"d1u14-l10-x2", after:2, type:"mcq", q:"Why shouldn’t the designer facilitate their own critique?", options:[
      {t:"It is hard to steer fairly while hearing comments on your own work", ok:true, why:"A separate facilitator lets the designer listen."},
      {t:"Designers aren’t allowed to speak in a critique", why:"The designer speaks, especially in step 2."},
      {t:"Facilitating takes special training and a certificate", why:"Anyone can facilitate with a simple script."},
      {t:"The facilitator decides what to change in the design afterward", why:"The designer decides."}
    ]},
    {id:"d1u14-l10-x3", after:7, type:"mcq", q:"In step 1, a responder says, “The date should be bigger.” What should the facilitator do?", options:[
      {t:"Kindly ask them to keep it for step 4, or turn it into a question for now", ok:true, why:"Each step has its own kind of comment."},
      {t:"Ask the designer to change it immediately", why:"Changes come after the critique."},
      {t:"End the session early", why:"A small redirect is enough."},
      {t:"Ignore it and let everyone add their opinions freely, in any order they like", why:"Then the format stops working."}
    ]},
    {id:"d1u14-l10-x4", after:8, type:"sort", q:"Which methods help with a self-critique, and which don’t?", buckets:["Helps","Doesn’t help much"], items:[
      {t:"Waiting a night before looking again", b:0, why:"Fresh eyes see more."},
      {t:"Looking at it at real size from two meters", b:0, why:"You see it the way people will see it."},
      {t:"Asking yourself “Do I like it?”", b:1, why:"It asks about taste, not the brief."},
      {t:"Looking at a mirrored or gray version", b:0, why:"New views show balance and hierarchy problems."},
      {t:"Zooming in to 400% to perfect one letter first", b:1, why:"It puts details before the big picture."},
      {t:"Sending one person three specific questions", b:0, why:"It gives you one outside view."}
    ]},
    {id:"d1u14-l10-x5", after:9, type:"mcq", q:"Your feedback log has nine comments. How many should you act on in this round?", options:[
      {t:"A few, up to about three, chosen against the brief", ok:true, why:"Then you can see what each change did."},
      {t:"All nine at once", why:"Too many changes hide each other’s effects."},
      {t:"None; critique is only for learning", why:"Critique should lead to a better version."},
      {t:"Only the ones from the most senior person in the room", why:"Choose by the brief and patterns, not rank."}
    ]},
    {id:"d1u14-l10-x7", after:4, type:"mcq", q:"Which of these is the most useful question for step 2, “artist as questioner”?", options:[
      {t:"“From two meters away, can you read the dates?”", ok:true, why:"It is specific, linked to the goal, and easy to answer."},
      {t:"“Is it good?”", why:"It is too vague to answer usefully."},
      {t:"“Do you like my poster?”", why:"It invites taste, not information."},
      {t:"“Don’t you agree that the yellow strip works really well here?”", why:"It hides an opinion and asks for agreement."}
    ]},
    {id:"d1u14-l10-x8", after:8, type:"mcq", fig:'<svg viewBox="0 0 340 160"><text x="8" y="16" font-weight="bold">Color</text><rect class="d-panel" x="30" y="24" width="100" height="130" stroke-width="1.5"/><rect class="d-rose" x="40" y="34" width="80" height="16" stroke-width="0"/><rect class="d-sage" x="40" y="58" width="80" height="50" stroke-width="0"/><rect class="d-softf" x="40" y="118" width="60" height="6"/><text x="190" y="16" font-weight="bold">Gray</text><rect class="d-panel" x="210" y="24" width="100" height="130" stroke-width="1.5"/><rect class="d-softf" x="220" y="34" width="80" height="16" opacity="0.5"/><rect class="d-softf" x="220" y="58" width="80" height="50" opacity="0.5"/><rect class="d-softf" x="220" y="118" width="60" height="6"/></svg>', alt:"A poster in color with a rose title bar and a green picture, and the same poster in gray, where the title bar and the picture become the same light gray and blend together.", q:"A self-critique shows the poster in gray, as here. What problem does it reveal?", options:[
      {t:"The title and the picture have the same lightness, so the title doesn’t stand out", ok:true, why:"Hue alone made the title different. Value contrast is missing."},
      {t:"The poster has too many colors", why:"The gray check is about lightness, not the number of colors."},
      {t:"Gray posters are always weaker, so the check is not useful", why:"The check shows whether hierarchy survives without hue."},
      {t:"Nothing; the gray version is not what people will see", why:"Many people see color differently, and the check shows hierarchy."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Run a critique for someone else", how:["Offer to facilitate a short critique for a friend, classmate or colleague: a poster, a slide, a piece of writing.","Use the four steps and time-boxes. Don’t give your own opinions while facilitating."]},
     {t:"A self-critique habit", how:["Before you send or print anything this week, wait an hour, look at it at real size, and answer three questions about it in writing.","Note one thing you changed because of this."]},
     {t:"Reflect", how:["Which part of the critique was hardest for you: listening, asking or choosing?","Who could be your regular critique partner?"]}
   ], proof:"Your critique plan, a critique sheet saved in the lab as Critique sheet, and a feedback log."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. Its part on critique and review in the design process."}],
   sources:[
     {t:"Liz Lerman: Critical Response Process", url:"https://lizlerman.com/critical-response-process"},
     {t:"Nielsen Norman Group: Design Critiques (Gibbons, 2016)", url:"https://www.nngroup.com/articles/design-critiques/"}
   ]
  },
  /* ===================== LESSON 12 · Practice: the final poster ===================== */
  {id:"d1u14-l12", title:"Practice: the final poster", minutes:60,
   hook:{q:"Your feedback log has nine comments, and you have one evening. Which plan gives the strongest final poster?", options:["Up to three “act” changes, one at a time, saving a version after each","All nine changes at once, then one save","Start again from a blank page"], answer:0,
     reveal:"**A few changes, one at a time.** Then you can see what each change did, and go back if one made the poster worse. In this lesson you plan the final round, make the final poster, check it before print and compare it with the poster you made at the start of the unit."},
   goals:[
     "Turn a feedback log into a short plan of changes",
     "Make the final poster in the Design Lab, one change at a time",
     "Check a design before it goes to print: words, dates, contrast and size",
     "Compare the final poster with your starting poster and explain what the process changed"
   ],
   learn:[
    {h:"From log to plan", body:[
      {lead:"Your feedback log from lesson 11 says what to change. A plan says in which order, and how you will know that it worked."},
      "Choose no more than three “act” changes. Put them in this order:",
      {ol:["**Mistakes first:** a wrong date, a missing word, text that fails contrast.","**Then hierarchy:** what people see first, second and third.","**Then details:** spacing, a symbol, the size of a small line."]},
      "Mistakes come first because they matter most and are quick to fix. Hierarchy comes before details, because a change in hierarchy often moves the details anyway.",
      "Make one change per saved version, and give each version a name that says what changed, such as **Act 1 dates**. If a change makes the poster worse, you can open the version before it and try again. The “test” items in your log can wait for a later round."
    ]},
    {h:"Plan the final round", body:[
      {h:"Your turn 1"},
      "Use your feedback log from lesson 11. In your notes, write a plan for the final round:",
      {ol:["Your “act” changes, at most three, in the order above.","For each change, a version name, such as **Act 1 dates**.","For each change, how you will check that it worked, such as “in a five-second test, a neighbor names the dates second”."]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Act 1 dates: make the date strip taller and its text larger (20 pt bold). Check: in a five-second test, people name the dates second.\nAct 2 map: change the website line to “Map and artists: kilnstreet.example”, 14 pt. Check: someone who has never been there knows where to find the map.\nAct 3 access: give “Step-free entrance by the side gate” its own line, 12 pt. Check: from two meters away, I can find it in a few seconds.\nLater: test a lighter crop of the photo (a neighbor said it felt dark).", label:"Example answer to Your turn 1"},
      "Each check is something you can see or ask, not “it looks better”."
    ]},
    {h:"Final checks before print", body:[
      "Before a poster goes to print, or to a client, check it like an editor. These checks are quick, and they catch the mistakes people remember.",
      {list:[
        "**Words and numbers.** **[[proofreading|Proofread]]** every line slowly, out loud. Check each date against a calendar: is October 9 really a Saturday that year? Check the website address letter by letter.",
        "**Contrast.** Every text block shows ✓ in the lab, and so does every symbol (symbols need 3 : 1).",
        "**Fit.** No words are shaded red, nothing crosses the page edge, and nothing overlaps by accident.",
        "**Real size.** Print it at A4, or show it at real size on a screen, and look from two meters away.",
        "**A fresh viewer.** Do a **[[five-second-test|five-second test]]** with one person: what do they remember?"
      ]},
      {warn:"Don’t add new ideas at this stage. A new idea needs its own round of feedback, or it brings new mistakes."}
    ]},
    {h:"The final poster", body:[
      "Now return to the task from the very start of this unit. Use your plan from Your turn 1. The lab will show your starting poster beside this one.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u14-l1-s0-after", start:"poster-blank", textLabel:"Your brief", t:"Final task: an open studios poster",
       prompt:"Make the final Kiln Street poster, using your newest version and your feedback log. Save it as Final, and compare it with your starting poster from lesson 1.",
       text:"**Final task: an open studios poster.**\n\nThis is the same task as in lesson 1. Ama Owusu coordinates Kiln Street Studios, a group of 18 artists in an old pottery factory. She says: “Every year the same art lovers come. We want our neighbors to come too: families, and people who have never been inside an artist’s studio.”\n\nThe poster is A4, printed in color, for cafés, the library and store windows.\n\n**Words to use** (you may use the neighbors’ headline from lesson 10 as well):\nKiln Street Open Studios\n18 artists open their doors\nSaturday and Sunday, October 9 and 10\n11 a.m. to 5 p.m.\nFree, and everyone is welcome\nFollow the yellow flags\nMap and artists: kilnstreet.example\n\n**Your task:**\n1. Under **Start from a saved version…**, find the group **Your turn 3: a co-designed round** and open **Co-design round**. (Not a ★ version from an earlier task: those miss the later changes.) If you have none on this device, add the words above quickly.\n2. Make the “act” changes from your plan, one at a time. After each one, tap **☆ Save** and use the name from your plan, such as **Act 1 dates**.\n3. Do the final checks: read every line aloud, check the dates, and make sure all text and every symbol show ✓ for contrast (symbols need 3 : 1).\n4. Tap **☆ Save**, name the version **Final**, then tap **☆ Mark best** on it.\n5. Look at **Before and after**, and drag the line between your starting poster and this one.",
       rubric:["The event name, or the neighbors’ headline with the name close by, is the first thing people see","The days, dates and times are easy to find","“Free, and everyone is welcome” is easy to see","The poster feels open and friendly, not only for art experts","All text and symbols show ✓ for contrast in the lab","I saved my final poster as Final and marked it ★ best"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 262"><rect class="d-panel" x="80" y="4" width="180" height="254" stroke-width="2"/><text x="94" y="32" font-weight="bold">Come and see</text><text x="94" y="52" font-weight="bold">artists at work.</text><text class="s" x="94" y="72">Kiln Street Open Studios</text><text class="s" x="94" y="86">the old pottery factory</text><rect class="d-gold" x="94" y="96" width="152" height="74" stroke-width="1.5"/><path class="d-soft" d="M120 160 Q150 110 180 140 Q200 120 230 160" stroke-width="2"/><text class="s" x="94" y="188">18 artists open their doors</text><text class="s" x="94" y="202" font-weight="bold">Free · everyone welcome</text><rect class="d-gold" x="80" y="212" width="180" height="46" stroke-width="0"/><path class="d-ink" d="M96 220 V250 M96 220 L112 226 L96 232" stroke-width="2"/><text x="120" y="230" font-weight="bold">Oct 9–10 · 11–5</text><text class="s" x="120" y="246">kilnstreet.example · map</text></svg>', alt:"A model final poster: the headline Come and see artists at work in bold at the top left, then Kiln Street Open Studios and the old pottery factory, a warm picture of hands and clay, then 18 artists open their doors and Free, everyone welcome in bold, and a yellow strip at the bottom with a flag symbol, the dates Oct 9 to 10, 11 to 5, and the website with map.", cap:"A model final poster. Yours can look very different and still be strong."}
    ]},
    {h:"Check Your turn 2: the details", body:[
      {ex:"Headline: “Come and see artists at work.” 54 pt, bold, #5A2E1A, top left. Under it, “Kiln Street Open Studios” 22 pt and “the old pottery factory” 14 pt.\nPhoto: hands shaping clay, lighter crop than before (the “test” item: a neighbor said the lighter one looked more open).\nMiddle: “18 artists open their doors” 16 pt; “Free, and everyone is welcome · Families and children too” 16 pt bold, with the people symbol.\nBottom strip, #E8B931 with #2B2B2B text (7.70 : 1 in the lab): flag symbol, “Saturday and Sunday, October 9 and 10 · 11 a.m. to 5 p.m.” 20 pt bold; “Map and artists: kilnstreet.example” 14 pt; “Step-free entrance by the side gate” 12 pt.\nChanges from the log: the date strip is taller and its text larger; the website line says “map”; the step-free line has its own line.", label:"Model answer to Your turn 2"},
      "Check your poster against the rubric, not against the model."
    ]},
    {h:"Looking back", body:[
      {h:"Your turn 3"},
      "Drag the line in **Before and after** slowly from one side to the other. Then write five sentences in your notes:",
      {ol:["What did people see first on your starting poster, and what do they see first now?","Which lesson changed the poster most, and how?","Which comment from another person (or from your fresh-eyes check) was most useful?","What would you test next, with whom?","What will you do differently on your next project, from the first day?"]},
      "An example is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Start: people saw a big leaf pattern first, and “Free” was tiny at the bottom. Now they see an invitation in a neighbor’s own words.\nLesson 10 changed it most: the neighbors’ headline was better than any of mine.\nMost useful comment: “Do I have to buy something?” It turned a poster about art into a poster about welcome.\nNext test: show the final poster on the real café wall to three people for five seconds each.\nNext time: I will talk to five people from the audience before I make anything.", label:"Example answer to Your turn 3"},
      "You can now follow a process, run a critique, use feedback, work with a client, present your reasons, keep your versions and design with the people you design for. Unit 15 asks you to build a portfolio, and this poster, with its versions and its story, is a strong first project for it."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Acting on every comment","Choose up to three “act” changes"],["Several changes in one version","One change per saved version, with a name that says what changed"],["Adding a new idea at the end","Save it for the next round of feedback"],["Skipping the proofread","Read every line aloud, and check dates against a calendar"],["Comparing with the model, not the brief","Check against the brief and rubric"]]}
    ]},
    {h:"Key words", body:[
      {terms:["feedback-log","iteration","proofreading","five-second-test"]}
    ]}
   ],
   try:[
    {id:"d1u14-l12-x1", after:0, type:"order", q:"Put the final round in a sensible order.", items:[
      {t:"Choose up to three “act” changes from the log", why:"You choose a few changes, using the brief."},
      {t:"Fix the mistakes, such as a wrong date, and save a version", why:"Mistakes matter most."},
      {t:"Fix the hierarchy, and save a version", why:"Hierarchy decides what people see first, second and third."},
      {t:"Adjust the details, and save a version", why:"Details come last, because hierarchy changes move them."},
      {t:"Do the final checks before print", why:"You check the words, contrast, fit and real size, and try a fresh viewer."}
    ]},
    {id:"d1u14-l12-x2", after:0, type:"mcq", q:"Your log has three “act” changes: a wrong date, a symbol that is a little too big, and a headline people see third instead of first. Which comes first?", options:[
      {t:"The wrong date", ok:true, why:"Mistakes come first: a wrong date can send people on the wrong day."},
      {t:"The headline", why:"Hierarchy comes second, after mistakes."},
      {t:"The symbol", why:"A detail comes last."},
      {t:"All three together, in one version, to save time", why:"Then you can’t see what each change did."}
    ]},
    {id:"d1u14-l12-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><text x="8" y="16" font-weight="bold">A</text><rect class="d-panel" x="8" y="24" width="150" height="120" rx="6" stroke-width="1.5"/><text class="s" x="18" y="50">Final</text><text class="s" x="18" y="74">Final 2</text><text class="s" x="18" y="98">Final new</text><text class="s" x="18" y="122">USE THIS one</text><text x="178" y="16" font-weight="bold">B</text><rect class="d-panel" x="178" y="24" width="154" height="120" rx="6" stroke-width="1.5"/><text class="s" x="188" y="50">Act 1 dates</text><text class="s" x="188" y="74">Act 2 map</text><text class="s" x="188" y="98">Act 3 access</text><text class="s" x="188" y="122">Final</text></svg>', alt:"Two lists of saved versions. A: Final, Final 2, Final new, USE THIS one. B: Act 1 dates, Act 2 map, Act 3 access, Final.", q:"Which list of saved versions will help you more if a change goes wrong?", options:[
      {t:"A", why:"The names don’t say what changed, so you must open each one to find out."},
      {t:"B", ok:true, why:"Each name says what changed, so you know which version to open again."}
    ]},
    {id:"d1u14-l12-x4", after:3, type:"sort", q:"Which of these belong in the final check before print?", buckets:["Do it now","Not at this stage"], items:[
      {t:"Read every line aloud", b:0, why:"It catches missing and wrong words."},
      {t:"Check each date against a calendar", b:0, why:"A wrong date is the costliest mistake."},
      {t:"Try a new typeface for the headline", b:1, why:"A new idea needs its own round of feedback."},
      {t:"Look at it printed at A4 from two meters", b:0, why:"You see it the way people will see it."},
      {t:"Add a new idea a friend mentioned yesterday", b:1, why:"Save it for the next round."},
      {t:"Check that every symbol shows ✓ for contrast", b:0, why:"Symbols need 3 : 1."}
    ]},
    {id:"d1u14-l12-x5", after:3, type:"mcq", q:"The poster says “Saturday, October 10”, but the event starts on Saturday, October 9. Which check would catch this?", options:[
      {t:"Checking each date against a calendar", ok:true, why:"The day and the date must match the real event."},
      {t:"The Squint test", why:"It checks hierarchy, not facts."},
      {t:"The contrast check", why:"It checks colors, not dates."},
      {t:"Asking a friend whether they like the colors of the poster", why:"Taste won’t find a wrong date."}
    ]},
    {id:"d1u14-l10-x6", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 170"><text x="8" y="16" font-weight="bold">B</text><rect class="d-panel" x="20" y="24" width="110" height="140" stroke-width="1.5"/><rect class="d-gold" x="28" y="32" width="94" height="80" stroke-width="1"/><rect class="d-softf" x="28" y="120" width="70" height="6"/><rect class="d-softf" x="28" y="132" width="60" height="5"/><rect class="d-softf" x="28" y="142" width="80" height="4"/><rect class="d-softf" x="28" y="150" width="50" height="4"/><text x="178" y="16" font-weight="bold">A</text><rect class="d-panel" x="196" y="24" width="110" height="140" stroke-width="1.5"/><rect class="d-inkf" x="204" y="32" width="90" height="12"/><rect class="d-inkf" x="204" y="48" width="70" height="12"/><rect class="d-gold" x="204" y="68" width="94" height="44" stroke-width="1"/><rect class="d-softf" x="204" y="118" width="80" height="5"/><rect class="d-gold" x="196" y="134" width="110" height="30" stroke-width="0"/><rect class="d-inkf" x="204" y="142" width="70" height="7"/></svg>', alt:"Two posters. B has a big yellow picture at the top and four thin gray text lines below, all similar. A has a bold two-line headline at the top, a smaller picture, a text line, and a yellow strip at the bottom with dark bold text.", q:"Which poster better meets the rubric “the event name is the first thing people see, and the dates are easy to find”?", options:[
      {t:"A", ok:true, why:"A bold headline leads, and the dates are in a strong strip."},
      {t:"B", why:"The picture leads and the text lines look alike, so the dates are hard to find."}
    ]},
    {id:"d1u14-l12-x6", after:8, type:"mcq", q:"Which reflection sentence will help you most on your next project?", options:[
      {t:"“Next time I will talk to five people from the audience before I sketch anything.”", ok:true, why:"It names a change you can actually make."},
      {t:"“The poster is much better now.”", why:"True, perhaps, but it doesn’t say what to do differently."},
      {t:"“I like the yellow.”", why:"It is taste, not a lesson for next time."},
      {t:"“The process took a long time, so next time I will skip the critique and the co-design session.”", why:"Those steps changed the poster most."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A final check on something real", how:["Before you send or print anything this week, read every line aloud and check each date against a calendar.","Note one mistake you caught, or one you almost missed."]},
     {t:"Tell the story of a design", how:["Choose one thing you made in this unit or before it.","Write five sentences: the problem, what you tried, what feedback changed, the final version, and what you would test next."]},
     {t:"Reflect", how:["Which part of this unit will you use most outside design?","What will you do differently on your next project, from the first day?"]}
   ], proof:"A plan for the final round, a final Kiln Street poster saved as Final and marked ★ best, and five sentences comparing it with your starting poster."},
   read:[{book:"gdppf", where:"Chapter 2 “Design Process”", note:"Optional. Read again after this unit: the whole process, from brief to review."}]
  }
  ],
  cpBank:[
   {id:"d1u14-cp01", lesson:"d1u14-l1", level:2, q:"A city asks for “a new app for parking”. In the Double Diamond, what should happen before anyone designs an app?", options:[
     {t:"Discover and Define: learn why parking is a problem and write a problem statement", ok:true, why:"The first diamond finds the right problem before the second finds a solution."},
     {t:"Deliver: build the app quickly so people can try it", why:"That skips the problem space."},
     {t:"Develop: sketch twenty app screens", why:"An app is already a solution; the problem isn’t defined yet."},
     {t:"Nothing: the request is the problem, so the designer can start with the app screens right away", why:"The request names a solution, not a problem."}
   ]},
   {id:"d1u14-cp02", lesson:"d1u14-l11", level:2, q:"Which is the most useful moodboard set to show a client early on?", options:[
     {t:"Two or three clearly different boards, each linked to the brief", ok:true, why:"Each board has three feeling words linked to the brief, so the client can choose a direction."},
     {t:"One board with every image the designer likes", why:"It gives no clear direction."},
     {t:"The finished poster", why:"That is too much work before the direction is agreed."},
     {t:"Three boards that look almost the same", why:"The client can’t really choose."}
   ]},
   {id:"d1u14-cp03", lesson:"d1u14-l3", level:2, q:"Which set of three poster ideas shows divergent thinking?", options:[
     {t:"A type-only idea, a big-symbol idea and a tall-photo idea", ok:true, why:"Each idea changes what leads."},
     {t:"One title bar moved a little lower each time", why:"Small moves of one idea are versions, not new ideas."},
     {t:"The same layout in three shades of blue", why:"Color shades of one idea are versions."},
     {t:"The same poster at three sizes, A5, A4 and A3, for different bulletin boards in the area", why:"Sizes of one design are not new ideas."}
   ]},
   {id:"d1u14-cp04", lesson:"d1u14-l4", level:2, q:"Which comment follows the order objective, elements, effective, why?", options:[
     {t:"“The goal is to read from the road. The name is small and pale, so drivers can’t read it. Could it be darker?”", ok:true, why:"It names the goal, the element, whether it works, and why."},
     {t:"“I don’t like it.”", why:"It is taste, with no link to the goal."},
     {t:"“Make the name darker.”", why:"It is an order without the goal or the reason."},
     {t:"“It’s nice, but it could be better somehow, maybe with more of something.”", why:"It is not specific."}
   ]},
   {id:"d1u14-cp05", lesson:"d1u14-l5", level:2, q:"A client says, “Make the photo bigger.” You ask why, and they say, “People don’t see that we sell bikes.” What is the problem to solve?", options:[
     {t:"People can’t tell what the store sells", ok:true, why:"A bigger photo is one solution; a clearer headline might be another."},
     {t:"The photo is too small", why:"That was the prescription, not the problem."},
     {t:"The client doesn’t like the layout", why:"They named a specific problem."},
     {t:"The photo should be replaced by a different, more expensive one from a stock site", why:"Nothing suggests the photo is wrong."}
   ]},
   {id:"d1u14-cp06", lesson:"d1u14-l6", level:2, q:"What is the most useful thing to do right after a first conversation with a client?", options:[
     {t:"Write down what you agreed, and ask them to confirm it", ok:true, why:"A written summary of the brief, scope, schedule and revision rounds prevents most later arguments."},
     {t:"Start designing immediately", why:"Without a confirmed brief, you may design the wrong thing."},
     {t:"Send an invoice for the full fee", why:"First agree what you will do."},
     {t:"Wait until they call you again to ask whether you have started on the work", why:"Clarity early is your job."}
   ]},
   {id:"d1u14-cp07", lesson:"d1u14-l7", level:2, q:"Which sentence is a design rationale?", options:[
     {t:"“The date is bold because people must find it in two seconds.”", ok:true, why:"It has a choice, a “because” and the audience’s need."},
     {t:"“It looks clean and modern.”", why:"These are adjectives, not reasons."},
     {t:"“I just felt it.”", why:"It gives no reason linked to the goal."},
     {t:"“This is the style that most designers are using on social media at the moment.”", why:"A trend is not a reason linked to this goal."}
   ]},
   {id:"d1u14-cp08", lesson:"d1u14-l8", level:2, q:"A folder sorted by name shows sign_v1.png, sign_v10.png, sign_v2.png. What fixes the order?", options:[
     {t:"Leading zeros: sign_v01, sign_v02 … sign_v10", ok:true, why:"With the zero, v10 sorts after v02."},
     {t:"Adding “final” to the newest file", why:"“Final” doesn’t fix the sort order."},
     {t:"Writing the version as a word: sign_version_two", why:"Words sort alphabetically, not by number."},
     {t:"Renaming the newest one “sign_NEW” so that it is easy to find at the top of the list", why:"Then nobody can tell the order of the others."}
   ]},
   {id:"d1u14-cp09", lesson:"d1u14-l9", level:2, q:"Which project is co-design, not consulting?", options:[
     {t:"Patients and a designer meet three times and write and test the clinic signs together", ok:true, why:"People share the making and the decisions."},
     {t:"Patients vote on three finished sign designs", why:"Voting on finished options is consulting."},
     {t:"The clinic posts the new signs online", why:"That is informing."},
     {t:"A survey asks patients whether they like the color green, and the results go to the board", why:"A survey is consulting."}
   ]},
   {id:"d1u14-cp10", lesson:"d1u14-l10", level:2, q:"You work alone and want to critique your poster. Which plan is strongest?", options:[
     {t:"Wait a night, view it at real size, use the four steps in writing, and ask one person three questions", ok:true, why:"It gives fresh eyes, a format and one outside view."},
     {t:"Look at it again right away and decide whether you like it", why:"You know it too well, and taste isn’t the test."},
     {t:"Zoom in to perfect the details", why:"Details come after the big picture."},
     {t:"Post it online and count the likes", why:"Likes don’t tell you whether it meets the brief."}
   ]},
   {id:"d1u14-cp11", lesson:"d1u14-l2", level:2, q:"You have one afternoon of research for a café poster. Which plan is strongest?", options:[
     {t:"Watch the café for 20 minutes, ask five customers an open question, and audit five similar posters", ok:true, why:"It covers the place, the people and similar designs in one afternoon."},
     {t:"Read about color psychology all afternoon", why:"General reading doesn’t tell you about this café."},
     {t:"Ask the owner what customers think, and skip the customers", why:"Second-hand opinions can be wrong."},
     {t:"Find the most famous poster online and follow its layout closely", why:"That is copying, not research."}
   ]},
   {id:"d1u14-cp12", lesson:"d1u14-l12", level:2, q:"You are about to print the final poster. Which check is most likely to catch a costly mistake?", options:[
     {t:"Read every line aloud and check each date and address", ok:true, why:"Wrong facts cost the most."},
     {t:"Change the headline font one more time", why:"That is a new idea, not a check."},
     {t:"Make the flag bigger", why:"That is a detail, not a check."},
     {t:"Add a last comment from a friend, without saving a version first", why:"New changes now bring new risks."}
   ]}
  ],
  codex:[
   {id:"double-diamond-design-thinking", title:"The Double Diamond and design thinking", aka:["Double Diamond","Framework for Innovation","design thinking","d.school modes","wicked problems","problem statement"], tags:["design process","critique"],
    summary:"Two famous maps of the design process, what each gets right, and fair criticism of design thinking.",
    levels:{
     starter:[
      "Designers use simple maps of their process. The best known is the **Double Diamond** from the UK’s Design Council: Discover, Define, Develop, Deliver. The first diamond finds the right problem; the second finds the right solution. Each diamond opens out to many possibilities, then narrows to a choice.",
      "**Design thinking** is a name for using designers’ ways of working, such as observing people, sketching and testing, on all kinds of problems. Stanford’s d.school teaches it as five modes: Empathize, Define, Ideate, Prototype, Test.",
      "Both are maps, not recipes. Real projects loop back when a test shows something new.",
      {key:"Find the right problem before you design the solution, and loop back when you learn something new."}
     ],
     builder:[
      "The Design Council’s team, led by Richard Eisermann, worked out the Double Diamond between 2002 and 2004 by studying how design teams in many companies worked. The Council’s pages give 2004 as its launch; many books give 2005, when it spread. In 2019 the Council published the **Framework for Innovation**, which keeps the diamonds and adds four principles (put people first; communicate visually and inclusively; collaborate and co-create; iterate, iterate, iterate), a methods bank grouped as Explore, Shape and Build, engagement with the people who use and deliver ideas, and leadership that allows experiments.",
      "A **problem statement** says who has a problem, what they need and why, without naming a solution: “Neighbors who have never visited need to know the studios are free and for everyone.”",
      "Design thinking’s roots are older than the name: Herbert Simon wrote in 1969 that “everyone designs who devises courses of action aimed at changing existing situations into preferred ones”, and Peter Rowe used *Design Thinking* as a book title in 1987. IDEO and the d.school (founded 2005) made the phrase popular, and Tim Brown described it in the *Harvard Business Review* in 2008."
     ],
     pro:[
      "**Fair criticism.** Don Norman (2010) called design thinking “a useful myth”: creative people in every field have always worked this way, but the label helped businesses value design. Natasha Jen of Pentagram (99U talk, 2017) criticized design thinking as it is often sold: a neat recipe with sticky notes and a promised result, without the critique (the “crit”) that real design relies on. Others point out that short “empathy” exercises can leave the people affected with no power over the result, and that workshops are easy to count while outcomes often go unchecked. Supporters reply that the method gives non-designers a shared language and pushes teams to meet users and test early.",
      "**Wicked problems**, a term from Horst Rittel and Melvin Webber (1973), have no single right answer, and each attempted solution changes the problem. Process maps help with them only when teams keep looping, measuring and involving the people affected.",
      "In practice: use the models as reminders of what not to skip (people, many ideas, prototypes, evidence), record what you learned in each phase, and plan the loops rather than treating them as failures."
     ]
    },
    related:["design-process-loop","research-and-moodboards","divergent-convergent-ideas","co-design-real-users"],
    sources:[{t:"Design Council: Framework for Innovation", url:"https://designcouncil.org.uk/our-resources/framework-for-innovation"},{t:"Don Norman: Design Thinking: A Useful Myth (2010)", url:"https://jnd.org/design-thinking-a-useful-myth/"}],
    checked:"2026-12"
   },
   {id:"research-and-moodboards", title:"Research and moodboards", aka:["design research","desk research","field observation","comparative audit","insights","mood board","style tile"], tags:["design process","research"],
    summary:"Quick research for small design jobs, turning observations into insights, and moodboards that agree a direction.",
    levels:{
     starter:[
      "Before you design, find out a little: about the people, the place and similar designs. For a poster, an hour or two is often enough: read what exists, visit the place, ask five people one question, and collect five similar designs.",
      "Then build a **moodboard**: one page of images, colors, typefaces, textures and three feeling words that show what the design should feel like. Make two or three different boards so a client can choose a direction before you spend hours on a design.",
      {key:"Agree the feeling first; it is cheaper to change a moodboard than a finished design."}
     ],
     builder:[
      "Four kinds of quick research: **desk research** (what already exists), **field observation** (watching in the real place), **talking to people** (short questions to the audience) and a **comparative audit** (similar designs compared with the same questions). Write people’s own words down.",
      "An **observation** is what you saw. An **insight** adds what it means and what it suggests: “People pass the board in two steps, so the main message must read in one glance.” Insights are guesses to test.",
      "A good moodboard has images, three to six colors, one or two type samples and three feeling words, plus one sentence linking it to the brief. Two or three contrasting boards let the client choose. Web designers also use **style tiles** (Samantha Warren, 2012), which show real interface pieces in one style without a full page."
     ],
     pro:[
      "Moodboards borrow other people’s work. Keep them private or credited, close them while sketching to avoid design fixation, and don’t put board images in a final design unless the license allows it. Research on design education, such as Garner and McDonagh-Philp (2001), treats moodboards as a way to understand and communicate a problem, not only as decoration.",
      "An audit shows **conventions**, what most designs in a category do, and **gaps**, what none do. Following a convention helps recognition; breaking one can help a design stand out. Both should be deliberate.",
      "When research touches another culture’s symbols or patterns, learn their meaning and who may use them before they go on a board."
     ]
    },
    related:["double-diamond-design-thinking","divergent-convergent-ideas","reuse-in-design","respectful-borrowing"],
    sources:[{t:"A List Apart: Style Tiles and How They Work (Warren, 2012)", url:"https://alistapart.com/article/style-tiles-and-how-they-work"}],
    checked:"2026-12"
   },
   {id:"divergent-convergent-ideas", title:"Many ideas before one", aka:["divergent thinking","convergent thinking","brainstorming","brainwriting","Crazy 8s","design fixation","parallel prototyping","dot voting"], tags:["design process","ideas"],
    summary:"Making many different ideas before choosing, with the research behind brainstorming, fixation and parallel prototyping.",
    levels:{
     starter:[
      "Good designers make many ideas before they choose one. **Divergent thinking** makes many different answers; **convergent thinking** chooses the best one. Keep them apart: don’t judge ideas while you are still making them.",
      "A quick method is **Crazy 8s**: fold paper into eight panels and sketch one idea in each, about a minute per panel. Change one big thing each time: what leads, the scale, the crop, the color or the words.",
      {key:"Your first idea is the most obvious one. You only know it is good when you have others to compare."}
     ],
     builder:[
      "J. P. Guilford separated divergent and convergent thinking in his creativity research from 1950. Alex Osborn’s 1953 brainstorming rules (no judging, quantity, wild ideas, build on others) are useful, but Diehl and Stroebe (1987) found that people working alone, with ideas pooled afterward, produced more ideas than real groups. One reason is **production blocking**: only one person can speak at a time. **Brainwriting**, writing ideas alone before sharing, avoids it.",
      "**Design fixation** (Jansson and Smith, 1991) is getting stuck on an example or first idea: students copied features of an example, even flawed ones. Put references away while sketching.",
      "To converge, score ideas against criteria from the brief, keep the top two or three, and look for combinations. **Dot voting** is quick, but votes copy each other; vote silently and at the same time."
     ],
     pro:[
      "In Dow and colleagues’ 2010 study, 33 people, none of them professional designers, made banner ads. A **parallel** group made three prototypes before getting feedback on all three; a serial group got feedback after each one. With equal time and feedback, the parallel group’s final ads got more clicks and higher expert ratings, their prototypes were more varied, and their self-confidence grew more. The authors suggest that feedback on several ideas feels like feedback on ideas, not on the person.",
      "Treat this as good evidence from one study of non-professionals, not a law. The practical lesson is cheap: make several real alternatives before investing in one, and get feedback on them side by side."
     ]
    },
    related:["research-and-moodboards","critique-formats","version-control-design"],
    sources:[{t:"Dow and others (2010): Parallel prototyping (author’s copy)", url:"https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-submitted.pdf"},{t:"Diehl and Stroebe (1987): Productivity loss in brainstorming groups", url:"https://www.uni-muenster.de/imperia/md/content/psyifp/aeechterhoff/wintersemester2011-12/seminarthemenfelderdersozialpsychologie/08_diehl_stoebe_productivityloss-brainstorming_jpsp1987.pdf"}],
    checked:"2026-12"
   },
   {id:"critique-formats", title:"Critique formats", aka:["Critical Response Process","Liz Lerman","neutral questions","kind specific helpful","I like I wish What if","silent critique","round robin","Braintrust"], tags:["critique","working with others"],
    summary:"Ways to give critique that helps: kind, specific and helpful comments, Liz Lerman’s Critical Response Process and other formats.",
    levels:{
     starter:[
      "Critique checks whether a design meets its goal, and helps it improve. Ron Berger’s rule for his students works for everyone: critique must be **kind, specific and helpful**. Point to a part, say what it does to the reader, and suggest a change as a question.",
      "Start from the goal. Adam Connor and Aaron Irizarry suggest asking: What is the objective? Which elements relate to it? Are they effective? Why or why not?",
      {key:"Link every comment to the goal, not to your taste."}
     ],
     builder:[
      "Liz Lerman’s **Critical Response Process** (1990) has three roles (artist, responders, facilitator) and four steps: **statements of meaning** (what stood out), **artist as questioner** (the maker asks their own questions), **neutral questions** (questions with no opinion inside) and **permissioned opinions** (“I have an opinion about the photo. Do you want to hear it?”).",
      "Other formats: **I like, I wish, What if** (quick, taught at Stanford’s d.school); **round robin** (each person speaks in turn); **quotas** (for example two strengths and one improvement); **silent critique** (written notes on the work, good for large or multilingual groups).",
      "Keep critique separate from approval. Let junior people speak first or use silent notes, so the most powerful person doesn’t set the answer."
     ],
     pro:[
      "Neutral questions are the hardest skill: words such as “so”, “too” or “don’t you think” usually hide an opinion. A neutral question often leads the designer to find the problem, which lasts longer than being told.",
      "At Pixar, the Braintrust gives frank notes on films in progress but has no power to make the director change anything; Ed Catmull (2014) describes this as essential to honest feedback. Norms of directness vary across cultures and workplaces, so agree on the format and the goal at the start.",
      "Nielsen Norman Group (Gibbons, 2016) recommends agreeing on objectives beforehand, sharing work in advance, rotating the facilitator, recording notes publicly and turning directives into questions tied to goals."
     ]
    },
    related:["design-critique-method","receiving-design-feedback","running-a-critique","feedback-conversations"],
    sources:[{t:"Liz Lerman: Critical Response Process", url:"https://lizlerman.com/critical-response-process"},{t:"Nielsen Norman Group: Design Critiques", url:"https://www.nngroup.com/articles/design-critiques/"}],
    checked:"2026-12"
   },
   {id:"receiving-design-feedback", title:"Receiving feedback on design", aka:["feedback log","problem behind the feedback","conflicting feedback","closing the loop","murder your darlings"], tags:["critique","working with others"],
    summary:"Turning comments into decisions: finding the problem behind a suggestion, keeping a feedback log and handling conflict.",
    levels:{
     starter:[
      "Feedback is information about how people see your design. When someone says “make the logo bigger”, that is a solution. Ask what they noticed, to find the problem behind it: maybe they couldn’t tell who the event is from.",
      "Ask for the feedback you need at each stage: about the idea when you have sketches, about details when you are nearly done.",
      {key:"People are good at noticing that something doesn’t work, and less good at knowing how to fix it."}
     ],
     builder:[
      "Neil Gaiman put this strongly for writers in 2010: when people say something doesn’t work for them, they are almost always right; when they say exactly how to fix it, they are almost always wrong.",
      "Put comments in a **feedback log**: who, what they said, the problem behind it, a decision (act, test, park or decline) and a reason. Two comments pointing to the same problem are a strong signal.",
      "When feedback conflicts, go back to the brief and the audience, look for patterns, and test with a few people from the audience. The client decides goals, budget and message; the designer is responsible for how the design reaches them."
     ],
     pro:[
      "Weigh comments by who they come from: the audience shows understanding and feeling, the client judges goals, other designers spot craft problems. One person’s taste is not evidence; three people with the same problem is.",
      "**Closing the loop**, telling people what you did with their feedback, makes future feedback better. Declined comments deserve a short reason.",
      "Strong reactions to feedback are normal; see the Articulation track’s feedback conversations for triggers and switchtracking. Keep parts you love in a saved version rather than forcing them into a design they no longer serve."
     ]
    },
    related:["critique-formats","running-a-critique","feedback-conversations","version-control-design"],
    sources:[{t:"The Guardian: Ten rules for writing fiction (2010)", url:"https://www.theguardian.com/books/2010/feb/20/ten-rules-for-writing-fiction-part-one"}],
    checked:"2026-12"
   },
   {id:"clients-and-briefs", title:"Working with clients", aka:["discovery call","scope of work","scope creep","revision rounds","pricing","project fee","spec work","design agreement","usage rights","kill fee"], tags:["working with others","business"],
    summary:"First conversations, written-back briefs, scope, and pricing and agreements in general terms (not legal or financial advice).",
    levels:{
     starter:[
      "Most problems with clients start at the beginning, when nobody said clearly what would be made. Have a first conversation with prepared questions: goal, audience, message, deliverables, constraints, who decides and how success will be measured.",
      "Then write it back in a short summary and ask the client to confirm: what you will do and won’t do, the deliverables, dates, revision rounds and who approves.",
      {warn:"This entry describes pricing and agreements in general terms only. It is not legal, tax or financial advice. Rules differ between countries."}
     ],
     builder:[
      "**Scope creep** is a project growing beyond what was agreed, one small request at a time. Reply in a friendly way: “Happy to. It isn’t in what we agreed, so here is what it adds.” Then the client chooses.",
      "Common pricing models: hourly or day rates, a **project fee** for an agreed scope, and value-based prices. An estimate is a best guess; a quote is usually fixed for a fixed scope. Many designers ask for part of the fee before starting.",
      "**Spec work** is full design work done for free in the hope of being chosen later, as in many contests. Professional groups such as AIGA in the United States have advised against it since at least 2009. Free work for a cause you choose is different."
     ],
     pro:[
      "Written agreements commonly cover scope, deliverables, schedule, revision rounds, fees and payment timing, **usage rights** (a license to use the work, or a transfer of copyright), portfolio credit and what happens if the project is canceled, sometimes with a **kill fee**. Professional groups in several countries publish example agreements. For a real agreement, ask a qualified local adviser or a small-business advice service.",
      "Across cultures: confirm in plain written English, notice different styles of saying no and of making decisions, use fluent speakers for translations, and ask about the meaning of symbols, patterns and colors before using them."
     ]
    },
    related:["design-brief-guide","presenting-design-work","working-across-cultures","reuse-in-design"],
    sources:[{t:"AIGA: Position on spec work", url:"https://www.aiga.org/resources/aiga-position-on-spec-work"}],
    checked:"2026-12"
   },
   {id:"presenting-design-work", title:"Presenting design work", aka:["design rationale","presentation board","design presentation","how many options"], tags:["working with others","presenting"],
    summary:"Presenting a design with the goal first, reasons linked to the brief, work shown in context and a clear request.",
    levels:{
     starter:[
      "Start with the goal and audience you agreed on, so everyone judges the design against the same thing. Then say what you learned, the idea in one sentence, walk through the design in the order people will see it, and end with what you need: a decision, an answer, a date.",
      "Give reasons, not adjectives. “The date is bold because people must find it in two seconds” is a **design rationale**; “it’s clean” is an opinion.",
      {key:"You are not asking “Do you like it?” You are showing how it meets the goal."}
     ],
     builder:[
      "Show work in context: at real size on a wall, on a phone inside a feed, or in an honest mockup. A **presentation board** puts the brief, the design and two or three reasons on one page, for when you can’t be in the room.",
      "Present only options you would deliver, make them really different, and say which you recommend. Early in a project, two or three directions help; later, one design with clear choices is usually better.",
      "Treat taste comments as feedback: ask what is behind them, link back to the goal and offer a way to decide, such as a quick test."
     ],
     pro:[
      "Describe what you show for people who can’t see the screen well. On calls, share only the design window; when there is no meeting, send a written walkthrough or short recording that follows the same five steps and ends with a request and a date. After any presentation, send a short summary of decisions.",
      "When a design uses a community’s symbols, the rationale should show that the community was asked."
     ]
    },
    related:["clients-and-briefs","handling-questions","main-points-structure","brand-mockups","slide-design"],
    sources:[{t:"Nielsen Norman Group: Design Critiques", url:"https://www.nngroup.com/articles/design-critiques/"}],
    checked:"2026-12"
   },
   {id:"version-control-design", title:"Version control for designers", aka:["file names","ISO 8601","changelog","version history","saved versions","source of truth","Save Incremental Version"], tags:["working with others","files"],
    summary:"Naming, saving, comparing and sharing design versions so you can always go back and always know which file is which.",
    levels:{
     starter:[
      "Keep versions so you can go back, compare, try boldly and show your process. Name files with one pattern: project, item, version number with leading zeros, and the date as YYYY-MM-DD, such as kilnstreet_poster_v03_2027-09-21.png. Never use “final”.",
      "Save a named version before a big change, for each idea, around each feedback round and when you send something. Where you can, make one main change per version.",
      {key:"A version without a reason is hard to use later. Write the why."}
     ],
     builder:[
      "A **changelog** lists each version with what changed and why. Dates in ISO 8601 order (YYYY-MM-DD) sort correctly and mean the same everywhere; leading zeros (v01 … v10) keep numbers in order.",
      "Many apps keep a version history: Penpot added one in 2024; Krita has File → Save Incremental Version; in ibisPaint X, copy the artwork in My Gallery before big changes; in Inkscape, Save As with the next number. The Design Lab keeps the 10 latest versions per task plus a ★ best, with names, Compare with… and Start from a saved version…, on that device only.",
      "Version history is not a backup: keep important work in a second place."
     ],
     pro:[
      "Teams need one **source of truth**: one shared working file, a clear owner while editing, exports (PNG or PDF) for people who only look, and a shared changelog. Git suits text and code; large image files usually need an extension such as Git LFS, so many design teams rely on their tool’s history and a shared folder instead.",
      "Marking delivered files with “delivered” and a date, rather than “final”, keeps the history honest when changes come after delivery."
     ]
    },
    related:["file-naming","backup","why-version-control","divergent-convergent-ideas"],
    sources:[{t:"Krita Manual: File Menu", url:"https://docs.krita.org/en/reference_manual/main_menu/file_menu.html"}],
    checked:"2026-12"
   },
   {id:"co-design-real-users", title:"Designing with real users", aka:["participatory design","co-design","UTOPIA project","Nothing about us without us","ladder of participation","lived experience","participant incentive"], tags:["working with others","research","inclusion"],
    summary:"Designing with people rather than only for them: history, levels of participation, and how to run a fair session.",
    levels:{
     starter:[
      "Testing asks people to try what you made. **Co-design** invites them to help decide what is made and how. People with **lived experience** know things you can’t learn from reading, and they often find better words than the designer.",
      "The slogan “Nothing about us without us”, from the disability rights movement, asks designers to include the people affected in decisions from the start.",
      {key:"Be honest about how much say people have, and thank them properly."}
     ],
     builder:[
      "**Participatory design** began in Scandinavia in the 1970s, in work with trade unions. In the UTOPIA project (from 1981), researchers and newspaper graphic workers designed page make-up and image tools together, using cardboard and wooden mock-ups before the real computers existed. Elizabeth Sanders and Pieter Jan Stappers (2008) described people as co-designers, experts in their own lives.",
      "A simple **ladder of participation**: inform, consult, involve, co-design, community-led. Sherry Arnstein’s 1969 ladder of citizen participation had eight rungs. Don’t call a vote on finished options “co-design”."
     ],
     pro:[
      "A small session needs: the right people (not only friends), a fair **participant incentive**, informed consent about words, ideas and photos, access (place, time, language, print size), short making activities (collage, ranking and rewriting headlines, sketching), neutral facilitation and a plan to share back and credit people.",
      "Risks: tokenism, taking ideas without credit or pay, over-promising decisions the client will make, tiring the same few community members, and leading questions. James Charlton’s 1998 book *Nothing About Us Without Us* says he first heard the slogan from South African disability activists."
     ]
    },
    related:["small-budget-testing","double-diamond-design-thinking","respectful-borrowing","running-a-critique"],
    sources:[{t:"Co-operative Design: perspectives on 20 years with the Scandinavian IT design model (UTOPIA)", url:"https://www.lri.fr/~mbl/ENS/DEA-IHM/papers/Utopia.pdf"},{t:"Sanders and Stappers (2008): Co-creation and the new landscapes of design", url:"https://repository.tudelft.nl/record/uuid:97de0e1c-c6d0-4f74-885b-fa46d0a4e204"}],
    checked:"2026-12"
   },
   {id:"running-a-critique", title:"Running a critique", aka:["critique session","facilitator","time-box","self-critique","fresh eyes","critique alone"], tags:["critique","working with others"],
    summary:"How to run a critique session with roles, time-boxes and ground rules, and how to critique your own work alone.",
    levels:{
     starter:[
      "A short critique for three to six people takes about 30 minutes. The designer shows the work and reads its goal; then four steps follow: what stood out, the designer’s own questions, neutral questions and, with permission, opinions. Someone other than the designer facilitates and keeps time, and someone takes notes.",
      "Alone, you can still critique well: wait a night, look at the work at real size, use the four steps in writing, and ask one person three questions.",
      {key:"A format and fresh eyes beat “Do I like it?”"}
     ],
     builder:[
      "Give each step a **time-box** and agree ground rules: one person at a time, comments about the work not the person, the designer decides. The facilitator redirects early opinions (“Hold that for step 4”) and stops the designer defending. Online, use the chat for silent statements so everyone writes at once.",
      "Self-critique methods: wait before looking again; view at real size and distance; squint and look in gray; mirror the image; write the four steps yourself; get one outside view by message or a five-second test."
     ],
     pro:[
      "After the critique, put every comment in a feedback log and act on only a few changes per round, saving a version after each so you can compare. End on time and close the loop with participants. Rotate the facilitator in regular critique groups so the skill spreads."
     ]
    },
    related:["critique-formats","receiving-design-feedback","version-control-design","design-critique-method"],
    sources:[{t:"Liz Lerman: Critical Response Process", url:"https://lizlerman.com/critical-response-process"},{t:"Nielsen Norman Group: Design Critiques", url:"https://www.nngroup.com/articles/design-critiques/"}],
    checked:"2026-12"
   }
  ],
  terms:[
   {id:"problem-statement", term:"Problem statement", def:"One sentence that says who has a problem, what they need and why, without naming a solution.", codex:"double-diamond-design-thinking"},
   {id:"wicked-problem", term:"Wicked problem", def:"A problem with no single right answer, where every attempted solution changes the problem. The term comes from Rittel and Webber (1973).", codex:"double-diamond-design-thinking"},
   {id:"framework-for-innovation", term:"Framework for Innovation", def:"The UK Design Council’s 2019 update of the Double Diamond. It adds design principles, a bank of methods, engagement and leadership.", codex:"double-diamond-design-thinking"},
   {id:"design-thinking", term:"Design thinking", def:"Using designers’ ways of working, such as observing people, sketching, prototyping and testing, on all kinds of problems. Often taught as five modes: empathize, define, ideate, prototype, test.", codex:"double-diamond-design-thinking"},
   {id:"design-research", term:"Design research", def:"Finding out what you need to know before and while you design: about the people, the place, the message and similar designs.", codex:"research-and-moodboards"},
   {id:"desk-research", term:"Desk research", def:"Research using what already exists, such as earlier designs, websites, reviews and official facts.", codex:"research-and-moodboards"},
   {id:"field-observation", term:"Field observation", def:"Going to the real place where a design will be used and watching what happens there.", codex:"research-and-moodboards"},
   {id:"comparative-audit", term:"Comparative audit", def:"Collecting similar designs and comparing them with the same questions, to find conventions and gaps.", codex:"research-and-moodboards"},
   {id:"design-insight", term:"Insight (design research)", def:"An observation plus what it means for the design and what it suggests trying.", codex:"research-and-moodboards"},
   {id:"moodboard", term:"Moodboard", def:"One page of images, colors, typefaces, textures and a few words that shows the feeling and direction of a design before it is made.", codex:"research-and-moodboards"},
   {id:"style-tile", term:"Style tile", def:"A page of real interface pieces in one style, such as buttons, headings and colors, but no full screen. Shared by Samantha Warren in 2012.", codex:"research-and-moodboards"},
   {id:"divergent-thinking", term:"Divergent thinking", def:"Thinking that produces many different answers to one question, without judging them yet.", codex:"divergent-convergent-ideas"},
   {id:"convergent-thinking", term:"Convergent thinking", def:"Thinking that compares answers and chooses or combines the best one.", codex:"divergent-convergent-ideas"},
   {id:"design-fixation", term:"Design fixation", def:"Getting stuck on a first idea or an example without noticing, so new ideas copy its features.", codex:"divergent-convergent-ideas"},
   {id:"brainstorming", term:"Brainstorming", def:"Making many ideas in a group with rules such as no judging and aiming for quantity. Alex Osborn described it in 1953.", codex:"divergent-convergent-ideas"},
   {id:"production-blocking", term:"Production blocking", def:"In group brainstorming, people wait for their turn to speak and lose ideas, because only one person can speak at a time.", codex:"divergent-convergent-ideas"},
   {id:"crazy-eights", term:"Crazy 8s", def:"Sketching eight ideas, or eight variations of one idea, in eight panels of a folded sheet, about one minute each.", codex:"divergent-convergent-ideas"},
   {id:"parallel-prototyping", term:"Parallel prototyping", def:"Making several prototypes and getting feedback on them together, instead of one at a time.", codex:"divergent-convergent-ideas"},
   {id:"dot-voting", term:"Dot voting", def:"Choosing ideas by giving everyone a few sticky dots to place on the ones they prefer. Fairer when everyone votes silently at the same time.", codex:"divergent-convergent-ideas"},
   {id:"kind-specific-helpful", term:"Kind, specific, helpful", def:"Ron Berger’s three tests for critique: about the work, not the person; pointing to a part; useful for the next draft.", codex:"critique-formats"},
   {id:"critical-response-process", term:"Critical Response Process", def:"Liz Lerman’s critique method (1990), with an artist, responders and a facilitator, in four steps: statements of meaning, artist as questioner, neutral questions, permissioned opinions.", codex:"critique-formats"},
   {id:"neutral-question", term:"Neutral question", def:"A question that asks for information or the designer’s thinking without hiding an opinion: “What should people read second?”", codex:"critique-formats"},
   {id:"permissioned-opinion", term:"Permissioned opinion", def:"An opinion given only after asking the designer whether they want to hear it.", codex:"critique-formats"},
   {id:"i-like-i-wish-what-if", term:"I like, I wish, What if", def:"A quick critique format: each person says one thing they like, one thing they wish were different, and one possibility.", codex:"critique-formats"},
   {id:"silent-critique", term:"Silent critique", def:"Critique where people leave written notes on the work instead of speaking, so everyone can respond at once.", codex:"critique-formats"},
   {id:"feedback-log", term:"Feedback log", def:"A table of comments with who said each one, the problem behind it, a decision (act, test, park or decline) and a reason.", codex:"receiving-design-feedback"},
   {id:"closing-the-loop", term:"Closing the loop", def:"Telling people what you did with their feedback or ideas, including why some were not used.", codex:"receiving-design-feedback"},
   {id:"discovery-call", term:"Discovery call", def:"A first conversation with a client to understand the goal, audience, message, deliverables, constraints and who decides.", codex:"clients-and-briefs"},
   {id:"scope-of-work", term:"Scope of work", def:"What a designer agrees to do in a project, and what is not included.", codex:"clients-and-briefs"},
   {id:"scope-creep", term:"Scope creep", def:"A project slowly growing beyond what was agreed, through many small extra requests.", codex:"clients-and-briefs"},
   {id:"revision-round", term:"Revision round", def:"One agreed round of client feedback and design changes. Agreements often include a set number, such as two.", codex:"clients-and-briefs"},
   {id:"project-fee", term:"Project fee", def:"One price for an agreed scope of work, instead of payment by the hour.", codex:"clients-and-briefs"},
   {id:"spec-work", term:"Spec work", def:"Short for speculative work: full design work done for free in the hope of being chosen or paid later, as in many design contests.", codex:"clients-and-briefs"},
   {id:"design-agreement", term:"Written agreement (design)", def:"A contract or confirmed written summary of what designer and client promise: scope, schedule, fees, rights and what happens if the project stops.", codex:"clients-and-briefs"},
   {id:"usage-rights", term:"Usage rights", def:"What a client may do with a design, where and for how long. Given as a license (permission) or by transferring the copyright.", codex:"clients-and-briefs"},
   {id:"kill-fee", term:"Kill fee", def:"A payment for work already done when a client cancels a project partway.", codex:"clients-and-briefs"},
   {id:"design-rationale", term:"Design rationale", def:"The reason behind a design choice, linked to the goal or audience: choice + because + goal.", codex:"presenting-design-work"},
   {id:"presentation-board", term:"Presentation board", def:"One page that shows a design with its brief and the main reasons behind it, so it can be understood without the designer present.", codex:"presenting-design-work"},
   {id:"changelog", term:"Changelog", def:"A short list of versions, each with what changed and why.", codex:"version-control-design"},
   {id:"iso-8601-date", term:"ISO 8601 date", def:"The international date order year-month-day, such as 2027-09-21. It sorts correctly and reads the same in every country.", codex:"version-control-design"},
   {id:"source-of-truth", term:"Source of truth", def:"The one agreed place where the real, current working file is kept, so copies don’t drift apart.", codex:"version-control-design"},
   {id:"participatory-design", term:"Participatory design", def:"Design in which the people who will use or be affected by the result take part in decisions. It began in Scandinavia in the 1970s.", codex:"co-design-real-users"},
   {id:"co-design", term:"Co-design", def:"Designers and non-designers creating together through the design process, with people treated as experts in their own lives.", codex:"co-design-real-users"},
   {id:"lived-experience", term:"Lived experience", def:"Knowledge that comes from living with a situation yourself, not from studying it.", codex:"co-design-real-users"},
   {id:"participation-ladder", term:"Ladder of participation", def:"A way to describe how much say people have in a project, from being informed to leading it.", codex:"co-design-real-users"},
   {id:"participant-incentive", term:"Participant incentive", def:"A fair thank-you for people’s time in research or co-design, such as a fee, a voucher or food, agreed in advance.", codex:"co-design-real-users"},
   {id:"critique-facilitator", term:"Facilitator (critique)", def:"The person who runs a critique: keeps time, keeps each step to its kind of comment and helps people ask neutral questions.", codex:"running-a-critique"},
   {id:"self-critique", term:"Self-critique", def:"Critiquing your own work with a clear format and methods that give you fresh eyes.", codex:"running-a-critique"},
   {id:"fresh-eyes-check", term:"Fresh eyes", def:"Seeing your own work as a stranger would, for example after a night’s break, at real size, in gray or mirrored.", codex:"running-a-critique"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u14-q01", lesson:"d1u14-l1", level:1, q:"What are the four phases of the Double Diamond?", options:[
     {t:"Discover, Define, Develop, Deliver", ok:true, why:"There are two diamonds: the problem, then the solution."},
     {t:"Empathize, Define, Ideate, Prototype", why:"Those are four of the d.school’s five modes."},
     {t:"Research, Sketch, Make, Test", why:"That is Unit 1’s simpler loop, minus Revise."},
     {t:"Plan, Do, Check, Act, as used in quality management in factories", why:"That is a different cycle from quality management."}
   ]},
   {id:"d1u14-q02", lesson:"d1u14-l1", level:2, q:"Sione is asked to “make a new website for the swimming pool”. Following the first diamond, what should he do first?", options:[
     {t:"Find out why people struggle now, then write a problem statement", ok:true, why:"Discover and Define come before any solution."},
     {t:"Choose the website’s colors", why:"That is a solution detail, far too early."},
     {t:"Build a website quickly and launch it, then see what happens with the visitors over the summer", why:"That skips the problem space."},
     {t:"Copy another pool’s website", why:"That assumes the problem is the same."}
   ]},
   {id:"d1u14-q03", lesson:"d1u14-l1", level:1, q:"Which is one of the four principles of the Design Council’s Framework for Innovation?", options:[
     {t:"Put people first", ok:true, why:"The others are communicate visually and inclusively, collaborate and co-create, and iterate."},
     {t:"Always deliver within one week", why:"The framework sets no time rule."},
     {t:"Let the most senior person decide every question that comes up in the project", why:"The framework stresses collaboration."},
     {t:"Avoid prototypes", why:"It asks for iteration and early testing."}
   ]},
   {id:"d1u14-q04", lesson:"d1u14-l1", level:2, q:"Which criticism of design thinking is fair, according to this lesson?", options:[
     {t:"A short workshop can leave the people affected without any real say", ok:true, why:"Empathy from outside is not the same as sharing power."},
     {t:"Design thinking was invented by one company in 2017 and has never been used anywhere else since", why:"The ideas and the name are much older."},
     {t:"Prototypes are always a waste of time", why:"Quick prototypes are one of its useful parts."},
     {t:"Meeting users is never useful", why:"Meeting users is one of its strengths."}
   ]},
   {id:"d1u14-q05", lesson:"d1u14-l1", level:1, q:"Herbert Simon wrote in 1969 that “everyone designs who devises courses of action aimed at changing existing situations into preferred ones”. What does this tell us about design thinking?", options:[
     {t:"Its ideas are older than the name, and they reach far beyond posters and products", ok:true, why:"Simon saw design as any planned change for the better, decades before the phrase became famous."},
     {t:"It was invented by Stanford’s d.school", why:"The d.school made the phrase famous in the 2000s; the ideas are older."},
     {t:"Only trained designers can do it", why:"Simon’s point was that everyone who plans a change designs."},
     {t:"It is mainly about how things look, such as color, type and the shape of a logo", why:"Simon was talking about changing situations, not decoration."}
   ]},
   {id:"d1u14-q06", lesson:"d1u14-l1", level:3, q:"After testing, Amara learns that people misread her clinic sign because they don’t know the clinic’s new name. What does this show about the process?", options:[
     {t:"She should loop back to Define, because the problem is wider than the sign", ok:true, why:"A test in the second diamond can send you back to the problem."},
     {t:"She failed and must start a new project", why:"Looping back is normal, not failure."},
     {t:"She should ignore it, since the Deliver phase has already started and the plan says to keep going forward", why:"The model isn’t a straight line."},
     {t:"Tests are not useful", why:"The test found something important."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u14-q07", lesson:"d1u14-l11", level:1, q:"What does a moodboard show?", options:[
     {t:"The feeling and direction of a design", ok:true, why:"It uses images, colors, type and words, before the design is made."},
     {t:"The exact final layout, with every block in its final position and size", why:"That is a comp or mockup."},
     {t:"The project budget", why:"A moodboard is visual."},
     {t:"Only photographs", why:"It also has colors, type and words."}
   ]},
   {id:"d1u14-q08", lesson:"d1u14-l2", level:2, q:"Fatima notices that the library bulletin board is crowded with small white notices. What is a useful insight?", options:[
     {t:"A white notice will disappear here, so strong color or a big shape could help", ok:true, why:"It joins the observation to what it means and what to try."},
     {t:"The board has many notices", why:"That is only the observation."},
     {t:"Libraries are boring places that most people never visit anymore", why:"That is an opinion, not research."},
     {t:"She should put her notice somewhere else", why:"Maybe, but the insight should first say what the place means for the design."}
   ]},
   {id:"d1u14-q09", lesson:"d1u14-l2", level:1, q:"What is a comparative audit?", options:[
     {t:"Comparing similar designs with the same questions", ok:true, why:"It shows conventions and gaps."},
     {t:"Checking a client’s accounts and receipts at the end of the financial year", why:"That is a financial audit."},
     {t:"Testing a design with users", why:"That is a usability test."},
     {t:"Copying the best design you find", why:"An audit is for learning, not copying."}
   ]},
   {id:"d1u14-q10", lesson:"d1u14-l11", level:2, q:"Kenji makes one moodboard with every image he likes. The client can’t say what she wants. What would help?", options:[
     {t:"Two or three boards, each a clear direction with three feeling words", ok:true, why:"Clear, different directions make choosing possible."},
     {t:"A bigger board with even more images", why:"More images make the direction even less clear."},
     {t:"Skipping moodboards and making the final design straight away", why:"Then a disagreement costs much more time."},
     {t:"Asking her to bring her own moodboard, made at home with images from magazines", why:"Choosing a direction is part of the designer’s job."}
   ]},
   {id:"d1u14-q11", lesson:"d1u14-l11", level:2, q:"Why put moodboards away while you sketch?", options:[
     {t:"So you don’t copy a strong reference by accident", ok:true, why:"A strong example can pull your ideas toward it without you noticing. Lesson 4 explains why."},
     {t:"Because moodboards are against the rules in most design schools and studios", why:"They are widely used."},
     {t:"Because the client owns them", why:"Ownership isn’t the reason."},
     {t:"So you forget the feeling you chose", why:"Keep the feeling; avoid copying details."}
   ]},
   {id:"d1u14-q12", lesson:"d1u14-l11", level:3, q:"Priya’s moodboard includes an AI-generated image of “local artists at work”. The client wants it on the final poster as a photo of the real artists. What is the right step?", options:[
     {t:"Use real photos of the artists, taken with their permission, or label the image clearly as AI", ok:true, why:"An AI image must not be shown as real people."},
     {t:"Use it, because nobody can tell the difference", why:"Showing invented people as real ones misleads the audience."},
     {t:"Use it, but crop it so the faces can’t be seen", why:"It is still presented as the real artists."},
     {t:"Ask an AI tool to make it look even more like a real photo, so it fits better with the rest of the poster", why:"That makes the problem worse."}
   ]},
   /* ---- Lesson 2: research (new items) ---- */
   {id:"d1u14-q61", lesson:"d1u14-l2", level:1, q:"What is field observation?", options:[
     {t:"Going to the place and watching what happens there", ok:true, why:"You see the real wall, light and people."},
     {t:"Reading reviews of the place online", why:"That is desk research."},
     {t:"Collecting five similar posters", why:"That is a comparative audit."},
     {t:"Asking a manager in a meeting at the office what customers usually think", why:"That is second-hand; you don’t see the place yourself."}
   ]},
   {id:"d1u14-q62", lesson:"d1u14-l2", level:2, q:"Which question is open, not leading?", options:[
     {t:"“What would make you stop and read a notice here?”", ok:true, why:"People answer in their own words."},
     {t:"“Wouldn’t a yellow poster stand out?”", why:"It suggests the answer."},
     {t:"“You’d come if it was free, right?”", why:"It asks people to agree."},
     {t:"“Don’t you think the old poster was too small and hard to read?”", why:"It hides an opinion."}
   ]},
   {id:"d1u14-q63", lesson:"d1u14-l2", level:2, q:"Malik asks five people about a gym flyer and writes “people are confused”. What would make his notes more useful?", options:[
     {t:"Writing what each person said, in their own words", ok:true, why:"Their words show what the confusion is."},
     {t:"Asking fifty people instead", why:"More answers don’t help if they aren’t written down well."},
     {t:"Adding his own opinion of the flyer", why:"His opinion isn’t research."},
     {t:"Writing down their names and phone numbers so he can check with them later", why:"He needs what people said, not who they are."}
   ]},
   {id:"d1u14-q64", lesson:"d1u14-l2", level:3, q:"Your audit shows that all eight festival posters use a big photo on top and small dates at the bottom. Your research says people often miss the dates. What should you do?", options:[
     {t:"Consider breaking the convention on purpose, for example with large dates", ok:true, why:"The audit shows the convention; your research shows why to break it."},
     {t:"Follow the convention, because everyone does it", why:"A convention is common, not required."},
     {t:"Copy the best of the eight posters", why:"An audit is for learning, not copying."},
     {t:"Leave the dates off and add a website, since people can look them up online", why:"People miss dates already; hiding them makes it worse."}
   ]},
   /* ---- Lesson 3: moodboards (new items) ---- */
   {id:"d1u14-q65", lesson:"d1u14-l11", level:1, q:"What is a style tile?", options:[
     {t:"Your own interface pieces, such as buttons, headings and colors, in one style, without a full page", ok:true, why:"It shows your design pieces, not collected references."},
     {t:"A collection of photos by other designers", why:"That is closer to a moodboard."},
     {t:"A finished web page", why:"A style tile has no full page."},
     {t:"A pattern of floor tiles used in interior design for kitchens and bathrooms", why:"In web design, a style tile shows interface pieces such as buttons, headings and colors in one style."}
   ]},
   {id:"d1u14-q66", lesson:"d1u14-l11", level:2, q:"Two moodboards for a bakery flyer look almost the same: the same colors and the same type. What is the problem?", options:[
     {t:"The client can’t really choose a direction", ok:true, why:"Boards are for choosing, so they must differ."},
     {t:"Two boards are too many", why:"Two or three is normal."},
     {t:"Moodboards must never share a color", why:"Sharing one color is fine; sharing everything is the problem."},
     {t:"They should have been made in a paid design app, not on paper", why:"The tool doesn’t matter."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u14-q13", lesson:"d1u14-l3", level:1, q:"What is divergent thinking?", options:[
     {t:"Making many different answers to one question", ok:true, why:"It aims for quantity and variety, without judging yet."},
     {t:"Choosing the best answer from a list of options using clear criteria", why:"That is convergent thinking."},
     {t:"Moving away from the brief on purpose", why:"It means producing many different answers, not leaving the brief."},
     {t:"Following one idea to the end", why:"That is the opposite."}
   ]},
   {id:"d1u14-q14", lesson:"d1u14-l3", level:2, q:"A team brainstorms out loud. Two people talk most and others forget their ideas while waiting. Which change does the research support?", options:[
     {t:"Write ideas alone first, then share", ok:true, why:"Brainwriting avoids production blocking and gives everyone a voice."},
     {t:"Make the group bigger", why:"More people means more waiting."},
     {t:"Let the most senior person speak first so everyone knows which direction is wanted", why:"That narrows ideas early."},
     {t:"Stop making ideas and pick the first one", why:"That skips divergence."}
   ]},
   {id:"d1u14-q15", lesson:"d1u14-l3", level:1, q:"What is design fixation?", options:[
     {t:"Getting stuck on one idea or example without noticing", ok:true, why:"Jansson and Smith (1991) showed students copying an example’s features."},
     {t:"Fixing mistakes in a design", why:"Design fixation means getting stuck on a first idea or an example, so new ideas copy its features."},
     {t:"Keeping a design the same size on every device, so that it never changes", why:"That is about layout."},
     {t:"Choosing a final idea", why:"That is convergence."}
   ]},
   {id:"d1u14-q16", lesson:"d1u14-l3", level:2, q:"Which set of three ideas shows the most real variety?", options:[
     {t:"A type-only poster, a big-photo poster and a big-symbol poster", ok:true, why:"Each changes what leads."},
     {t:"The same poster in three slightly different blues", why:"These are versions of one idea."},
     {t:"The same poster with the title 2 mm, 4 mm and 6 mm higher", why:"These are small moves, not new ideas."},
     {t:"The same poster printed on three different kinds of paper from the store", why:"That is a production choice, not variety in ideas."}
   ]},
   {id:"d1u14-q17", lesson:"d1u14-l3", level:2, q:"In Dow and colleagues’ study, which group made better final ads?", options:[
     {t:"The group that made three prototypes before feedback on all three", ok:true, why:"Their ads got more clicks and higher expert ratings."},
     {t:"The group that got feedback after each single prototype", why:"That serial group did less well."},
     {t:"Both groups made exactly the same results in every measure the researchers used", why:"There were clear differences."},
     {t:"The group with more time", why:"Both had the same time."}
   ]},
   {id:"d1u14-q18", lesson:"d1u14-l3", level:3, q:"Tomás has eight sketches. He likes number 5 best, but number 2 scores highest against the brief. What should he do?", options:[
     {t:"Lead with number 2, and see whether part of 5 can be combined with it", ok:true, why:"Criteria from the brief decide; combinations keep good parts."},
     {t:"Choose 5, because his taste matters most", why:"The brief, not taste, decides."},
     {t:"Start again with eight new sketches", why:"He already has a strong option."},
     {t:"Ask friends to vote one by one, out loud, and go with whatever gets the most votes", why:"Open votes copy each other and ignore the criteria."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u14-q19", lesson:"d1u14-l4", level:1, q:"What are Ron Berger’s three tests for critique?", options:[
     {t:"Kind, specific, helpful", ok:true, why:"Critique should be about the work, point to a part, and be useful for the next draft."},
     {t:"Short, fast, final", why:"His tests are kind, specific and helpful, not short, fast and final."},
     {t:"Positive, negative, positive", why:"That is the feedback sandwich."},
     {t:"Describe, analyze, judge, which you learned in the first unit", why:"That is Unit 1’s critique order."}
   ]},
   {id:"d1u14-q20", lesson:"d1u14-l4", level:2, q:"In a Critical Response session, a responder asks, “Isn’t the photo too dark?” during step 3. What is the problem?", options:[
     {t:"It is an opinion hidden in a question; step 3 needs neutral questions", ok:true, why:"A neutral version: “What did you want the photo to show?”"},
     {t:"Questions aren’t allowed in step 3", why:"Step 3 is for questions."},
     {t:"Photos can’t be discussed", why:"Anything in the work can be discussed."},
     {t:"Only the facilitator may ask questions", why:"Responders ask in step 3."}
   ]},
   {id:"d1u14-q21", lesson:"d1u14-l4", level:1, q:"Who created the Critical Response Process, and when?", options:[
     {t:"Liz Lerman, in 1990", ok:true, why:"Lerman is a choreographer, and the process is now used in many fields."},
     {t:"Ed Catmull, in 2014", why:"He wrote about Pixar’s Braintrust."},
     {t:"The UK Design Council, in 2004", why:"It created the Double Diamond."},
     {t:"Edmund Feldman, the art educator whose stages you used in the first unit", why:"Feldman’s stages are a different method."}
   ]},
   {id:"d1u14-q22", lesson:"d1u14-l4", level:2, q:"Thirty people from five countries must critique a design in ten minutes. Which format fits best?", options:[
     {t:"Silent critique with written notes", ok:true, why:"Everyone can respond at once, in writing, at their own pace."},
     {t:"A round robin where each person speaks for one minute", why:"Thirty minutes would be needed."},
     {t:"An open discussion", why:"A few voices would dominate."},
     {t:"A full Critical Response Process with every responder speaking in each of the four steps", why:"That is too long for thirty people in ten minutes."}
   ]},
   {id:"d1u14-q23", lesson:"d1u14-l4", level:2, q:"What is the difference between a critique and an approval meeting?", options:[
     {t:"A critique improves work in progress; an approval meeting decides yes or no", ok:true, why:"Mixing them makes people defensive."},
     {t:"There is no difference between them", why:"They have different goals."},
     {t:"A critique only happens after the design is printed", why:"It is for work in progress."},
     {t:"An approval meeting is always longer and needs more people than a critique", why:"Length isn’t the difference."}
   ]},
   {id:"d1u14-q24", lesson:"d1u14-l4", level:3, q:"In Mei’s team, the boss always speaks first in critiques and everyone agrees. What would help most?", options:[
     {t:"Let newer people speak first, or collect silent written notes first", ok:true, why:"It reduces the effect of power on the answers."},
     {t:"Cancel critiques", why:"Critique is still valuable."},
     {t:"Ask the boss to speak for longer", why:"That makes the problem worse."},
     {t:"Let only the boss give opinions, since everyone agrees with the boss anyway in the end", why:"Then the team loses everyone else’s view."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u14-q25", lesson:"d1u14-l5", level:1, q:"What does a feedback log record for each comment?", options:[
     {t:"Who, what they said, the problem, a decision and a reason", ok:true, why:"It turns comments into decisions."},
     {t:"Only the comments you agree with", why:"Log all of them, including those you decline."},
     {t:"The time each person spoke, to the second, and how loudly", why:"That is not useful for decisions."},
     {t:"Only the client’s comments", why:"Audience comments matter too."}
   ]},
   {id:"d1u14-q26", lesson:"d1u14-l5", level:2, q:"Lucía’s client says, “Use red.” What should Lucía ask first?", options:[
     {t:"“What feeling or problem are you noticing?”", ok:true, why:"It finds the problem behind the prescription."},
     {t:"“Which red?”", why:"That accepts the solution before understanding it."},
     {t:"“Why do you always want red in every single project we do together?”", why:"It sounds defensive, and it doesn’t find the problem."},
     {t:"Nothing; change it now", why:"First understand the problem."}
   ]},
   {id:"d1u14-q27", lesson:"d1u14-l5", level:2, q:"Three people from the audience independently say they couldn’t find the date. What does this mean?", options:[
     {t:"A pattern: strong evidence of a real problem", ok:true, why:"Several people with the same problem outweigh one person’s taste."},
     {t:"Three people have the same taste", why:"Finding information isn’t taste."},
     {t:"Nothing, because they aren’t designers and don’t understand how a poster works", why:"The audience is who the design is for."},
     {t:"The date should be removed", why:"The date is needed; it must be easier to find."}
   ]},
   {id:"d1u14-q28", lesson:"d1u14-l5", level:1, q:"Which is a good way to ask for feedback on rough sketches?", options:[
     {t:"“Which idea makes you want to come? Please ignore the colors.”", ok:true, why:"It is specific, and right for the stage."},
     {t:"“What do you think?”", why:"It is too open, so you’ll get comments about taste."},
     {t:"“Is the spelling right?”", why:"It is too early to check spelling."},
     {t:"“Do you like it?”", why:"It invites taste, not information."}
   ]},
   {id:"d1u14-q29", lesson:"d1u14-l5", level:2, q:"Your friend Dario wants purple “because I love purple”. The client chose a different direction. What should you do?", options:[
     {t:"Decline politely, with a short reason, and thank him", ok:true, why:"It is one person’s taste against the agreed direction."},
     {t:"Change everything to purple", why:"Taste is not evidence."},
     {t:"Ignore him without a word", why:"Closing the loop politely keeps the relationship."},
     {t:"Add a little purple somewhere so he is happy, even though it does not fit the chosen colors", why:"Mixing to please everyone weakens the design."}
   ]},
   {id:"d1u14-q30", lesson:"d1u14-l5", level:3, q:"A client asks for a change you think works against their own goal. What is the best approach?", options:[
     {t:"Explain the risk, then respect their decision or offer to test both", ok:true, why:"The client owns the goals; you own how the design reaches them."},
     {t:"Refuse to make any change", why:"That damages trust."},
     {t:"Make the change silently and say nothing about the risk, because the client is always right", why:"The client needs your expert view to decide."},
     {t:"Make a different change without telling them", why:"That breaks trust."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u14-q31", lesson:"d1u14-l6", level:1, q:"What is scope creep?", options:[
     {t:"A project growing beyond what was agreed, one small request at a time", ok:true, why:"Each extra looks small; together they can double the work."},
     {t:"A design that is too small", why:"Scope creep means a project slowly growing beyond what was agreed, through small extra requests."},
     {t:"Agreeing on the scope", why:"That prevents scope creep."},
     {t:"A change the client asks for inside an agreed revision round", why:"That is part of the agreed scope."}
   ]},
   {id:"d1u14-q32", lesson:"d1u14-l6", level:2, q:"Grace asks for “something nice for the catering business”. What should come first?", options:[
     {t:"A first conversation with questions about goal, audience, deliverables and constraints", ok:true, why:"A vague request needs a clear brief."},
     {t:"Three finished logos", why:"Design before the goal is clear risks the wrong work."},
     {t:"An invoice", why:"First agree what you will do."},
     {t:"A long questionnaire with fifty questions sent by email before you have even spoken", why:"A conversation works better at the start."}
   ]},
   {id:"d1u14-q33", lesson:"d1u14-l6", level:1, q:"What is a revision round?", options:[
     {t:"One agreed round of client feedback and design changes", ok:true, why:"Agreements often include a number, such as two."},
     {t:"A new project", why:"It is part of the agreed project."},
     {t:"A new deliverable added to the project", why:"That is outside the scope, not a revision."},
     {t:"A meeting where the client checks the invoice line by line", why:"A revision round is one agreed round of client feedback and design changes."}
   ]},
   {id:"d1u14-q34", lesson:"d1u14-l6", level:2, q:"A website runs a “logo contest”: designers send finished logos, and only the winner is paid. What is this an example of?", options:[
     {t:"Spec work", ok:true, why:"Designers do full work for free, in the hope of being chosen."},
     {t:"A project fee", why:"Only one designer is paid at all."},
     {t:"A kill fee", why:"That pays for work done when a project is canceled."},
     {t:"A revision round", why:"A revision round is an agreed set of changes after the client chooses an idea."}
   ]},
   {id:"d1u14-q35", lesson:"d1u14-l6", level:2, q:"Which statement about agreements is accurate?", options:[
     {t:"A license gives permission to use work; a transfer moves the copyright", ok:true, why:"These are very different, and laws vary by country."},
     {t:"Agreements only matter for large companies", why:"A clear written summary helps in small jobs too."},
     {t:"Every country uses the same contract", why:"Laws and customs vary."},
     {t:"Once you send the files, the client always owns the copyright, whatever the agreement says", why:"It depends on the agreement and the law."}
   ]},
   {id:"d1u14-q36", lesson:"d1u14-l6", level:3, q:"Tavita’s group wants a pattern from their culture on a poster. What should the designer do?", options:[
     {t:"Ask what the pattern means and who may use it, and get the group’s agreement", ok:true, why:"Respectful borrowing starts with asking."},
     {t:"Find a similar pattern online and use it", why:"That skips meaning and permission."},
     {t:"Invent a new pattern that looks similar", why:"It may still misuse meaning."},
     {t:"Avoid any culture-specific design, because it is always too risky to use in a poster", why:"The group asked for it; ask and agree."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u14-q37", lesson:"d1u14-l7", level:1, q:"Where should a design presentation start?", options:[
     {t:"With the goal and audience you agreed", ok:true, why:"Then everyone judges against the same thing."},
     {t:"With the typefaces", why:"That invites taste comments."},
     {t:"With your personal story as a designer and how you first started", why:"Your personal story is not the focus of a design presentation."},
     {t:"With the price", why:"The goal comes first."}
   ]},
   {id:"d1u14-q38", lesson:"d1u14-l7", level:2, q:"Which is a design rationale for a large, bold date?", options:[
     {t:"“People passing must find the date in two seconds.”", ok:true, why:"It links the choice to the audience’s need."},
     {t:"“It looks good.”", why:"That is taste, not a reason."},
     {t:"“Bold is popular right now with many well-known designers.”", why:"That is a trend, not a link to the goal."},
     {t:"“I always make dates bold.”", why:"That is a habit, not a reason."}
   ]},
   {id:"d1u14-q39", lesson:"d1u14-l7", level:2, q:"Dmitri is presenting three options. One is weak and he added it “to make the others look better”. What is the risk?", options:[
     {t:"The client may choose the weak one", ok:true, why:"Present only options you would deliver."},
     {t:"None; weak options help", why:"Clients often pick them."},
     {t:"Three options is too few for any client to choose from", why:"Two or three real options is fine."},
     {t:"Clients never look at the third option", why:"Clients look at every option you show."}
   ]},
   {id:"d1u14-q40", lesson:"d1u14-l7", level:1, q:"What is a presentation board?", options:[
     {t:"One page with the brief, the design and the main reasons", ok:true, why:"It works without the designer present."},
     {t:"A style tile with buttons and headings", why:"A style tile shows interface pieces, not a design with its reasons."},
     {t:"A moodboard", why:"A moodboard shows references before the design."},
     {t:"A large printed copy of the design without any text or explanation around it", why:"The reasons are part of it."}
   ]},
   {id:"d1u14-q41", lesson:"d1u14-l7", level:2, q:"In a meeting, the client says, “I don’t like the font.” What is the best first response?", options:[
     {t:"“What does it make you think of?”", ok:true, why:"Find the problem behind the comment."},
     {t:"“It’s the correct font.”", why:"Defending stops the conversation."},
     {t:"Change it on the spot, choosing whatever font the client happens to mention first", why:"First understand the problem."},
     {t:"Move on without answering", why:"The concern needs an answer."}
   ]},
   {id:"d1u14-q42", lesson:"d1u14-l7", level:3, q:"Hana can’t meet her client and sends a written walkthrough. Which ending will get a decision?", options:[
     {t:"“Please choose A or B by Friday, May 7.”", ok:true, why:"It makes a clear request and gives a date."},
     {t:"“Thoughts?”", why:"It is too open: it asks no clear question and gives no date."},
     {t:"“I hope you like it!”", why:"There is no request or date in it."},
     {t:"“Let me know if you have any feedback at all, whenever you have time.”", why:"It asks for no decision and gives no date."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u14-q43", lesson:"d1u14-l8", level:1, q:"Which date format sorts correctly in file names?", options:[
     {t:"2027-09-21", ok:true, why:"This is ISO 8601: year, month, day."},
     {t:"21-09-2027", why:"It sorts by day first."},
     {t:"09-21-2027", why:"It sorts by month first, before the year."},
     {t:"Sept 21, 2027, written out with the month name", why:"Month names don’t sort in order."}
   ]},
   {id:"d1u14-q44", lesson:"d1u14-l8", level:2, q:"Ana makes six changes in one version, and the design gets worse. What would have helped?", options:[
     {t:"One main change per version, so she could see which change hurt", ok:true, why:"Then comparing versions shows each change’s effect."},
     {t:"Naming the file “final”", why:"Names don’t show which change hurt."},
     {t:"Saving less often", why:"She needs more meaningful versions, not fewer."},
     {t:"Deleting all the earlier versions so that the folder is tidier and easier to read", why:"Then she can’t go back."}
   ]},
   {id:"d1u14-q45", lesson:"d1u14-l8", level:1, q:"What is a changelog?", options:[
     {t:"A list of versions with what changed and why", ok:true, why:"The why is what you forget later."},
     {t:"The list of comments from a critique", why:"That is a feedback log."},
     {t:"An app’s automatic backup that is stored safely in the cloud", why:"A changelog is written by you."},
     {t:"The list of files in a folder", why:"It records changes and reasons."}
   ]},
   {id:"d1u14-q46", lesson:"d1u14-l8", level:2, q:"In the Design Lab, Oluwaseun has made 14 versions of one task. What happens to the oldest?", options:[
     {t:"The lab keeps the 10 latest plus the ★ best, so older ones are removed", ok:true, why:"Mark your best and export what matters."},
     {t:"All 14 are kept forever", why:"The lab keeps 10 latest plus the best."},
     {t:"They move to another device", why:"Versions stay on this device."},
     {t:"They are sent to the teacher for checking and kept in an online account", why:"Work stays on the device."}
   ]},
   {id:"d1u14-q47", lesson:"d1u14-l8", level:2, q:"Why is version history not the same as a backup?", options:[
     {t:"It is often stored with the original, so both can be lost together", ok:true, why:"Keep a second copy elsewhere."},
     {t:"Version history only keeps one version", why:"It usually keeps many."},
     {t:"Backups can’t store images", why:"Backups can store any kind of file."},
     {t:"They are the same thing, so it doesn’t matter which one you use for important work", why:"They protect against different things."}
   ]},
   {id:"d1u14-q48", lesson:"d1u14-l8", level:3, q:"Three teammates email the same menu file back and forth with their changes. Two changes get lost. What would prevent this?", options:[
     {t:"One shared working file as the source of truth, and saying who is editing", ok:true, why:"Copies by email drift apart."},
     {t:"Emailing more often", why:"It makes more copies and more confusion."},
     {t:"Adding “final” to the file name", why:"Names don’t merge changes."},
     {t:"Each person keeping their own version and choosing the best one at the very end", why:"Changes would still be lost."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u14-q49", lesson:"d1u14-l9", level:1, q:"Where did participatory design begin?", options:[
     {t:"In Scandinavia in the 1970s, in work with trade unions", ok:true, why:"Workers were to have a say in the tools that changed their jobs."},
     {t:"At a design school in the United States in the 2010s", why:"It is much older."},
     {t:"In advertising agencies", why:"It grew from workplace democracy."},
     {t:"In the Bauhaus school in Germany during the 1920s", why:"The Bauhaus was not the origin of participatory design."}
   ]},
   {id:"d1u14-q50", lesson:"d1u14-l9", level:2, q:"A council shows residents three finished park signs and asks them to vote. It calls this “co-design”. Is that accurate?", options:[
     {t:"No: voting on finished options is consulting", ok:true, why:"Co-design shares the making and the decisions."},
     {t:"Yes: any public involvement is co-design", why:"The ladder has different levels."},
     {t:"Yes, if more than 100 people vote", why:"Numbers don’t change the level."},
     {t:"No: it is community-led design, because the residents had the final say in the vote", why:"The council made the options and decides."}
   ]},
   {id:"d1u14-q51", lesson:"d1u14-l9", level:1, q:"What is lived experience?", options:[
     {t:"Knowledge from living with a situation yourself", ok:true, why:"It does not come from studying it."},
     {t:"Years of work as a designer", why:"That is professional experience."},
     {t:"Knowledge collected in a survey of many people", why:"That is research data, not living with the situation."},
     {t:"Experience gained from reading many books and research papers on a topic", why:"That is studied knowledge."}
   ]},
   {id:"d1u14-q52", lesson:"d1u14-l9", level:2, q:"In the UTOPIA project, what did researchers and graphic workers use to try future tools?", options:[
     {t:"Cardboard and wooden mock-ups, and paper menus", ok:true, why:"Low-tech mock-ups made future tools something to handle."},
     {t:"Early touch-screen tablets", why:"The real tools didn’t exist yet, so they used low-tech mock-ups."},
     {t:"Finished computers bought from a large company and installed in the newspaper", why:"The tools didn’t exist yet."},
     {t:"Surveys only", why:"They built and handled mock-ups."}
   ]},
   {id:"d1u14-q53", lesson:"d1u14-l9", level:2, q:"Which is a fair participant incentive for a 45-minute session?", options:[
     {t:"Something people value, agreed in advance, such as a voucher, food or a fee", ok:true, why:"People give time; thank them properly."},
     {t:"Nothing; people should be happy to help", why:"Taking without giving is a risk to avoid."},
     {t:"A promise that their ideas will definitely be used, whatever the client decides later", why:"That over-promises."},
     {t:"Their name printed on the poster without asking", why:"Credit needs consent."}
   ]},
   {id:"d1u14-q54", lesson:"d1u14-l9", level:3, q:"Oluwaseun invites the same two community members to every project as “the community voice”. What is the risk?", options:[
     {t:"Tokenism and tiring the same people, while other voices are missed", ok:true, why:"Invite more widely and share real decisions."},
     {t:"No risk; they know the process", why:"Two people can’t speak for a whole community."},
     {t:"The sessions will be too short", why:"Length isn’t the issue."},
     {t:"They will become professional designers and stop being part of the community at all", why:"That is not the main risk."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u14-q55", lesson:"d1u14-l10", level:1, q:"What does a critique facilitator do?", options:[
     {t:"Keeps time and keeps each step to its kind of comment", ok:true, why:"The facilitator also helps people ask neutral questions."},
     {t:"Decides what the designer must change", why:"The designer decides."},
     {t:"Presents the design", why:"The designer presents, and the facilitator runs the session."},
     {t:"Gives the most opinions, because the facilitator usually knows the most about design", why:"The facilitator steers, not judges."}
   ]},
   {id:"d1u14-q56", lesson:"d1u14-l10", level:2, q:"Ji-woo works alone and has just finished a poster. Which first step gives the freshest eyes?", options:[
     {t:"Wait a night before critiquing it", ok:true, why:"Time lets you see it more like a stranger."},
     {t:"Critique it immediately", why:"You still know it too well."},
     {t:"Zoom in to 400%", why:"That puts details before the big picture."},
     {t:"Ask a friend right away whether they like it", why:"A quick “like” says little about the brief, and you still know the poster too well."}
   ]},
   {id:"d1u14-q57", lesson:"d1u14-l10", level:1, q:"What is a time-box in a critique?", options:[
     {t:"A fixed number of minutes for one step", ok:true, why:"It keeps the session on time and fair."},
     {t:"A box for collecting written notes", why:"A time-box is a fixed amount of time for each step, not a box for notes."},
     {t:"A timer that stops the designer from speaking at all during the whole session", why:"The designer speaks in some steps."},
     {t:"The total length of the project", why:"It is for one step."}
   ]},
   {id:"d1u14-q58", lesson:"d1u14-l10", level:2, q:"Why mirror a design or look at it in gray during a self-critique?", options:[
     {t:"New views make balance and hierarchy problems easier to see", ok:true, why:"They help you see like a stranger."},
     {t:"Because the final will be printed in gray and mirrored", why:"It won’t; it is a checking trick."},
     {t:"To make the colors brighter", why:"That is not the purpose: it helps you see the design with fresh eyes."},
     {t:"Because these are rules in every design school’s critique guide around the world", why:"They are tools, not rules."}
   ]},
   {id:"d1u14-q59", lesson:"d1u14-l10", level:2, q:"In step 1, a responder says, “The title should be blue.” What should the facilitator say?", options:[
     {t:"“Hold that for step 4, or can you make it a question for now?”", ok:true, why:"Each step has its own kind of comment."},
     {t:"“Good idea, let’s change it.”", why:"The designer decides, after the critique."},
     {t:"“Let’s vote now on whether the title should be blue.”", why:"A vote skips the steps, and the designer decides."},
     {t:"Nothing at all; any comment is welcome in any step, and the format is only a suggestion", why:"Then the format stops working."}
   ]},
   {id:"d1u14-q60", lesson:"d1u14-l12", level:3, q:"After the critique, Rafael has twelve comments. Which plan is best?", options:[
     {t:"Log all twelve, choose up to three “act” changes, and save a version after each", ok:true, why:"A few changes per round keep the effect of each one visible."},
     {t:"Act on all twelve at once", why:"Effects would hide each other."},
     {t:"Act only on comments from his friends", why:"Choose by the brief and patterns."},
     {t:"Ignore them all and keep the design exactly as it was before the critique took place", why:"Then the critique was wasted."}
   ]},
   {id:"d1u14-q67", lesson:"d1u14-l10", level:2, q:"What belongs on a one-page critique sheet?", options:[
     {t:"The goal, the steps with their minutes, the designer’s questions and the ground rules", ok:true, why:"It holds everything the group needs to stay on track."},
     {t:"Every comment from the last critique", why:"That belongs in the feedback log."},
     {t:"The designer’s answers to every possible criticism, prepared in advance so nobody can argue", why:"A critique is for listening, not defending."},
     {t:"Only the poster, with no words", why:"The group then has no steps or questions to follow."}
   ]},
   {id:"d1u14-q68", lesson:"d1u14-l12", level:1, q:"In the final round, how many changes go into one saved version?", options:[
     {t:"One main change, with a name that says what changed", ok:true, why:"Then you can see what each change did."},
     {t:"All of them", why:"Then the changes hide each other."},
     {t:"As many as you can make in an hour", why:"Time isn’t the rule; one change is."},
     {t:"None: save only the very last version, so the list of saved versions stays short and tidy", why:"Then you can’t go back if a change goes wrong."}
   ]},
   {id:"d1u14-q69", lesson:"d1u14-l12", level:2, q:"Your log has three “act” changes: a wrong website address, a headline people see last, and a symbol that is a little too large. In which order should you make them?", options:[
     {t:"Website address, then headline, then symbol", ok:true, why:"The order is mistakes, then hierarchy, then details."},
     {t:"Symbol, then headline, then website address", why:"Details come last, not first."},
     {t:"Headline, then symbol, then website address", why:"The mistake should come first."},
     {t:"All at once in one version, so the comparison with the start shows everything together", why:"Then you can’t see what each change did."}
   ]},
   {id:"d1u14-q70", lesson:"d1u14-l12", level:2, q:"Why not add a new idea at the final stage?", options:[
     {t:"It hasn’t had any feedback, so it may bring new problems", ok:true, why:"Save it for the next round."},
     {t:"New ideas are never good", why:"Many are good, but they need testing."},
     {t:"The lab doesn’t allow changes after ★ best", why:"It does; the reason is the missing feedback."},
     {t:"Because clients always reject anything they didn’t see at the first meeting", why:"That isn’t a rule."}
   ]},
   {id:"d1u14-q71", lesson:"d1u14-l12", level:1, q:"What does a five-second test show?", options:[
     {t:"What a fresh viewer notices and remembers first", ok:true, why:"It checks the hierarchy with a real person."},
     {t:"Whether all text passes contrast", why:"The lab’s contrast check does that."},
     {t:"Whether the dates are correct", why:"Proofreading does that."},
     {t:"How long it takes to print the poster at a copy shop", why:"It isn’t about printing."}
   ]},
   {id:"d1u14-q72", lesson:"d1u14-l12", level:3, q:"Your final poster meets every rubric point, but in a five-second test a neighbor remembers only the photo. What is the best next step?", options:[
     {t:"Log it as a “test” item, try a version where the headline leads, and test again", ok:true, why:"One person’s result is worth testing, not ignoring."},
     {t:"Ignore it, since the rubric is met", why:"The rubric doesn’t replace real viewers."},
     {t:"Remove the photo and all the color", why:"That is too big a change from one comment."},
     {t:"Ask the neighbor to look again for longer, until they notice the headline", why:"People passing a poster won’t look longer."}
   ]}
  ]
});

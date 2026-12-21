/* Tracks and electives. "open" lists units that exist; "soon" says which build pass brings the rest. */
ICA.addTrack({id:"t1", n:1, name:"Digital Foundations", icon:"💻", cls:"t1", blurb:"How computers, files and the internet work, everyday software, and staying safe online.", basis:"EU DigComp 3.0 · CompTIA Tech+ (FC0-U71) · Microsoft Office Specialist skills"});
ICA.addTrack({id:"t2", n:2, name:"Making with Code", icon:"🧩", cls:"t2", blurb:"The web, HTML, CSS, JavaScript, the command line, Git, publishing and Python.", basis:"MIT Missing Semester (2026) · Software Carpentry · CompTIA Tech+"});
ICA.addTrack({id:"t3", tip:"Units 5–8 (statistics) are useful before Research Skills.", n:3, name:"Data Literacy", icon:"📊", cls:"t3", blurb:"Reading charts and tables, basic statistics, tidy data, R and SQL.", basis:"Data Carpentry Social Sciences lessons · OpenStax Introductory Statistics · Wilke’s Fundamentals of Data Visualization · CompTIA Tech+ data fundamentals"});
ICA.addTrack({id:"t4", tip:"Data Literacy Units 5–7 help with Units 3 and 8.", n:4, name:"Research Skills", icon:"🔎", cls:"t4", blurb:"Finding and reading research, reference managers, methods, ethics and academic writing.", basis:"ACRL Framework for Information Literacy · open textbooks by Bhattacherjee and Hurst · OpenStax Writing Guide · APA, MLA and Chicago style guides"});
ICA.addTrack({id:"e1", tip:"Academic Japanese (Units 5–8) assumes about JLPT N3; Japanese Foundations takes you there.", n:5, name:"Academic Language", icon:"✍️", cls:"", elective:true, blurb:"Reading, writing and presenting in academic English and academic Japanese.", basis:"BALEAP Can Do Framework for EAP · Academic Phrasebank · Agency for Cultural Affairs guidance on keigo and written Japanese · university academic Japanese courses"});
ICA.addTrack({id:"e3", tip:"Starts from zero; you can begin at N5, N4 or N3 in setup.", n:7, name:"Japanese Foundations", icon:"🗾", cls:"t1", elective:true, blurb:"Japanese from the first kana to JLPT N3: grammar, vocabulary, kanji and reading, with a Kanji Lab for daily review.", basis:"Commonly used JLPT N5–N3 study lists (the JLPT has published no official lists since 2010) · KANJIDIC and JMdict (EDRDG) · university and textbook syllabi"});
ICA.addTrack({id:"e2", n:6, groups:[{from:1,to:4,name:"Sociology"},{from:5,to:8,name:"Geography"},{from:9,to:12,name:"History"},{from:13,to:16,name:"Economics"},{from:17,to:20,name:"Political Science"},{from:21,to:24,name:"International Relations"}], name:"Social Science Primers", icon:"🌏", cls:"t4", elective:true, blurb:"Short introductions to sociology, geography, history, economics, political science and International Relations.", basis:"OpenStax Introduction to Sociology 3e · Introduction to Human Geography (University of North Georgia Press) · OpenStax World History · OpenStax Principles of Economics 3e · OpenStax Introduction to Political Science · E-International Relations textbooks · introductory university courses"});
ICA.addTrack({id:"e4", tip:"Easier after the Social Science Primers, especially International Relations (Units 21–24).", n:8, groups:[{from:1,to:4,name:"Foundations"},{from:5,to:8,name:"Culture, society and media"},{from:9,to:13,name:"Global governance"},{from:14,to:18,name:"Economy and development"},{from:19,to:22,name:"Migration Studies"},{from:23,to:27,name:"Japan and the regions"}], name:"International Studies", icon:"🗺️", cls:"t2", elective:true, blurb:"Global political history, IR theory, research methods, Japan and the Asia-Pacific, culture, society and media, global governance, development, and migration.", basis:"Topics typical of graduate programs in international relations and international studies · E-International Relations · OpenStax · IMISCOE Introduction to Migration Studies · primary sources"});
ICA.addTrack({id:"e5", tip:"From about B1 up. Also useful if you explain English to others.", n:9, name:"How English Works", icon:"🔤", cls:"t3", elective:true, blurb:"The sounds, words and grammar of English, and how to explain them.", basis:"Modern descriptive grammars · Essentials of Linguistics (2nd ed.) · English Profile · learner dictionaries and corpora"});
ICA.addTrack({id:"e6", tip:"From about B1 up.", n:10, name:"World Englishes", icon:"💬", cls:"t3", elective:true, blurb:"Varieties of English around the world: their history, sounds, grammar and vocabulary.", basis:"eWAVE 3.0 (CC BY 3.0) · Speech Accent Archive (CC BY-NC-SA 4.0) · Essentials of Linguistics (2nd ed.) · Kachru, Schneider, Jenkins (cited, not copied)"});
/* Articulation (speaking and communication): live since v179, in the group "Expression".
   Practice happens in the Speaking Lab (labs/speaking.html; lesson links {lab:"speak", task:"…", …}). */
ICA.addTrack({id:"a1", n:11, name:"Articulation", icon:"🗣️", cls:"a1", elective:true, blurb:"Listening, voice and clear speech, body language, conversation and hard talks, planning and giving talks, explaining, persuasion, argument and debate, stories and nerves, speaking at work and online, and a final speaking portfolio.", basis:"University public speaking and communication courses (NCA Learning Outcomes in Communication) · Toastmasters Pathways core competencies",});
/* Visual Design, in the group "Expression". Practice happens in the Design Lab
   (labs/design.html; lesson links {lab:"design", tool:"…", task:"…", …}). */
ICA.addTrack({id:"d1", n:12, name:"Visual Design", icon:"🎨", cls:"d1", elective:true, blurb:"How visual communication works: seeing like a designer, color, type, layout, images, icons and information graphics, identity, print, screens, motion and a final portfolio.", basis:"CMU OLI Visual Design · Graphic Design and Print Production Fundamentals (BCcampus) · Digital Foundations · Practical Typography"});
/* Writing Craft, in the group "Expression". Practice happens in the Writing Lab
   (labs/write.html; lesson links {lab:"write", tool:"…", task:"…", …}). */
ICA.addTrack({id:"w1", n:13, name:"Writing Craft", icon:"🖋️", cls:"w1", elective:true, blurb:"Clear, strong writing for real life: sentences, words, paragraphs and structure; revising; emails, instructions, summaries, persuasion and writing for screens; then personal essays, fiction and poetry, and a final portfolio.", basis:"Federal Plain Language Guidelines · Writing for Success · open writing and creative-writing textbooks"});

/* Subject groups: the one list every page uses (setup, the desk, Quests, Reader, Labs, Codex, Arcade).
   Order owner-approved 10 Dec 2026. A track missing from every group still shows, in a last group "More". */
ICA.GROUPS = [
  {id:"tech",  label:"Tech",         tracks:["t1","t2","t3"]},
  {id:"lang",  label:"Languages",    tracks:["e5","e6","e3"]},
  {id:"expr",  label:"Expression",   tracks:["w1","a1","d1"]},
  {id:"study", label:"Study skills", tracks:["e1","t4"]},
  {id:"world", label:"World",        tracks:["e2","e4"]}
];
/* the group a track belongs to ("more" if none) */
ICA.groupOf = function(id){ for (var i = 0; i < ICA.GROUPS.length; i++) if (ICA.GROUPS[i].tracks.indexOf(id) > -1) return ICA.GROUPS[i]; return {id:"more", label:"More", tracks:[]}; };
/* the groups with their tracks that exist (or only those in "ids"), in group order, plus "More" for the rest; empty groups left out */
ICA.trackGroups = function(ids){
  var all = Object.keys(ICA.tracks || {}).sort(function(a, b){ return ICA.tracks[a].n - ICA.tracks[b].n; }), want = ids || all, placed = {};
  var out = ICA.GROUPS.map(function(g){ var ts = g.tracks.filter(function(t){ return ICA.tracks[t] && want.indexOf(t) > -1; }); ts.forEach(function(t){ placed[t] = 1; }); return {id:g.id, label:g.label, tracks:ts}; });
  out.push({id:"more", label:"More", tracks:all.filter(function(t){ return !placed[t] && want.indexOf(t) > -1; })});
  return out.filter(function(g){ return g.tracks.length; });
};
/* every track id in group order (tracks in "More" last) */
ICA.trackOrder = function(){ var o = []; ICA.trackGroups().forEach(function(g){ o = o.concat(g.tracks); }); return o; };

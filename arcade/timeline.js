/* IT CHICK Academy · Which Came First? (Arcade, retro games). A Tetris-style timeline game.
   A row of events runs across the bottom, oldest on the left. One event block falls at a time: a short label and a
   pixel icon, with a one-line hint (its date stays hidden). Steer it over the gap where it belongs, between which two
   events?, and drop it. Right: it locks in with a chime. Wrong: it cracks, shows its real date ("1377: before
   Gutenberg Bible") and slides into the right place; in Time Attack and Endless that also costs a heart. A full row
   clears like a Tetris line, and a perfect row (no slips) scores a combo.
   The events live in data/arcade-timeline.js, in six decks tied to courses: Big picture (writing to the web, every
   continent), Design history (Visual Design, Unit 2), How English grew (How English Works), Computing (Digital
   Foundations, Making with Code), World institutions (Social Science Primers, International Studies) and Data and
   charts (Data Literacy). A row takes its events from one deck, all at least 10 years apart (100 before 500 CE).
   A standard game is 3 stages of 2 rows (about 2–3 minutes): rows of 4, then 5, then 6. Mixed (the default deck
   choice) plays one row from each deck, Big picture first.
   Modes (arcade.modes.timeline): Normal (no clock, no hearts; a wrong drop shows the date and slots in), Time Attack
   (150 seconds, 3 hearts, faster blocks), Endless (rows keep coming, faster; 3 hearts; a perfect row gives one back).
   Boards: arcade.boards["timeline.<mode>"]. Tuning: TUNE below. Test: tools/check_timeline.py. */
(function(root){
"use strict";
var DATA = (root && root.TIMELINE) || (typeof require !== "undefined" ? require("../data/arcade-timeline.js") : null);

/* =====================================================================
   CORE: rows and the game plan (no DOM; tools/check_timeline.py loads it in node)
   ===================================================================== */
var CORE = (function(){
  var EV = DATA.EVENTS, DECKS = DATA.DECKS, BY = {}, DK = {};
  EV.forEach(function(e){ BY[e.id] = e; });
  DECKS.forEach(function(d){ DK[d.id] = d; });
  var DECK_IDS = DECKS.map(function(d){ return d.id; });
  var STAGES = [null,
    {n: 4, name: "ROWS OF FOUR", text: "Drop each event into its place in time. Dates show once it lands."},
    {n: 5, name: "ROWS OF FIVE", text: "More gaps now. Use the dates already in the row to decide."},
    {n: 6, name: "ROWS OF SIX", text: "The last stage. Before or after? Read the hint, then commit!"}];
  var ROWS_PER_STAGE = 2;
  function shuffle(rng, a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fits(e, chosen){ for (var i = 0; i < chosen.length; i++) if (!DATA.apart(e, chosen[i])) return false; return true; }
  /* n events of one deck, pairwise far enough apart; events in avoid are used only when nothing else fits */
  /* prefers events a lesson teaches (most tries), tiles with different icons, and events not in avoid */
  function pickRow(rng, deck, n, avoid, extra){
    var pool = EV.filter(function(e){ return e.d === deck; }).concat(extra || []), best = null;
    for (var t = 0; t < 160; t++){
      var a = shuffle(rng, pool.slice()), fresh = a.filter(function(e){ return avoid.indexOf(e.id) < 0; }), old = a.filter(function(e){ return avoid.indexOf(e.id) > -1; });
      if (t < 60){ var taught = function(e){ return e.l && e.d === deck ? 0 : 1; }; fresh.sort(function(x, y){ return taught(x) - taught(y); }); }
      var order = t < 120 ? fresh.concat(old) : a, ch = [], icons = {};
      for (var pass = 0; pass < 2; pass++)
        for (var i = 0; i < order.length && ch.length < n; i++){ var e = order[i]; if (ch.indexOf(e) > -1 || (pass === 0 && icons[e.ic])) continue; if (fits(e, ch)){ ch.push(e); icons[e.ic] = 1; } }
      if (ch.length === n){ var dup = n - Object.keys(icons).length, stale = ch.filter(function(e){ return avoid.indexOf(e.id) > -1; }).length, sc = stale * 3 + dup;
        if (!sc) return ch; if (!best || sc < best.s) best = {ch: ch, s: sc}; }
    }
    return best ? best.ch : null;
  }
  /* a row: one event is already placed (the anchor, with its date), the others fall in a random order */
  function makeRow(rng, deck, n, stage, avoid){
    var evs = pickRow(rng, deck, n, avoid || []) || pickRow(rng, deck, n, avoid || [], EV.filter(function(e){ return e.d === "big"; }));
    var sorted = evs.slice().sort(function(a, b){ return a.y - b.y; });
    /* the anchor sits in the middle of the time span more often than at an end, so early drops have two real sides */
    var ai = n > 2 ? 1 + Math.floor(rng() * (n - 2)) : 0, anchor = sorted[ai];
    return {deck: deck, n: n, stage: stage, anchor: anchor, queue: shuffle(rng, evs.filter(function(e){ return e !== anchor; })), ids: evs.map(function(e){ return e.id; })};
  }
  function deckOrder(rng, choice){
    if (choice && DK[choice]) return [choice, choice, choice, choice, choice, choice];
    return ["big"].concat(shuffle(rng, DECK_IDS.filter(function(d){ return d !== "big"; })));
  }
  /* the standard game: 6 rows (2 a stage); avoid = event ids from the last games, used again only when needed */
  function standard(rng, choice, avoid){
    var decks = deckOrder(rng, choice), rows = [], seen = (avoid || []).slice();
    for (var i = 0; i < 3 * ROWS_PER_STAGE; i++){
      var st = Math.floor(i / ROWS_PER_STAGE) + 1, r = makeRow(rng, decks[i], STAGES[st].n, st, seen);
      rows.push(r); seen = r.ids.concat(seen);
    }
    return rows;
  }
  /* Endless: rows of 4, 4, 5, 5, then 6 for ever; the decks take turns (or the one chosen); no event again for a while */
  /* Endless: rows of 4, 4, 5, 5, then 6 for ever; every deck once (Big picture first) before any deck comes back */
  function endlessRow(rng, k, choice, recent, bag){
    var n = k < 2 ? 4 : k < 4 ? 5 : 6, st = Math.min(3, Math.floor(k / 2) + 1), deck;
    if (DK[choice]) deck = choice;
    else { if (!bag.length){ var b = shuffle(rng, DECK_IDS.slice()); if (k === 0){ b.splice(b.indexOf("big"), 1); b.unshift("big"); } bag.push.apply(bag, b); } deck = bag.shift(); }
    return makeRow(rng, deck, n, st, recent);
  }
  /* where an event belongs in a sorted row: the number of events before it */
  function slot(placed, e){ var i = 0; while (i < placed.length && placed[i].y < e.y) i++; return i; }
  /* a short date for under a tile: an exact year, a short range, or c. + the middle */
  /* (BCE is shortened to BC here to fit between the tiles; the full date, yl, shows when a block lands and on the results) */
  function yr(v){ v = Math.round(v); return v < 0 ? (-v) + "BC" : String(v); }
  function shortYear(e){
    if (e.lo === e.hi) return yr(e.lo);
    if (/^c\. \d{3,4}$/.test(e.yl)) return e.yl.replace(" ", "");
    if (e.lo >= 1000 && e.hi - e.lo <= 9 && Math.floor(e.lo / 100) === Math.floor(e.hi / 100)) return e.lo + "-" + String(e.hi).slice(2);
    var mid = (e.lo + e.hi) / 2, r = yr(Math.abs(mid) >= 1000 ? Math.round(mid / 50) * 50 : Math.round(mid / 10) * 10);
    return mid < 0 ? r : "c." + r;
  }
  /* the lessons the notes link to (site/data, Dec 2026) */
  var LESSONS = {"d1u2-l1": "A short history of graphic design: Writing, printing and the poster", "d1u2-l2": "A short history of graphic design: Arts and Crafts, Art Nouveau", "d1u2-l3": "A short history of graphic design: Bauhaus and modernism", "d1u2-l4": "A short history of graphic design: Swiss Style and the grid", "d1u2-l5": "A short history of graphic design: Traditions around the world: letters, pattern and symbol", "d1u2-l6": "A short history of graphic design: Traditions around the world: posters and print", "d1u2-l8": "A short history of graphic design: The computer and the web", "d1u2-l9": "A short history of graphic design: Today: screens, systems and inclusion", "e2u1-l2": "Thinking sociologically: Why sociology began", "e2u1-l6": "Thinking sociologically: Durkheim, Weber, Du Bois: two ways of knowing", "e2u5-l7": "What International Relations studies: Sovereignty, and the story of 1648", "e2u5-l9": "What International Relations studies: Many actors besides states", "e2u7-l1": "Cooperation, law and the global economy: The United Nations: a club with a rulebook", "e2u7-l10": "Cooperation, law and the global economy: Money across borders: the IMF, the World Bank and debt crises", "e2u7-l3": "Cooperation, law and the global economy: International law: where the rules come from", "e2u7-l4": "Cooperation, law and the global economy: Human rights: from a declaration to treaties and courts", "e2u7-l5": "Cooperation, law and the global economy: Trade: why countries trade, and the rules they made", "e2u7-l7": "Cooperation, law and the global economy: Regional organizations around the world", "e4u1-l11": "Global political history since 1900: The Third World project: from Bandung to a new economic order", "e4u1-l4": "Global political history since 1900: Decolonization: paths to independence, 1945–1975", "e4u1-l7": "Global political history since 1900: The League of Nations and the road to war, 1920–1939", "e4u11-l1": "Human rights in global politics: Where human rights come from", "e4u11-l2": "Human rights in global politics: The UN human rights machinery and regional systems", "e4u15-l1": "International political economy: trade, money and finance: IPE as a field: traditions, power and hegemony", "e4u16-l1": "Environment and climate governance: Ideas: commons, sustainability, the Anthropocene and justice", "e4u16-l2": "Environment and climate governance: The climate regime: from Rio to Paris, and the IPCC", "e4u16-l4": "Environment and climate governance: Beyond climate: ozone, biodiversity, oceans and plastics", "e4u17-l1": "The SDGs and the politics of global development: From the MDGs to the SDGs: how the 2030 Agenda was made", "e4u9-l1": "International organizations in depth: Why states create international organizations", "e4u9-l3": "International organizations in depth: The UN system in practice", "e5u1-l2": "Rules, usage and myths: How dictionaries decide what’s right", "e5u1-l3": "Rules, usage and myths: Five famous myths, with the evidence", "e5u1-l4": "Rules, usage and myths: Real rules, style choices and house style", "e5u1-l5": "Rules, usage and myths: One English, many Englishes", "e5u11-l1": "Spelling, punctuation and style: Why English spelling is irregular", "e5u5-l5": "Vocabulary in use: Loanwords and false friends", "t1u1-l1": "How computers work: What a computer is", "t1u1-l2": "How computers work: The processor and memory", "t1u1-l3": "How computers work: Bits and bytes", "t1u1-l4": "How computers work: Operating systems", "t1u11-l1": "Email, calendars and working together: Emails that get answered", "t1u4-l1": "Networks and the internet: Networks, the internet and packets", "t1u4-l4": "Networks and the internet: How the web works: requests and responses", "t2u1-l1": "How websites work: A web page is a set of files", "t2u1-l2": "How websites work: HTML, CSS and JavaScript", "t2u11-l1": "Thinking in algorithms: From a task to steps", "t2u3-l1": "Styling with CSS: Your first CSS rule", "t2u4-l1": "First steps in JavaScript: Meet JavaScript: your first lines", "t2u7-l1": "Git and GitHub: What version control is", "t2u8-l1": "Python basics: Meet Python", "t3u1-l10": "Reading numbers critically: The base rate changes everything", "t3u1-l7": "Reading numbers critically: Rates: fair comparisons between groups", "t3u10-l4": "Open data, FAIR and data ethics: Packaging your data the FAIR way", "t3u10-l5": "Open data, FAIR and data ethics: Data ethics: who counts and who is counted", "t3u2-l1": "Tidy data in spreadsheets: One row = one what?", "t3u4-l1": "Charts that tell the truth: What the eye reads best", "t3u4-l5": "Charts that tell the truth: Titles and notes that say the point", "t3u4-l6": "Charts that tell the truth: Parts of a whole: when a pie works", "t3u4-l8": "Charts that tell the truth: Lines, scatterplots and small multiples", "t3u5-l1": "Describing data: Seeing a distribution: dot plots and frequency tables", "t3u5-l11": "Describing data: When r misleads: curves, outliers and causes", "t3u5-l8": "Describing data: Five-number summaries and boxplots", "t3u6-l1": "Samples, uncertainty and inference: Sampling distributions and the standard error", "t3u6-l3": "Samples, uncertainty and inference: Hypothesis tests and p-values: a test by shuffling", "t3u6-l8": "Samples, uncertainty and inference: The two-sample t-test: from t to p", "t3u9-l1": "Databases and SQL: What a database is"};
  return {EV: EV, DECKS: DECKS, BY: BY, DK: DK, DECK_IDS: DECK_IDS, STAGES: STAGES, ROWS_PER_STAGE: ROWS_PER_STAGE, LESSONS: LESSONS,
    shuffle: shuffle, pickRow: pickRow, makeRow: makeRow, standard: standard, endlessRow: endlessRow, slot: slot, shortYear: shortYear, apart: DATA.apart};
})();
if (typeof module !== "undefined" && module.exports) module.exports = CORE;
if (!root || !root.document) return;

/* =====================================================================
   GAME
   ===================================================================== */
var R = root.Retro, AFX = root.ArcadeFX, P = R.PAL, ICA = root.ICA;
var TUNE = {
  fall:      {normal: 16, timeattack: 11, endless: 13},  /* seconds for a block to fall from the card to the row */
  endlessFaster: .3, endlessMin: 8,                      /* Endless: each row is this much quicker, never under 8 s (time to read label and hint) */
  lives: 3, maxLives: 5,                                 /* Time Attack and Endless; Endless: a perfect row gives one back */
  clock: 210, rightSecs: 2,                              /* Time Attack: seconds for the 6 rows (the clock stops while a block is judged); a right drop adds 2 s */
  okSecs: .9, wrongSecs: 2.4, clearSecs: 2.2, stageSecs: 2.8, readySecs: 1.6, introSecs: 1.1, endSecs: 1.8,
  pts: {right: 100, speed: 100, streak: 25, row: 200, perfect: 300}
};
var W = 160, H = 240, HUD = 11, CY = 12, CH = 48, FY0 = 74, ROWY = 148, TS = 18, BAR = 219, X0 = 5, XW = 150, LAND = ROWY - 24;
var MODES = [["normal", "Normal", "No clock, no hearts. A wrong drop shows the real date, then slides into place."],
  ["timeattack", "Time Attack", "210 seconds for 6 rows, faster blocks, +2 s for each right drop. 3 hearts: a wrong drop costs one. Time left is bonus."],
  ["endless", "Endless", "Rows keep coming, faster each time. 3 hearts; a perfect row gives one back."]];
var BOARD = {normal: "timeline.normal", timeattack: "timeline.timeattack", endless: "timeline.endless"};
var RM = R.reduced();

var app, cv, scr, screen, g, inp, loop, live, thumb, dropBtn, SP = {};
var G = null, paused = false, state = "title", demo = null, title = {t: 0}, afterDemo = null;

function store(){ return ICA.load(); }
function cfg(){ var a = store().arcade; a.timeline = a.timeline || {}; return a.timeline; }
function modeOf(){ var m = (store().arcade.modes || {}).timeline; return BOARD[m] ? m : "normal"; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes.timeline = m; ICA.save(); }
function deckOf(){ var d = cfg().deck; return CORE.DK[d] ? d : "mixed"; }
function crtOn(){ var c = cfg(); return c.crt == null ? !RM : !!c.crt; }
function mugiTop(key){ return (AFX.MUGI && AFX.MUGI[key]) || 99999; }
function esc(s){ return ICA.esc ? ICA.esc(s) : String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
function say(t){ if (!live) return; live.textContent = ""; setTimeout(function(){ live.textContent = t; }, 30); }

/* ---------- text: the shell's bitmap font; accents and ʻokina are drawn plain (the font has no accents) ---------- */
var PL = {};
function plain(s){ s = String(s); if (PL[s]) return PL[s]; var o = s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s; o = o.replace(/[ʻʼ‘’]/g, "'"); return (PL[s] = o); }
function txt(s, x, y, col, o){ return R.text(g, plain(s), x, y, col, o); }
function meas(s){ return R.measure(plain(s), 1); }
function wrap(s, w){ return R.wrap(plain(s), w, 1); }
function fit(s, w){ s = plain(s); if (R.measure(s, 1) <= w) return s; while (s.length > 1 && R.measure(s + "...", 1) > w) s = s.slice(0, -1); return s.replace(/[\s,:]+$/, "") + "..."; }

/* ---------- icons: 12 x 12, # cream, + gold, * teal, - pink, o orange, s stone ---------- */
var ICONS = {
  tab:   ["............", ".oooooooooo.", ".o++++++++o.", ".o+o+oo+o+o.", ".o++++++++o.", ".o+oo+o+o+o.", ".o++++++++o.", ".o+o+o+oo+o.", ".o++++++++o.", ".oooooooooo.", "............", "............"],
  law:   ["......+.....", ".....+++....", "..++++++++..", "..##.##.##..", "..##.##.##..", "..##.##.##..", "..##.##.##..", "..##.##.##..", "..##.##.##..", ".##########.", "++++++++++++", "............"],
  type:  ["............", "..########..", "..#......#..", "..#..++..#..", "..#.+..+.#..", "..#.++++.#..", "..#.+..+.#..", "..#.+..+.#..", "..#......#..", "..########..", "............", "............"],
  paper: ["............", "..#######...", "..#.....##..", "..#.sss..#..", "..#......#..", "..#.ssss.#..", "..#......#..", "..#.sss..#..", "..#......#..", "..########..", "............", "............"],
  num:   ["............", "...######...", "..##....##..", "..#......#..", "..#..++..#..", "..#.+..+.#..", "..#.+..+.#..", "..#..++..#..", "..#......#..", "..##....##..", "...######...", "............"],
  uni:   [".....++.....", "....+..+....", "...++++++...", "..########..", "..#.#..#.#..", "..#.#..#.#..", "..#.#..#.#..", "..#.#..#.#..", "..#.#..#.#..", ".##########.", "............", "............"],
  book:  ["............", ".**.....**..", ".*###.###*..", ".*###.###*..", ".*#s#.#s#*..", ".*###.###*..", ".*#s#.#s#*..", ".*###.###*..", ".*###.###*..", ".****.****..", "............", "............"],
  ship:  ["......#.....", "......##....", "......###...", "......####..", "......#.....", "......#.....", ".++++++++++.", "..++++++++..", "...++++++...", "............", ".*.**.*.**..", "............"],
  coin:  ["............", "....++++....", "..++oooo++..", "..+o++++o+..", ".+o+o++o+o+.", ".+o+o+++o+o+", ".+o++o++o+o.", "..+o++++o+..", "..++oooo++..", "....++++....", "............", "............"],
  news:  ["............", ".#########..", ".#+++++++#..", ".#.......#..", ".#.sss.ss#..", ".#.sss.ss#..", ".#.......#..", ".#.ss.sss#..", ".#.ss.sss#..", ".#########..", "............", "............"],
  eye:   ["............", "............", "....####....", "..##....##..", ".#...**...#.", "#...*++*...#", ".#...**...#.", "..##....##..", "....####....", "............", "............", "............"],
  wave:  ["............", ".+........+.", "+..+....+..+", "+.+..##..+.+", "+.+.####.+.+", "+..+.##.+..+", ".+...##...+.", ".....##.....", ".....##.....", "....####....", "...######...", "............"],
  phone: ["............", "...######...", "...#****#...", "...#****#...", "...#****#...", "...#****#...", "...#****#...", "...######...", "...#.++.#...", "...######...", "............", "............"],
  vote:  ["............", "....####....", "....#++#....", "....#..#....", "..########..", "..#......#..", "..#.####.#..", "..#......#..", "..#......#..", "..########..", "............", "............"],
  rocket:["......+.....", ".....+#+....", ".....###....", ".....#*#....", ".....###....", ".....###....", "....#####...", "...##.#.##..", "......o.....", ".....ooo....", "......o.....", "............"],
  web:   ["............", "....####....", "..##*##*##..", ".#..*..*..#.", ".#########..", ".#..*..*..#.", ".#########..", ".#..*..*..#.", "..##*##*##..", "....####....", "............", "............"],
  paint: ["............", "...######...", "..#......#..", ".#.--..++.#.", ".#.--..++.#.", ".#........#.", ".#.**...#..", ".#.**..#....", "..#....#....", "...#####....", "............", "............"],
  press: ["............", ".##########.", ".#.+.+.+..#.", ".##########.", "....#..#....", "....#..#....", "..########..", "..#ssssss#..", "..#ssssss#..", "..########..", "..#......#..", "............"],
  comp:  ["............", ".##########.", ".#********#.", ".#********#.", ".#********#.", ".#********#.", ".##########.", ".....##.....", "...######...", "............", ".+++++++++..", "............"],
  scroll:["............", ".++++++++++.", "+.########.+", ".+#......#+.", "..#.ssss.#..", "..#......#..", "..#.sss..#..", "..#......#..", ".+#.ssss.#+.", "+.########.+", ".++++++++++.", "............"],
  crown: ["............", "............", "+....+....+.", "++..+++..++.", "+++++++++++.", "+o++o++o+++.", "++++++++++..", "++++++++++..", "############", "............", "............", "............"],
  dict:  ["............", "..########..", "..#++++++#..", "..#+####+#..", "..#++++++#..", "..#+#.#.+#..", "..#++++++#..", "..#+##.#+#..", "..#++++++#..", "..########..", "..s.......s.", "............"],
  gear:  ["............", ".....##.....", "..#.####.#..", "...######...", "..###..###..", ".###....###.", ".###....###.", "..###..###..", "...######...", "..#.####.#..", ".....##.....", "............"],
  talk:  ["............", ".#########..", "#.........#.", "#..+.+.+..#.", "#.........#.", ".####..###..", ".....#.#....", "......##....", ".......#....", "............", "............", "............"],
  card:  ["............", ".##########.", ".#.o..o.o.#.", ".#..o...o.#.", ".#.o.o.o..#.", ".#........#.", ".#.o..o.o.#.", ".#..o.o...#.", ".##########.", "............", "............", "............"],
  chip:  ["............", "..#.#.#.#...", ".#########..", "#.#*****#.#.", ".#*+++++*#..", "#.#*+++*#.#.", ".#*+++++*#..", "#.#*****#.#.", ".#########..", "..#.#.#.#...", "............", "............"],
  code:  ["............", "............", "...+....+...", "..+....+.+..", ".+....+...+.", "+....+.....+", ".+..+.....+.", "..++.....+..", "...+....+...", "............", "............", "............"],
  mail:  ["............", "............", ".##########.", ".##......##.", ".#.#....#.#.", ".#..#..#..#.", ".#...##...#.", ".#........#.", ".##########.", "............", "............", "............"],
  seal:  ["............", ".########...", ".#......#...", ".#.ssss.#...", ".#......#...", ".#.sss..#...", ".#.....---..", ".#....-----.", ".#####-----.", "......-.-...", ".....-...-..", "............"],
  cross: ["............", "............", "....####....", "....#--#....", "....#--#....", ".####--####.", ".#--------#.", ".####--####.", "....#--#....", "....#--#....", "....####....", "............"],
  globe: ["............", "....####....", "..##*##*##..", ".#**#**#**#.", ".#*#****#*#.", "#**#****#**#", "#**#****#**#", ".#*#****#*#.", ".#**#**#**#.", "..##*##*##..", "....####....", "............"],
  people:["............", "..++....++..", ".++++..++++.", "..++....++..", "............", ".####..####.", "######.#####", "######.#####", "######.#####", "............", "............", "............"],
  leaf:  ["............", "........****", "......**##*.", ".....*##**..", "....*#**#*..", "...*#*#**...", "...*#**#*...", "...*##***...", "...#****....", "..#.........", ".#..........", "............"],
  flag:  ["............", ".#++++++++..", ".#++++++++..", ".#--------..", ".#--------..", ".#********..", ".#********..", ".#..........", ".#..........", ".#..........", "###.........", "............"],
  chart: ["............", "#...........", "#.......++..", "#.......++..", "#....**.++..", "#....**.++..", "#.--.**.++..", "#.--.**.++..", "#.--.**.++..", "############", "............", "............"],
  pie:   ["............", "....####....", "..##++++#...", ".#++++++.#..", ".#++++++..#.", "#++++++*..#.", "#+++++***.#.", ".#++*****#..", ".#*******#..", "..##***##...", "....###.....", "............"],
  map:   ["............", ".#########..", ".#..*....#..", ".#.*....s#..", ".#*..-..s#..", ".#..---.s#..", ".#...-..s#..", ".#....*..#..", ".#.....*.#..", ".#########..", "............", "............"],
  knot:  ["............", "############", ".+..*..+..*.", ".+..*..+..*.", ".o..*..o..*.", ".+..o..+..o.", ".+..*..o..*.", ".o..*..+..*.", ".+.....+..o.", ".o.....+....", "............", "............"],
  dice:  ["............", "..########..", ".#........#.", ".#.++..++.#.", ".#.++..++.#.", ".#........#.", ".#.++..++.#.", ".#.++..++.#.", ".#........#.", "..########..", "............", "............"],
  table: ["............", "############", "#++#++++#++#", "############", "#..#....#..#", "############", "#..#....#..#", "############", "#..#....#..#", "############", "............", "............"]
};
function sprites(){
  var pal = {"#": P.cream, "+": P.gold, "*": P.teal, "-": P.pink, "o": P.orange, "s": P.stone3};
  for (var k in ICONS) SP["i_" + k] = R.sprite(ICONS[k], pal);
  var cp = R.sprites(); SP.mugi = cp.mugi; SP.chick = cp.chick; SP.step = cp.step;
  var c = document.createElement("canvas"); c.width = W; c.height = H; var q = c.getContext("2d");
  q.fillStyle = P.night; q.fillRect(0, 0, W, H); q.fillStyle = P.dot;
  for (var y = 3; y < H; y += 9) for (var x = 3 + ((y / 9) % 2) * 5; x < W; x += 10) q.fillRect(x, y, 1, 1);
  SP.floor = c;
}
function icon(e){ return SP["i_" + (e && e.ic)] || SP.i_book; }

/* ---------- pools ---------- */
var PARTS = [], POPS = [];
for (var i0 = 0; i0 < 60; i0++) PARTS.push({life: 0, x: 0, y: 0, vx: 0, vy: 0, c: "#fff"});
for (var j0 = 0; j0 < 8; j0++) POPS.push({life: 0, x: 0, y: 0, t: "", c: "#fff"});
function burst(x, y, n){ if (RM) return; var cols = [P.gold, P.teal, P.sage, P.cream, P.orange];
  for (var k = 0, m = 0; k < PARTS.length && m < n; k++){ var p = PARTS[k]; if (p.life > 0) continue; m++;
    var a = Math.random() * Math.PI * 2, v = 20 + Math.random() * 45; p.life = .5 + Math.random() * .35; p.x = x + (Math.random() - .5) * 20; p.y = y; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - 25; p.c = cols[k % 5]; } }
function popup(x, y, t, col){ for (var k = 0; k < POPS.length; k++){ var p = POPS[k]; if (p.life > 0) continue; p.life = 1; p.x = x; p.y = y; p.t = t; p.c = col || P.gold; return; } }

/* ---------- a game ---------- */
function newGame(mode, plan){
  var seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0, rng = R.rng(seed), deck = deckOf();
  G = {mode: mode, deck: deck, rng: rng, plan: plan || (mode === "endless" ? null : CORE.standard(rng, deck, cfg().recent || [])), recent: (cfg().recent || []).slice(0, 60), bag: [],
    k: -1, row: null, stage: 0, placed: [], cur: null, fy: FY0, speed: 0, lane: 0, ax: W / 2, keyT: 0, keyD: 0, t: 0, sub: "ready",
    lives: TUNE.lives, clock: TUNE.clock, score: 0, streak: 0, combo: 0, right: 0, drops: 0, wrongs: 0, perfect: 0, rowsDone: 0,
    log: [], rows: [], judge: null, toast: null, toastT: 0, shake: 0, end: "", tx: [], endAfter: false, timeBonus: 0};
  say("Get ready!");
}
function rowLabel(){ return G.mode === "endless" ? "ROW " + (G.k + 1) : "ROW " + G.stage + "-" + (G.k % CORE.ROWS_PER_STAGE + 1); }
function nextRow(){
  G.k++;
  if (G.plan && G.k >= G.plan.length) return over("ALL CLEAR!");
  if (G.mode === "timeattack" && G.clock <= 0) return over("TIME UP!");
  var r = G.plan ? G.plan[G.k] : CORE.endlessRow(G.rng, G.k, G.deck, G.recent, G.bag);
  r.ids.forEach(function(id){ G.recent.unshift(id); }); G.recent = G.recent.slice(0, 60);
  var newStage = r.stage !== G.stage && (G.mode !== "endless" || G.k < 6);
  G.stage = r.stage; G.row = {deck: r.deck, n: r.n, queue: r.queue.slice(), wrong: 0, events: [r.anchor].concat(r.queue)};
  G.placed = [r.anchor]; G.tx = []; G.cur = null; G.judge = null;
  G.rows.push({deck: r.deck, events: G.row.events, marks: {}});
  G.rows[G.rows.length - 1].marks[r.anchor.id] = "anchor";
  G.sub = newStage ? "stage" : "intro"; G.t = 0;
  var D = CORE.DK[r.deck];
  if (newStage) say("Stage " + G.stage + ": " + CORE.STAGES[G.stage].name.toLowerCase() + ". " + CORE.STAGES[G.stage].text);
  else say(rowLabel() + ": " + D.name + ". It starts with " + r.anchor.t + ", " + r.anchor.yl + ".");
}
function fallSecs(){ return G.mode === "endless" ? Math.max(TUNE.endlessMin, TUNE.fall.endless - TUNE.endlessFaster * G.k) : TUNE.fall[G.mode]; }
function lanes(){ return G.placed.length + 1; }
function laneX(j, n){ n = n || lanes(); return X0 + (j + .5) * XW / n; }
function laneAt(x){ var n = lanes(); return R.clamp(Math.floor((x - X0) / (XW / n)), 0, n - 1); }
function nextBlock(){
  if (!G.row.queue.length) return rowClear();
  G.cur = G.row.queue.shift(); G.drops++;
  G.fy = FY0; G.speed = (LAND - FY0) / fallSecs(); G.t = 0; G.sub = "live"; G.judge = null;
  /* the block starts over a random gap, chosen without looking at the answer (so it gives nothing away) */
  var l = Math.floor(G.rng() * lanes());
  G.lane = l; G.ax = laneX(l); G.moved = false;
  announce();
}
function placedText(){ return G.placed.map(function(e, i){ return (i + 1) + ". " + e.t + ", " + e.yl; }).join("; "); }
function gapText(j){
  var a = G.placed[j - 1], b = G.placed[j];
  return "Gap " + (j + 1) + " of " + lanes() + ": " + (a && b ? "after " + a.t + " (" + a.yl + "), before " + b.t + " (" + b.yl + ")" : a ? "after " + a.t + " (" + a.yl + "), the newest" : "before " + b.t + " (" + b.yl + "), the oldest") + ".";
}
function announce(){ var e = G.cur; say("New block: " + e.t + ". Hint: " + e.h + ". The row so far: " + placedText() + ". " + gapText(G.lane) + " Use left and right, or a number, then Space to drop."); }
var gapSay = 0;
function setLane(j, quiet){ if (!G || !G.cur) return; var n = lanes(); j = R.clamp(j, 0, n - 1); if (j !== G.lane){ G.lane = j; G.moved = true; if (!quiet){ R.sfx("tick"); clearTimeout(gapSay); gapSay = setTimeout(function(){ if (G && G.cur && G.sub === "live") say(gapText(G.lane)); }, 250); } } G.ax = laneX(j); }
function toast(t, secs){ G.toast = t; G.toastT = secs || 2.4; say(t); }

function drop(){
  if (!G || G.sub !== "live" || !G.cur) return;
  var e = G.cur, c = CORE.slot(G.placed, e), j = G.lane, ok = j === c, frac = Math.max(0, 1 - (G.fy - FY0) / (LAND - FY0));
  G.judge = {e: e, j: j, c: c, ok: ok, x: laneX(j), from: G.fy};
  G.log.push({id: e.id, ok: ok, row: G.rows.length - 1, late: j > c});
  G.rows[G.rows.length - 1].marks[e.id] = ok ? "ok" : (j > c ? "late" : "early");
  if (ok){
    G.right++; G.streak++;
    var pts = TUNE.pts.right + Math.round(TUNE.pts.speed * frac) + TUNE.pts.streak * Math.min(6, G.streak - 1);
    if (G.mode === "endless") pts = Math.round(pts * (1 + .05 * G.k));
    if (G.mode === "timeattack") G.clock += TUNE.rightSecs;
    G.score += pts; R.sfx("pop", Math.min(10, G.streak - 1)); chime(); popup(laneX(j), ROWY - 12, "+" + pts, P.gold); burst(laneX(j), ROWY, 14);
    say("Right! " + e.t + ": " + e.yl + ".");
  } else {
    G.wrongs++; G.streak = 0; G.row.wrong++; R.sfx("wrong"); if (!RM) G.shake = .25;
    var other = j > c ? G.placed[c] : G.placed[c - 1];
    toast(e.t + ", " + e.yl + ": " + (j > c ? "before " : "after ") + (other ? other.t + " (" + other.yl + ")" : "that") + ". " + (G.mode === "normal" ? "It slides into place." : "You lose a heart."), TUNE.wrongSecs);
    if (G.mode !== "normal"){ G.lives--; if (G.lives <= 0) G.endAfter = true; }
  }
  G.sub = "judge"; G.t = 0;
}
function chime(){ if (!AFX) return; AFX.tone(R.mf(88), .06, .18, "triangle", .12); }
function lockIn(){
  var J = G.judge; G.placed.splice(J.c, 0, J.e); G.cur = null; G.judge = null;
  if (G.endAfter) return over("GAME OVER");
  var lastBlock = !G.row.queue.length && G.plan && G.k === G.plan.length - 1;
  if (G.mode === "timeattack" && G.clock <= 0 && !lastBlock) return over("TIME UP!");
  nextBlock();
}
function rowClear(){
  var perfect = G.row.wrong === 0; G.rowsDone++;
  var bonus = TUNE.pts.row;
  if (perfect){ G.perfect++; G.combo++; bonus += TUNE.pts.perfect * G.combo; if (G.mode === "endless" && G.lives < TUNE.maxLives){ G.lives++; popup(W - 20, 16, "+1 ♥", P.pink); } }
  else G.combo = 0;
  if (G.mode === "endless") bonus = Math.round(bonus * (1 + .05 * G.k));
  G.score += bonus; G.clearBonus = bonus; G.clearPerfect = perfect;
  var lastOfStage = G.plan && (G.k % CORE.ROWS_PER_STAGE === CORE.ROWS_PER_STAGE - 1);
  G.clearText = G.plan && G.k === G.plan.length - 1 ? "ALL CLEAR!" : lastOfStage ? "STAGE CLEAR!" : "ROW CLEAR!";
  R.sfx("clear"); burst(W / 2, ROWY, 30);
  say(G.clearText.replace("!", "") + (perfect ? ". Perfect row, combo " + G.combo : "") + ". Plus " + bonus + ". In order: " + placedText() + ".");
  G.sub = "rowclear"; G.t = 0;
}
function over(label){
  if (G.sub === "end") return;
  if (G.mode === "timeattack" && label === "ALL CLEAR!" && G.clock > 0){ var tb = 10 * Math.ceil(G.clock); G.score += tb; G.timeBonus = tb; }
  G.end = label; G.sub = "end"; G.t = 0; AFX.musicStop(); R.session.off(); R.sfx(label === "ALL CLEAR!" ? "clear" : "lose");
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time's up." : "All clear!");
}

/* ---------- one fixed step (1/120 s) ---------- */
function step(dt){
  if (state === "title"){ title.t += dt; return; }
  if (state === "demo"){ demoStep(dt); return; }
  if (state !== "play" || paused || !G) return;
  G.t += dt; if (G.shake > 0) G.shake -= dt; if (G.toastT > 0) G.toastT -= dt;
  particles(dt); steer(dt); slide(dt);
  var sub = G.sub;
  if (sub === "ready"){ if (G.t > TUNE.readySecs) nextRow(); return; }
  if (sub === "stage"){ if (G.t > TUNE.stageSecs){ G.sub = "intro"; G.t = 0; say(rowLabel() + ": " + CORE.DK[G.row.deck].name + ". It starts with " + G.placed[0].t + ", " + G.placed[0].yl + "."); } return; }
  if (sub === "intro"){ if (G.t > TUNE.introSecs) nextBlock(); return; }
  if (sub === "judge"){ if (G.t > (G.judge.ok ? TUNE.okSecs : TUNE.wrongSecs)) lockIn(); return; }
  if (sub === "rowclear"){ if (G.t > TUNE.clearSecs) nextRow(); return; }
  if (sub === "end"){ if (G.t > TUNE.endSecs) results(); return; }
  /* live */
  if (G.mode === "timeattack"){ var before = Math.ceil(G.clock); G.clock -= dt; if (G.clock <= 10 && Math.ceil(G.clock) < before && G.clock > 0) R.sfx("tick"); if (G.clock <= 0){ G.clock = 0; drop(); return; } }
  G.fy += G.speed * dt;
  if (G.fy >= LAND){ G.fy = LAND; drop(); }
}
function particles(dt){
  for (var k = 0; k < PARTS.length; k++){ var p = PARTS[k]; if (p.life <= 0) continue; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 110 * dt; }
  for (k = 0; k < POPS.length; k++){ var q = POPS[k]; if (q.life <= 0) continue; q.life -= dt * .9; q.y -= 14 * dt; }
}
/* steering: keys step one gap (and repeat when held), a thumb slide or the mouse moves over the gaps */
function steer(dt){
  if (!G || G.sub !== "live") { inp.take(); return; }
  var d = inp.take();
  if (inp.left || inp.right) return;   /* the arrow keys step one gap each press (see keyGap) */
  if (d){ G.ax = R.clamp(G.ax + d, X0, X0 + XW - 1); var l = laneAt(G.ax); if (l !== G.lane){ var keep = G.ax; setLane(l); G.ax = keep; } }
  else if (inp.aimX != null){ var m = laneAt(inp.aimX); if (m !== G.lane) setLane(m, true); }
}
/* tiles glide to their places (at once with reduced motion) */
function slide(dt){
  var n = G.placed.length, L = n + 1, k = RM ? 1 : Math.min(1, dt * 14);
  for (var i = 0; i < n; i++){ var tx = X0 + (i + 1) * XW / L; if (G.sub === "rowclear" || !G.cur && !G.judge) tx = X0 + (i + .5) * XW / n; if (G.tx[i] == null) G.tx[i] = tx; G.tx[i] += (tx - G.tx[i]) * k; }
  G.tx.length = n;
  if (G.judge){ var J = G.judge, tgt = !J.ok && G.t > 1.2 ? laneX(J.c) : laneX(J.j); J.x += (tgt - J.x) * (RM ? 1 : Math.min(1, dt * 8)); }
}
function aimAt(j){ if (!G || G.sub !== "live") return; setLane(j); }

/* ---------- the how-to demo (13 s): Mugi plays one block ---------- */
var DEMO_T = 13;
function startDemo(then){
  afterDemo = then; state = "demo"; paused = false; R.play(true); R.unlock();
  newGame("normal", [{deck: "des", n: 2, stage: 1, anchor: CORE.BY["g-jikji"], queue: [CORE.BY["g-gute"]], ids: ["g-jikji", "g-gute"]}]);
  G.k = 0; G.stage = 1; G.row = {deck: "des", n: 2, queue: [], wrong: 0, events: [CORE.BY["g-jikji"], CORE.BY["g-gute"]]}; G.placed = [CORE.BY["g-jikji"]];
  G.rows = [{deck: "des", events: G.row.events, marks: {"g-jikji": "anchor"}}];
  G.cur = CORE.BY["g-gute"]; G.sub = "live"; G.fy = FY0 + 22; G.speed = 0; G.lane = 0; G.ax = laneX(0); G.t = 0;
  demo = {t: 0, dropped: false}; setDrop(true); screen.fit(); cv.focus({preventScroll: true});
  say("How to play. 1: read the falling block: an event and a hint. Its date is hidden. 2: steer it over the gap where it belongs in time; older is left, newer is right. 3: drop it. Press Space to skip.");
}
function demoStep(dt){
  var d = demo; d.t += dt; G.t += dt; particles(dt); slide(dt); if (G.toastT > 0) G.toastT -= dt;
  if (d.t > 5 && d.t < 6 && G.lane !== 1){ G.lane = 1; G.ax = laneX(1); R.sfx("tick"); }
  if (d.t > 7.4 && !d.dropped){ d.dropped = true; G.drops = 1; drop(); }
  if (G.sub === "judge" && G.t > TUNE.okSecs + .4){ G.placed.splice(G.judge.c, 0, G.judge.e); G.cur = null; G.judge = null; G.sub = "done"; }
  if (d.t > DEMO_T) endDemo();
}
function endDemo(){ if (state !== "demo") return; cfg().seen = true; ICA.save(); demo = null; var t = afterDemo; afterDemo = null; if (t) t(); else toTitle(); }
function demoCaption(){
  var t = demo.t;
  return t < 5 ? ["1. READ THE BLOCK", "An event and a hint. Its date is a secret!"] :
    t < 7.4 ? ["2. PICK A GAP", "Older on the left, newer on the right. After Jikji (1377)?"] :
    t < 10.2 ? ["3. DROP IT!", "Right: it locks in and shows its date."] :
    ["YOUR TURN!", "Wrong drops show the real date. Fill a row to clear it!"];
}

/* ---------- drawing ---------- */
function draw(now){
  if (state === "title"){ drawTitle(now); return; }
  if (!G) return;
  var sx = 0, sy = 0, i;
  if (G.shake > 0 && !RM){ sx = Math.random() < .5 ? -1 : 1; sy = Math.random() < .5 ? -1 : 0; }
  g.save(); g.translate(sx, sy);
  g.drawImage(SP.floor, 0, 0);
  hud(); card();
  rowArea();
  if (G.sub === "live" || state === "demo" && G.cur && !G.judge) falling();
  if (G.judge) judged();
  for (i = 0; i < PARTS.length; i++){ var p = PARTS[i]; if (p.life <= 0) continue; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); }
  for (i = 0; i < POPS.length; i++){ var q = POPS[i]; if (q.life <= 0) continue; txt(q.t, q.x, q.y, q.c, {align: "center", shadow: P.ink}); }
  bottomBar();
  if (G.sub === "ready") big("GET READY!", P.gold, G.mode === "timeattack" ? "210 SECONDS" : G.mode === "endless" ? "ENDLESS" : "6 ROWS", 120);
  else if (G.sub === "stage") stageCard();
  else if (G.sub === "intro") introCard();
  else if (G.sub === "rowclear") big(G.clearText, P.gold, (G.clearPerfect ? "PERFECT! x" + G.combo + "  " : "") + "+" + G.clearBonus, 110);
  else if (G.sub === "end") big(G.end, G.end === "ALL CLEAR!" ? P.gold : P.pink, "", 120);
  if (state === "demo") demoOverlay();
  if (paused){ g.fillStyle = "rgba(34,20,14,.85)"; g.fillRect(0, 0, W, H); }
  g.restore();
}
function pad6(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
function hud(){
  g.fillStyle = P.night2; g.fillRect(0, 0, W, HUD);
  txt(pad6(G.score), 4, 2, P.gold);
  if (G.mode === "timeattack"){ var s = Math.max(0, Math.ceil(G.clock)); txt(Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + s % 60, W / 2 + 6, 2, s <= 10 ? P.orange : P.cream, {align: "center"}); }
  else if (state !== "demo" && G.row) txt(rowLabel(), W / 2 + 6, 2, P.cream, {align: "center"});
  if (G.mode !== "normal"){ var max = Math.max(TUNE.lives, G.lives); for (var i = 0; i < max; i++) txt("♥", W - 4 - (max - i) * 7, 2, i < G.lives ? P.pink : P.dot); }
  else if (G.streak > 1) txt("x" + G.streak, W - 4, 2, P.teal, {align: "right"});
}
/* the card: the falling event (label, icon, hint), or Mugi's note after a slip */
function card(){
  var y = CY, e = G.judge ? G.judge.e : G.cur;
  if (G.toast && G.toastT > 0){
    g.fillStyle = P.ink; g.fillRect(3, y, W - 6, CH); g.fillStyle = P.night2; g.fillRect(4, y + 1, W - 8, CH - 2);
    if (SP.mugi) g.drawImage(SP.mugi, 0, 0, 20, 16, 6, y + 5, 20, 16);
    var lines = wrap(G.toast, 122).slice(0, 4), y0 = y + (lines.length >= 4 ? 5 : lines.length === 3 ? 9 : 14);
    lines.forEach(function(l, k){ txt(l, 30, y0 + k * 10, k === 0 ? P.gold : P.cream); });
    return;
  }
  g.fillStyle = P.ink; g.fillRect(3, y, W - 6, CH); g.fillStyle = P.paper; g.fillRect(4, y + 1, W - 8, CH - 2);
  if (!e){ var D = G.row ? CORE.DK[G.row.deck] : null; if (D){ txt(D.tag, W / 2, y + 12, P.wood, {align: "center"}); txt(fit(D.course, 146), W / 2, y + 24, P.stone2, {align: "center"}); } return; }
  g.fillStyle = P.ink; g.fillRect(6, y + 4, 18, 18); g.drawImage(icon(e), 9, y + 7);
  var lab = wrap(e.t, 126).slice(0, 2);
  lab.forEach(function(l, k){ txt(l, 28, y + (lab.length > 1 ? 4 : 9) + k * 10, P.ink); });
  g.fillStyle = P.paper2; g.fillRect(4, y + 25, W - 8, 1);
  var hn = wrap(e.h, 148).slice(0, 2);
  hn.forEach(function(l, k){ txt(l, 6, y + 28 + k * 10, P.stone2); });
}
function tile(e, x, y, mode){
  /* mode: "anchor", "ok", "fix" (slotted after a slip), "fall", "crack" */
  var edge = mode === "fall" ? P.gold : mode === "crack" ? P.pink : mode === "fix" ? P.pink : mode === "anchor" ? P.stone3 : P.teal;
  x = Math.round(x - TS / 2); y = Math.round(y);
  g.fillStyle = edge; g.fillRect(x - 1, y - 1, TS + 2, TS + 2); g.fillStyle = P.night2; g.fillRect(x, y, TS, TS);
  g.drawImage(icon(e), x + 3, y + 3);
  if (mode === "fix"){ g.fillStyle = P.pink; g.fillRect(x + TS - 4, y, 4, 1); g.fillRect(x + TS - 1, y, 1, 4); }   /* a corner notch: slotted in after a slip */
  if (mode === "crack"){ g.fillStyle = P.ink; [[2, 0], [3, 1], [4, 2], [5, 3], [5, 4], [6, 5], [7, 6], [8, 7], [8, 8], [9, 9], [10, 10], [11, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [15, 17]].forEach(function(p){ g.fillRect(x + p[0], y + p[1], 2, 1); }); }
}
/* the row: tiles sit on the gap lines, so each gap is right under the falling block; dates under the tiles, staggered */
function rowArea(){
  var n = G.placed.length, live = G.sub === "live" || state === "demo" && G.cur && !G.judge;
  g.fillStyle = P.stone2; for (var x = 2; x < W - 2; x += 4) g.fillRect(x, ROWY + TS + 2, 2, 1);
  txt("◀ OLDER", 4, CY + CH + 3, P.stone3); txt("NEWER ▶", W - 4, CY + CH + 3, P.stone3, {align: "right"});
  if (live){
    /* every gap gets a faint slot, the chosen one a gold bar: a tap anywhere near a slot picks it */
    g.fillStyle = P.stone2; for (var j = 0; j < n + 1; j++){ var sx = Math.round(laneX(j)); for (var yy = ROWY + 1; yy < ROWY + TS; yy += 3) g.fillRect(sx, yy, 1, 1); }
    var gx = Math.round(laneX(G.lane)); g.fillStyle = P.gold; g.fillRect(gx - 1, ROWY - 3, 3, TS + 5); g.fillRect(gx - 3, ROWY - 4, 7, 1); g.fillRect(gx - 3, ROWY + TS + 1, 7, 1); }
  /* under each tile: its short name and date, in two staggered rows so neighbours never collide */
  for (var i = 0; i < n; i++){ var e = G.placed[i], mk = G.rows.length ? G.rows[G.rows.length - 1].marks[e.id] : "ok";
    var tx = G.tx[i] != null ? G.tx[i] : X0 + (i + 1) * XW / (n + 1), ly = ROWY + TS + 4 + (i % 2) * 20;
    tile(e, tx, ROWY, mk === "anchor" ? "anchor" : mk === "ok" ? "ok" : "fix");
    txt(e.s || "", tx, ly, P.cream, {align: "center"});
    txt(CORE.shortYear(e), tx, ly + 9, mk === "anchor" ? P.stone3 : P.gold, {align: "center"}); }
}
function falling(){
  var e = G.cur, x = laneX(G.lane), y = Math.round(G.fy);
  g.fillStyle = "rgba(255,214,92,.4)"; for (var yy = y + TS + 4; yy < ROWY - 14; yy += 4) g.fillRect(Math.round(x), yy, 1, 2);
  tile(e, x, y, "fall");
  txt("?", Math.round(x) + 12, y + 6, P.gold, {shadow: P.ink});
}
function judged(){
  var J = G.judge, crack = !J.ok && G.t <= 1.2;
  tile(J.e, J.x, ROWY, J.ok ? "ok" : crack ? "crack" : "fix");
  txt(J.ok ? "✓" : "✗", J.x, ROWY - 11, J.ok ? P.teal : P.pink, {align: "center", shadow: P.ink});
  var yl = J.e.yl; txt(fit(yl, 80), J.x, ROWY - 22, P.cream, {align: J.x < 40 ? "left" : J.x > W - 40 ? "right" : "center", shadow: P.ink});
}
function bottomBar(){
  g.fillStyle = P.night2; g.fillRect(0, BAR, W, H - BAR); g.fillStyle = P.ink; g.fillRect(0, BAR, W, 1);
  if (state === "demo") return;
  var t1 = "", t2 = "", c1 = P.stone3, c2 = P.stone3;
  if (G.sub === "live" && G.cur){
    if (G.k === 0 && G.mode === "normal" && G.drops === 1 && G.t < 5 && !G.moved){ t1 = R.coarse() ? "Slide below or tap a gap," : "Aim: arrows, mouse or 1-" + lanes(); t2 = R.coarse() ? "then press DROP." : "Drop: Space or click."; c1 = c2 = P.gold; }
    else { var a = G.placed[G.lane - 1], b = G.placed[G.lane];
      var ya = a ? CORE.shortYear(a) : "", yb = b ? CORE.shortYear(b) : "";
      t1 = a ? fit("AFTER " + a.t, W - 12 - meas(ya)) : "OLDEST OF ALL?"; t2 = b ? fit("BEFORE " + b.t, W - 12 - meas(yb)) : "NEWEST OF ALL?";
      if (a) txt(ya, W - 4, BAR + 3, P.gold, {align: "right"}); if (b) txt(yb, W - 4, BAR + 12, P.gold, {align: "right"}); c1 = c2 = P.cream; }
    txt(t1, 4, BAR + 3, c1); txt(t2, 4, BAR + 12, c2); return;
  }
  if (G.row){ t1 = "STAGE " + G.stage + " · " + CORE.STAGES[G.stage].name; t2 = CORE.DK[G.row.deck].name.toUpperCase(); }
  txt(t1, W / 2, BAR + 3, P.stone3, {align: "center"}); txt(t2, W / 2, BAR + 12, P.stone3, {align: "center"});
}
function big(t, col, sub, y){ g.fillStyle = "rgba(34,20,14,.88)"; g.fillRect(0, y - 4, W, sub ? 34 : 22); var sc = R.measure(t, 2) > W - 10 ? 1 : 2; R.text(g, t, W / 2, y, col, {align: "center", scale: sc, shadow: P.ink}); if (sub) txt(sub, W / 2, y + 18, P.cream, {align: "center", shadow: P.ink}); }
/* a new row: its deck, and the event it starts with (named, with its date) */
function introCard(){
  var a = G.placed[0], y = 84; g.fillStyle = "rgba(34,20,14,.92)"; g.fillRect(0, y - 4, W, 50);
  R.text(g, rowLabel(), W / 2, y, P.cream, {align: "center", scale: 2, shadow: P.ink});
  txt(CORE.DK[G.row.deck].tag + " · STARTS WITH", W / 2, y + 18, P.stone3, {align: "center"});
  txt(fit(a.t + ", " + a.yl, W - 8), W / 2, y + 30, P.gold, {align: "center", shadow: P.ink});
}
function panelBox(x, y, w, h){ g.fillStyle = P.ink; g.fillRect(x + 2, y + 2, w, h); g.fillRect(x - 1, y - 1, w + 2, h + 2); g.fillStyle = P.paper; g.fillRect(x, y, w, h); }
function stageCard(){
  var S = CORE.STAGES[G.stage], lines = wrap(S.text, 120), h = 46 + lines.length * 9, y = 78;
  panelBox(14, y, W - 28, h);
  R.text(g, "STAGE " + G.stage, W / 2, y + 5, P.wood, {align: "center", scale: 2});
  g.fillStyle = P.ink; g.fillRect(14, y + 22, W - 28, 11); txt(S.name, W / 2, y + 24, P.gold, {align: "center"});
  lines.forEach(function(l, k){ txt(l, W / 2, y + 37 + k * 9, P.ink, {align: "center"}); });
}
function demoOverlay(){
  var c = demoCaption(), lines = wrap(c[1], 112), h = 18 + lines.length * 9, y = H - 3 - h;
  panelBox(6, y, W - 12, h);
  if (SP.mugi) g.drawImage(SP.mugi, 9, y + 3);
  txt(c[0], 33, y + 3, P.wood); lines.forEach(function(l, k){ txt(l, 33, y + 13 + k * 9, P.ink); });
  var t = demo.t;
  if (t < 5) txt("▲", 140, CY + CH + 1, P.gold, {shadow: P.ink});
  txt(R.coarse() ? "TAP TO SKIP" : "SPACE TO SKIP", W - 6, y - 10, P.stone3, {align: "right", shadow: P.ink});
  var w = Math.round((W - 8) * Math.min(1, t / DEMO_T)); g.fillStyle = P.stone2; g.fillRect(4, H - 3, W - 8, 1); g.fillStyle = P.gold; g.fillRect(4, H - 3, w, 1);
}
/* the title: the logo, a little timeline and a block falling into its gap */
function drawTitle(now){
  g.drawImage(SP.floor, 0, 0);
  var t = title.t;
  R.text(g, "WHICH", W / 2, 12, P.cream, {align: "center", scale: 2, shadow: P.ink});
  R.text(g, "CAME", W / 2, 32, P.cream, {align: "center", scale: 2, shadow: P.ink});
  R.text(g, "FIRST?", W / 2, 52, P.gold, {align: "center", scale: 3, shadow: P.ink});
  var row = ["b-cune", "b-sutra", "b-morse", "b-wiki"].map(function(id){ return CORE.BY[id]; }), y = 130;
  var cyc = RM ? 1 : (t % 4) / 4, fy = 84 + Math.min(1, cyc / .7) * (y - 84);
  g.fillStyle = P.stone2; for (var x = 4; x < W - 4; x += 4) g.fillRect(x, y + TS + 2, 2, 1);
  var landed = cyc >= .7, xs = landed ? [24, 60, 100, 136] : [24, 52, 108, 136];
  var order = landed ? [row[0], CORE.BY["g-gute"], row[2], row[3]] : [row[0], null, row[2], row[3]];
  order.forEach(function(e, i){ if (!e) return; tile(e, xs[i], y, i === 1 ? "ok" : "anchor"); txt(CORE.shortYear(e), xs[i], y + TS + 4 + (i % 2) * 9, P.gold, {align: "center"}); });
  if (!landed){ tile(CORE.BY["g-gute"], 80, Math.round(fy), "fall"); txt("?", 92, Math.round(fy) + 6, P.gold, {shadow: P.ink}); g.fillStyle = P.gold; g.fillRect(79, y - 3, 3, TS + 5); }
  txt("Drop each event into", W / 2, 168, P.cream, {align: "center"});
  txt("its place in time!", W / 2, 178, P.cream, {align: "center"});
  if (SP.mugi) g.drawImage(SP.mugi, 8, 196);
  if (SP.chick) g.drawImage(RM || Math.floor(now / 400) % 2 ? SP.chick : (SP.step || SP.chick), W - 30, 200);
  var b = AFX.top(store(), BOARD[modeOf()]); if (b != null) txt("BEST " + AFX.num(b), W / 2, 200, P.pink, {align: "center"});
  if (RM || Math.floor(now / 600) % 2 === 0) R.text(g, "TAP TO START", W / 2, 224, P.gold, {align: "center", shadow: P.ink});
}

/* ---------- page ---------- */
var PAUSE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 3 L17 10 L5 17 Z" fill="currentColor"/></svg>';
function setDrop(on){ if (dropBtn) dropBtn.hidden = !on; }
function setPaused(b){
  if (state !== "play" || !G || G.sub === "end") b = false;
  if (paused === b) return; paused = b; var pz = document.getElementById("pz"), mn = document.getElementById("menu");
  if (pz){ pz.setAttribute("aria-pressed", String(b)); pz.setAttribute("aria-label", b ? "Resume" : "Pause"); pz.innerHTML = b ? PLAY_SVG : PAUSE_SVG; }
  if (mn){ mn.innerHTML = b ? menuHTML() : ""; mn.hidden = !b; }
  setDrop(!b);
  if (b){ R.sfx("pause"); AFX.musicStop(); R.session.off(); inp.left = inp.right = false; say("Paused."); var rb = document.getElementById("resume"); if (rb) rb.focus({preventScroll: true}); }
  else { inp.take(); R.session.on(); AFX.musicStart(song()); say("Playing."); cv.focus({preventScroll: true}); }
}
function howHTML(){
  return '<p class="rg-keys">' + (R.coarse() ? 'Slide your thumb in the <b>strip under the screen</b>, or tap a gap in the row, to steer the block. Then press <b>DROP</b>. Taps on the card do nothing, so you can’t drop by accident.' :
    'Press <kbd>←</kbd> <kbd>→</kbd> or move the mouse to pick a gap, or press <kbd>1</kbd>–<kbd>7</kbd>. Press <kbd>Space</kbd>, <kbd>↓</kbd> or click to drop. <kbd>P</kbd> pauses.') + '</p>';
}
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume">▶ Resume</button>' + howHTML() +
    '<p class="rg-keys">The row runs from <b>older</b> (left) to <b>newer</b> (right). Read the falling event and its hint, then drop it into the gap where it belongs. The two events around your gap show at the bottom.</p>' +
    '<div class="mrow"><button class="btn" id="quit">Quit to title</button><a class="btn" href="index.html" id="back2">‹ Arcade</a></div></div>';
}
/* taps: the title screen starts; in a game a tap in the row area aims at that gap (DROP drops); taps on the card do nothing. A mouse click drops. */
var nudgeAt = 0, downAt = null;
function tapAt(i){
  R.unlock();
  if (state === "title"){ start(); return; }
  if (state === "demo"){ endDemo(); return; }
  if (state !== "play" || paused || !G) return;
  if ((G.sub === "stage" || G.sub === "ready") && G.t > .6){ G.t = 99; return; }
  if ((G.sub === "rowclear" || G.sub === "judge" && !G.judge.ok) && G.t > 1.3){ G.t = 99; return; }
  if (G.sub !== "live") return;
  if (i.mouse){ if (inp.aimX != null) setLane(laneAt(inp.aimX), true); drop(); return; }
  if (i.key){ drop(); return; }
  if (i.zone && downAt){ var sp = screen.toScreen(downAt.x, downAt.y); if (sp.y >= ROWY - 30){ aimAt(laneAt(sp.x)); return; } }
  if (!i.zone && performance.now() - nudgeAt > 4000){ nudgeAt = performance.now(); toast("Tap a gap in the row, or slide below, then press DROP.", 2); }
}
function start(){
  R.unlock();
  if (!cfg().seen){ startDemo(start); return; }
  R.sfx("start"); state = "play"; paused = false; inp.active = true; var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false;
  panelPlay(); newGame(modeOf()); R.play(true); setDrop(true); AFX.musicStart(song()); R.session.on(); cv.focus({preventScroll: true}); screen.fit(); sizeCrt(); window.scrollTo(0, 0);
}
function toTitle(){ state = "title"; paused = false; G = null; demo = null; AFX.musicStop(); R.play(false); setDrop(false); var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; } document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false; panelTitle(); screen.fit(); sizeCrt(); }
function sndBtns(){
  var on = AFX.soundOn(), mu = AFX.musicOn();
  return '<button class="iconbtn" id="snd" aria-pressed="' + on + '" aria-label="Sound effects" title="Sound ' + (on ? "on" : "off") + '"><span aria-hidden="true">' + (on ? "🔊" : "🔇") + '</span></button>' +
    '<button class="iconbtn' + (mu ? "" : " off") + '" id="mus" aria-pressed="' + mu + '" aria-label="Music" title="Music ' + (mu ? "on" : "off") + '"><span aria-hidden="true">♪</span></button>';
}
function syncSnd(){ var s = document.getElementById("sndw"); if (s) s.innerHTML = sndBtns(); }
function deckHint(d){ if (d === "mixed") return "One row from each deck, Big picture first."; var D = CORE.DK[d]; return D.course + ". " + CORE.EV.filter(function(e){ return e.d === d; }).length + " events."; }
function panelTitle(){
  var m = modeOf(), row = MODES.filter(function(x){ return x[0] === m; })[0], best = AFX.top(store(), BOARD[m]), dk = deckOf();
  document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML =
    '<div><h2 id="md-l">Mode</h2></div><div class="segs" role="group" aria-labelledby="md-l">' + MODES.map(function(x){ return '<button type="button" data-tmode="' + x[0] + '" aria-pressed="' + (x[0] === m) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" id="mdh" aria-live="polite">' + esc(row[2]) + '</p>' +
    '<div><h2 id="dk-l">Deck</h2></div><div class="segs" role="group" aria-labelledby="dk-l">' + [["mixed", "Mixed"]].concat(CORE.DECKS.map(function(D){ return [D.id, D.name]; })).map(function(x){ return '<button type="button" data-tdeck="' + x[0] + '" aria-pressed="' + (x[0] === dk) + '">' + esc(x[1]) + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" id="dkh" aria-live="polite">' + esc(deckHint(dk)) + '</p>' +
    '<div class="rg-best" id="best"><span>HI SCORE <b>MUGI ' + AFX.num(mugiTop(BOARD[m])) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    '<div class="rg-go"><button class="btn primary" id="start">START ▶</button><button class="btn" id="how">How to play</button></div>' +
    '<p class="intro">Events fall one at a time, with a hint but <b>no date</b>. The row at the bottom runs from <b>older</b> to <b>newer</b>. Drop each event into the gap where it belongs: before or after the ones already there? Fill a row to clear it. The events come from the site’s courses, from cuneiform to the web.</p>' +
    '<div class="rg-opts"><label><input type="checkbox" id="optcrt"' + (crtOn() ? " checked" : "") + '> Scanlines</label></div>' + howHTML();
}
function panelPlay(){
  document.getElementById("pz").hidden = false; document.getElementById("pz").innerHTML = PAUSE_SVG;
  document.getElementById("panel").innerHTML = '<p class="rg-note" id="note" aria-hidden="true"></p>';
}
function sizeCrt(){ if (scr) scr.classList.toggle("crt-on", crtOn()); }

/* ---------- results: score, accuracy, the rows in order, what you learned ---------- */
function results(){
  state = "res"; paused = false; AFX.musicStop(); R.session.off(); R.play(false); setDrop(false);
  var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  var st = store(), key = BOARD[G.mode], prev = AFX.top(st, key), isBest = G.score > 0 && (prev == null || G.score > prev), first = prev == null && G.score > 0;
  var entry = G.score > 0 ? AFX.add(st, key, G.score) : null;
  var ids = []; G.rows.forEach(function(r){ r.events.forEach(function(e){ ids.push(e.id); }); });
  cfg().recent = ids.concat(cfg().recent || []).slice(0, 40);   /* the next game avoids these when it can */
  ICA.save();
  var judged = G.log.length, acc = judged ? Math.round(100 * G.right / judged) : 0;
  var grade = AFX.grade(G.right, judged, 6);
  AFX.sfx(isBest ? "best" : G.wrongs === 0 ? "clear" : "end");
  var mood = (isBest && !first) || grade === "S" || grade === "A" ? "yay" : grade === "B" ? "hello" : "think";
  var line = grade === "S" ? (G.end === "ALL CLEAR!" ? "Every block in the right place. You’re a time traveler!" : "Every block you dropped was right!") + (first ? " First score saved, too." : isBest ? " And a new best!" : "") :
    first ? "First score saved! Play again to beat it." : isBest ? "New best! History is starting to line up for you." :
    grade === "A" ? "Sharp sense of time! Just a slip or two." : grade === "B" ? "Nice ordering. The dates above fix the tricky ones." : "Good practice. Read the hint, then think: older or newer?";
  /* notes: decks you slipped on first, then the others in the order played; three at most */
  var order = [], seen = {};
  G.log.filter(function(x){ return !x.ok; }).concat(G.log).forEach(function(x){ var d = CORE.BY[x.id].d; if (!seen[d]){ seen[d] = 1; order.push({d: d, id: x.ok ? null : x.id}); } });
  var used = {};   /* one link per lesson: a second note that would point to the same lesson links its deck's own lesson, or none */
  var notes = order.slice(0, 3).map(function(o){ var D = CORE.DK[o.d], e = o.id ? CORE.BY[o.id] : null, l = e && e.l && !used[e.l] ? e.l : !used[D.l] ? D.l : null, lt = l ? (CORE.LESSONS[l] || D.lt) : "";
    if (l) used[l] = 1;
    return '<li>' + esc(D.learn) + (e ? ' <i>' + esc(e.t) + ' (' + esc(e.yl) + ')</i>.' : '') + (l ? ' <a href="../quests/index.html#' + l + '">' + esc(lt) + '</a>' : '') + '</li>'; }).join("");
  var rows = G.rows.map(function(r, k){
    var evs = r.events.filter(function(e){ return r.marks[e.id]; }).slice().sort(function(a, b){ return a.y - b.y; });
    return '<div class="tl-row"><h4>ROW ' + (k + 1) + ' · ' + esc(CORE.DK[r.deck].tag) + '</h4><ol>' + evs.map(function(e){ var m = r.marks[e.id];
      var res = m === "anchor" ? '<span class="tl-an">given</span>' : m === "ok" ? '<span class="ok">✓ right</span>' : '<span class="no">✗ ' + (m === "late" ? "too late" : "too early") + '</span>';
      return '<li><b class="tl-y">' + esc(e.yl) + '</b><span class="tl-t">' + esc(e.t) + ' <a class="tl-src" href="' + esc(e.src) + '" target="_blank" rel="noopener" aria-label="Source for ' + esc(e.t) + ' (opens a new tab)">source</a></span>' + res + '</li>'; }).join("") + '</ol></div>'; }).join("");
  var brow = AFX.board(st, key).slice(0, 4), base = "../";
  var board = '<div class="rg-board" aria-label="Top five"><h3>WHICH CAME FIRST? · ' + esc(MODES.filter(function(m){ return m[0] === G.mode; })[0][1].toUpperCase()) + ' · TOP 5</h3>' +
    '<div class="brow mugi"><span>1</span><img src="' + base + 'shared/mascot/pixel/mugi-px-hello.webp" alt=""><span class="n">MUGI</span><span class="s">' + AFX.num(mugiTop(key)) + '</span></div>' +
    brow.map(function(e, i){ return '<div class="brow' + (e === entry ? ' you' : '') + '"><span>' + (i + 2) + '</span><span></span><span class="n">' + esc(e.n) + '</span><span class="s">' + AFX.num(e.s) + '</span></div>'; }).join("") + '</div>';
  var label = G.mode === "endless" ? "ENDLESS · " + G.rowsDone + " ROWS" : G.mode === "timeattack" ? "TIME ATTACK" : "NORMAL";
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh"><h2 class="rt" id="rh">WHICH CAME FIRST? · ' + esc(label) + '</h2>' +
    '<div class="endl' + (G.end === "ALL CLEAR!" ? '' : ' out') + '">' + esc(G.end) + '</div>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow"><div class="grade" aria-label="Grade ' + grade + '">' + grade + '</div><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>' +
    G.right + ' of ' + judged + ' placed right · accuracy ' + acc + '%<br>' + G.rowsDone + ' rows cleared · ' + G.perfect + ' perfect' + (G.timeBonus ? '<br>time bonus +' + AFX.num(G.timeBonus) : '') + '</div></div>' +
    '<div class="rg-rules tl-rows"><h3>YOUR ROWS, IN TIME ORDER</h3>' + rows + '</div>' +
    '<div class="rg-learn"><h3>WHAT YOU LEARNED</h3><ul>' + notes + '</ul></div>' + board +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt="Mugi"><p><b>Mugi:</b> ' + esc(line) + '</p></div>' +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. " + G.end + " Score " + G.score + ". You placed " + G.right + " of " + judged + " right. Accuracy " + acc + " percent.");
  var a = document.getElementById("again"); if (a) a.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
function confirmQuit(then){
  if (state !== "play" || !G || G.sub === "end"){ then(); return; }
  setPaused(true);
  var d = document.createElement("dialog"); d.className = "rg-dlg"; d.setAttribute("aria-labelledby", "qdt");
  d.innerHTML = '<h2 id="qdt">Quit Which Came First?</h2><p>Your score for this game won’t be saved.</p><div class="row"><button class="btn" value="stay" autofocus>Keep playing</button><button class="btn primary" value="quit">Quit</button></div>';
  document.body.appendChild(d);
  d.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) d.close(b.value); });
  d.addEventListener("close", function(){ var v = d.returnValue; d.parentNode.removeChild(d); if (v === "quit"){ AFX.musicStop(); R.session.off(); then(); } else { cv.focus({preventScroll: true}); } });
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}

function mount(){
  app = document.getElementById("app");
  app.innerHTML = '<div class="rg-bar"><a class="btn small bk" href="index.html" id="back">‹ Arcade</a><span class="gt">WHICH CAME FIRST?</span>' +
    '<button class="iconbtn" id="pz" aria-label="Pause" aria-pressed="false" hidden>' + PAUSE_SVG + '</button><span id="sndw" style="display:contents">' + sndBtns() + '</span></div>' + R.session.card("../") +
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="0" role="img" aria-label="Which Came First? game screen. Each block is read out with the row so far. Press left and right or a number to pick a gap, Space to drop, P to pause." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div>' +
    '<button type="button" class="tl-drop" id="drop" aria-label="Drop" hidden>DROP</button><div class="rg-menu" id="menu" hidden></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p>' +
    '<section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = document.getElementById("cv"); scr = document.getElementById("scr"); live = document.getElementById("live"); dropBtn = document.getElementById("drop");
  var cab = document.getElementById("cab");
  thumb = R.Pad(scr, cv, "Slide here to steer");
  screen = R.Screen(cv, W, H, {box: scr, thumb: 150, overlays: [scr.querySelector(".crt")], onFit: function(){ thumb.fit(); },
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});
  g = screen.ctx; sprites();
  /* the control zone: the row and everything under it. The card and the falling block above never take a touch. */
  inp = R.Input(scr, screen, {zone: .55, sens: 1.2, onTap: tapAt, onKey: function(k){
    if (k === " " || k === "Spacebar" || k === "ArrowDown" || k === "s" || k === "S" || (k === "Enter" && document.activeElement === cv)){ if (document.activeElement && document.activeElement.tagName === "BUTTON" && document.activeElement !== cv && document.activeElement !== dropBtn) return false; tapAt({key: true, tap: true}); return true; }
    if ((k === "p" || k === "P" || k === "Escape") && state === "play"){ setPaused(!paused); return true; }
    if (/^[1-7]$/.test(k) && state === "play" && !paused && G && G.sub === "live"){ aimAt(+k - 1); return true; }
    return false; }});
  scr.addEventListener("pointerdown", function(e){ downAt = {x: e.clientX, y: e.clientY}; });
  /* arrows step one gap per press (the key's own repeat moves on while it's held); Retro.Input keeps left / right for itself */
  document.addEventListener("keydown", function(e){
    var k = e.key, dir = k === "ArrowLeft" || k === "a" || k === "A" ? -1 : k === "ArrowRight" || k === "d" || k === "D" ? 1 : 0;
    if (!dir || e.altKey || e.ctrlKey || e.metaKey || state !== "play" || paused || !G || G.sub !== "live") return;
    var t = e.target; if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable) || document.querySelector("dialog[open]") || document.getElementById("sheetbg")) return;
    setLane(G.lane + dir);
  });
  /* DROP: pointerdown, so a thumb tap drops at once */
  dropBtn.addEventListener("pointerdown", function(e){ e.preventDefault(); R.unlock(); if (state === "demo"){ endDemo(); return; } if (state === "play" && !paused && G){ if (G.sub === "live") drop(); else tapAt({key: true, tap: true}); } });
  dropBtn.addEventListener("click", function(e){ if (e.detail === 0 && state === "play" && !paused) drop(); });
  loop = R.Loop(step, function(t){ draw(t); screen.present(); if ((state === "play" || state === "demo") && G) thumb.set(G.cur ? (laneX(G.lane) / W) : .5); }); loop.start();
  panelTitle(); sizeCrt();
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ setPaused(true); loop.stop(); } else loop.start(); });
  root.addEventListener("blur", function(){ if (state === "play") setPaused(true); });
  ICA.onSheet = function(open){ if (open && state === "play") setPaused(true); };
  ICA.onSettings = function(k){ if (k === "sound" || k === "vol"){ syncSnd(); AFX.applyVolume(); if (!AFX.soundOn()) AFX.musicStop(); } };
  app.addEventListener("click", function(e){
    var t;
    if ((t = e.target.closest("[data-tmode]"))){ setMode(t.getAttribute("data-tmode")); R.sfx("tick"); panelTitle(); var nb = app.querySelector('[data-tmode="' + modeOf() + '"]'); if (nb) nb.focus(); return; }
    if ((t = e.target.closest("[data-tdeck]"))){ cfg().deck = t.getAttribute("data-tdeck"); ICA.save(); R.sfx("tick"); panelTitle(); var db = app.querySelector('[data-tdeck="' + deckOf() + '"]'); if (db) db.focus(); return; }
    if (e.target.closest("#start")){ start(); return; }
    if (e.target.closest("#how")){ startDemo(toTitle); return; }
    if (e.target.closest("#again")){ start(); return; }
    if (e.target.closest("#quit")){ confirmQuit(toTitle); return; }
    if (e.target.closest("#pz")){ setPaused(!paused); return; }
    if (e.target.closest("#resume")){ setPaused(false); return; }
    if (e.target.closest("#snd")){ R.setSound(!AFX.soundOn()); syncSnd(); R.sfx("tick"); if (AFX.soundOn() && state === "play" && !paused) AFX.musicStart(song()); return; }
    if (e.target.closest("#mus")){ R.setMusic(!AFX.musicOn()); syncSnd(); if (AFX.musicOn() && state === "play" && !paused) AFX.musicStart(song()); return; }
    if ((t = e.target.closest("[data-brk]"))){ R.session.reset(); var bc = t.closest(".brk"); bc.parentNode.removeChild(bc); return; }
    if ((t = e.target.closest("#back, #back2"))){ if (state === "play" && G && G.sub !== "end"){ e.preventDefault(); confirmQuit(function(){ location.href = "index.html"; }); } }
  });
  app.addEventListener("change", function(e){ if (e.target.id === "optcrt"){ cfg().crt = e.target.checked; ICA.save(); sizeCrt(); } });
}

/* the music (owner, 11 Dec 2026): her mix "mix-lofirun" from shared/chipmusic-styles.js; the game's own tune "epoch" if that file is missing */
function song(){ var CM = root.ChipMusic; return CM && CM.has && CM.has("mix-lofirun") ? "mix-lofirun" : "epoch"; }
/* the game's own tune: F major, 136 bpm, a bright, patient lead over a bouncing bass (original, made with ChipMusic) */
if (root.ChipMusic && root.ChipMusic.add) root.ChipMusic.add("epoch", {bpm: 136, prog: ["F", "Dm", "Bb", "C", "F", "Am", "Bb", "C"], leadLen: .75,
  lead: [[77,1],[0,1],[81,1],[84,1],[81,2],[77,2], [74,1],[77,1],[81,2],[79,1],[77,1],[74,2], [70,1],[74,1],[77,1],[82,1],[81,2],[77,2], [79,2],[76,1],[72,1],[79,4],
         [84,1],[0,1],[81,1],[77,1],[84,2],[81,2], [76,1],[81,1],[84,1],[81,1],[88,2],[84,2], [82,1],[81,1],[77,1],[74,1],[77,2],[82,2], [76,2],[79,2],[84,4]],
  bass: [[0,0],[3,12],[4,0],[6,7],[8,0],[11,12],[12,0],[14,7]], k: [0,8,10], s: [4,12]});

root.WhichFirst = {mount: mount, CORE: CORE, TUNE: TUNE, ICONS: ICONS,
  /* for tests (tools/check_timeline.py) */
  _g: function(){ return G; }, _state: function(){ return state; }, _tap: function(){ tapAt({key: true, tap: true}); }, _drop: drop, _aim: aimAt,
  _demo: function(){ return demo; }, _start: start, _skipDemo: endDemo, _lanes: function(){ return G ? lanes() : 0; }, _wrap: wrap, _meas: meas,
  _new: function(mode, deck){ cfg().seen = true; setMode(mode); if (deck) cfg().deck = deck; start(); },
  /* runs the game without drawing, as fast as it goes, with bot(G, dt) called every step */
  _run: function(secs, bot){ var n = Math.round(secs * 120); for (var k = 0; k < n && (state === "play" || state === "demo"); k++){ if (bot) bot(G, 1 / 120); step(1 / 120); } return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);

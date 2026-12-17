/* IT CHICK Academy · Which Came First? (Arcade, retro games). A timeline game: signposts along a farm path.
   A row of events is a row of wooden signposts beside a winding path, from older (bottom left) to newer (top right).
   One new event comes at a time: the card at the top shows its label, icon and a one-line hint (its date stays
   hidden), and the IT Chick carries her signpost along the path. Move the chick (and the dashed "plant here" spot) to
   the place where it belongs, between which two signs?, and plant it. Right: it stays with a chime. Wrong: it cracks,
   shows its real date ("1377: before Gutenberg Bible") and moves to the correct place; in Time Attack and Endless that
   also costs an egg. A full row clears, and a perfect row (no slips) scores a combo. The time to plant runs down in
   the bar under the card (the old falling block's clock: same speeds, same speed bonus).
   Look (owner-approved mockup, Dec 2026, dev/arcade/signpost-art): sky, hills, fence, grass and flowers, a ChickPix
   pond, the cream path (ChickPix.pathTile); OLDER / NEWER buttons on their own strip under the field. The pixel art
   is drawn on the 160 x 240 screen; the words on the signs, the card and Mugi's note are drawn sharp on top of it in
   Silkscreen and VT323 (the text layer, flushText).
   The events live in data/arcade-timeline.js, in six decks tied to courses: Big picture (writing to the web, every
   continent), Design history (Visual Design, Unit 2), How English grew (How English Works), Computing (Digital
   Foundations, Making with Code), World institutions (Social Science Primers, International Studies) and Data and
   charts (Data Literacy). A row takes its events from one deck, all at least 10 years apart (100 before 500 CE).
   A standard game is 3 stages of 2 rows (about 2–3 minutes): rows of 4, then 5, then 6. Mixed (the default deck
   choice) plays one row from each deck, Big picture first.
   Modes (arcade.modes.timeline): Normal (no game clock, no eggs to lose; a wrong drop shows the date and slots in), Time Attack
   (210 seconds, 3 eggs, faster blocks), Endless (rows keep coming, faster; 3 eggs; a perfect row gives one back).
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
    {n: 4, name: "ROWS OF FOUR", text: "Plant each sign in its place on the path. Its date shows once it is planted."},
    {n: 5, name: "ROWS OF FIVE", text: "More spots now. Use the dates on the signs to decide."},
    {n: 6, name: "ROWS OF SIX", text: "The last stage. Before or after? Read the hint, then decide!"}];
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
    /* the anchor is in the middle of the time span more often than at an end, so early drops have two real sides */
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
  /* a short date for under a tile: an exact year, a short range, or c. + the middle (the full date, yl, says "about") */
  /* (BCE is shortened to BC here to fit between the tiles; the full date, yl, shows when a block lands and on the results) */
  function yr(v){ v = Math.round(v); return v < 0 ? (-v) + "BC" : String(v); }
  function shortYear(e){
    if (e.lo === e.hi) return yr(e.lo);
    if (/^about \d{3,4}$/.test(e.yl)) return "c." + e.yl.slice(6);
    if (e.lo >= 1000 && e.hi - e.lo <= 9 && Math.floor(e.lo / 100) === Math.floor(e.hi / 100)) return e.lo + "-" + String(e.hi).slice(2);
    var mid = (e.lo + e.hi) / 2, r = yr(Math.abs(mid) >= 1000 ? Math.round(mid / 50) * 50 : Math.round(mid / 10) * 10);
    return mid < 0 ? r : "c." + r;
  }
  /* the lessons the notes link to (site/data, Dec 2026) */
  var LESSONS = {"d1u2-l1": "A short history of graphic design: Writing, printing and the poster", "d1u2-l2": "A short history of graphic design: Arts and Crafts, Art Nouveau", "d1u2-l3": "A short history of graphic design: Bauhaus and modernism", "d1u2-l4": "A short history of graphic design: Swiss Style and the grid", "d1u2-l5": "A short history of graphic design: Traditions around the world: letters, pattern and symbol", "d1u2-l6": "A short history of graphic design: Traditions around the world: posters and print", "d1u2-l8": "A short history of graphic design: The computer and the web", "d1u2-l9": "A short history of graphic design: Today: screens, systems and inclusion", "e2u1-l2": "Thinking sociologically: Why sociology began", "e2u1-l6": "Thinking sociologically: Durkheim, Weber, Du Bois: two ways of knowing", "e2u5-l7": "What International Relations studies: Sovereignty, and the story of 1648", "e2u5-l9": "What International Relations studies: Many actors besides states", "e2u7-l1": "Cooperation, law and the global economy: The United Nations: a club with a rulebook", "e2u7-l10": "Cooperation, law and the global economy: Money across borders: the IMF, the World Bank and debt crises", "e2u7-l3": "Cooperation, law and the global economy: International law: where the rules come from", "e2u7-l4": "Cooperation, law and the global economy: Human rights: from a declaration to treaties and courts", "e2u7-l5": "Cooperation, law and the global economy: Trade: why countries trade, and the rules they made", "e2u7-l7": "Cooperation, law and the global economy: Regional organizations around the world", "e4u1-l11": "Global political history since 1900: The Third World project: from Bandung to a new economic order", "e4u1-l4": "Global political history since 1900: Decolonization: paths to independence, 1945–1975", "e4u1-l7": "Global political history since 1900: The League of Nations and the road to war, 1920–1939", "e4u11-l1": "Human rights in global politics: Where human rights come from", "e4u11-l2": "Human rights in global politics: The UN human rights machinery and regional systems", "e4u15-l1": "International political economy: trade, money and finance: IPE as a field: traditions, power and hegemony", "e4u16-l1": "Environment and climate governance: Ideas: commons, sustainability, the Anthropocene and justice", "e4u16-l2": "Environment and climate governance: The climate regime: from Rio to Paris, and the IPCC", "e4u16-l4": "Environment and climate governance: Beyond climate: ozone, biodiversity, oceans and plastics", "e4u17-l1": "The SDGs and the politics of global development: From the MDGs to the SDGs: how the 2030 Agenda was made", "e4u9-l1": "International organizations in depth: Why states create international organizations", "e4u9-l3": "International organizations in depth: The UN system in practice", "e5u1-l2": "Rules, usage and myths: How dictionaries decide what’s right", "e5u1-l3": "Rules, usage and myths: Five famous myths, with the evidence", "e5u1-l4": "Rules, usage and myths: Real rules, style choices and house style", "e5u1-l5": "Rules, usage and myths: One English, many Englishes", "e5u11-l1": "Spelling, punctuation and style: Why English spelling is irregular", "e5u5-l5": "Vocabulary in use: Loanwords and false friends", "t1u1-l1": "How computers work: What a computer is", "t1u1-l2": "How computers work: The processor and memory", "t1u1-l3": "How computers work: Bits and bytes", "t1u1-l4": "How computers work: Operating systems", "t1u11-l1": "Email, calendars and working together: Emails that get answered", "t1u4-l1": "Networks and the internet: Networks, the internet and packets", "t1u4-l4": "Networks and the internet: How the web works: requests and responses", "t2u1-l1": "How websites work: A web page is a set of files", "t2u1-l2": "How websites work: HTML, CSS and JavaScript", "t2u11-l1": "Thinking in algorithms: From a task to steps", "t2u3-l1": "Styling with CSS: Your first CSS rule", "t2u4-l1": "First steps in JavaScript: Meet JavaScript: your first lines", "t2u7-l1": "Git and GitHub: What version control is", "t2u8-l1": "Python basics: Meet Python", "t3u1-l10": "Reading numbers critically: The base rate changes everything", "t3u1-l7": "Reading numbers critically: Rates: fair comparisons between groups", "t3u10-l4": "Open data, FAIR and data ethics: Packaging your data the FAIR way", "t3u10-l5": "Open data, FAIR and data ethics: Data ethics: who counts and who is counted", "t3u2-l1": "Tidy data in spreadsheets: One row = one what?", "t3u4-l1": "Charts that tell the truth: What the eye reads best", "t3u4-l5": "Charts that tell the truth: Titles and notes that say the point", "t3u4-l6": "Charts that tell the truth: Parts of a whole: when a pie works", "t3u4-l8": "Charts that tell the truth: Lines, scatterplots and small multiples", "t3u5-l1": "Describing data: Seeing a distribution: dot plots and frequency tables", "t3u5-l11": "Describing data: When r misleads: curves, outliers and causes", "t3u5-l8": "Describing data: Five-number summaries and boxplots", "t3u6-l1": "Samples, uncertainty and inference: Sampling distributions and the standard error", "t3u6-l3": "Samples, uncertainty and inference: Hypothesis tests and p-values: a test by shuffling", "t3u6-l8": "Samples, uncertainty and inference: The two-sample t-test: from t to p", "t3u9-l1": "Databases and SQL: What a database is", "e2u1-l1": "Thinking sociologically: What sociology is", "e2u1-l7": "Thinking sociologically: Meanings, gender and intersectionality", "e2u10-l1": "Why people move: The first patterns: Ravenstein’s “laws”", "e2u2-l11": "Culture, society and the self: Agents of socialization across life", "e2u2-l13": "Culture, society and the self: Formal organizations and bureaucracy", "e2u2-l3": "Culture, society and the self: Types of societies", "e2u2-l4": "Culture, society and the self: Becoming a self", "e2u2-l6": "Culture, society and the self: Norms and sanctions", "e2u2-l9": "Culture, society and the self: Reality as a shared agreement", "e2u3-l10": "Inequality and difference: Why are some countries richer? Three theories", "e2u3-l2": "Inequality and difference: Income, wealth and class", "e2u3-l6": "Inequality and difference: Why people break rules: three lenses", "e2u3-l7": "Inequality and difference: Labels and stigma", "e2u4-l2": "Institutions and social change: Religion in society", "e2u4-l4": "Institutions and social change: Population: births, deaths and moves", "e2u4-l8": "Institutions and social change: Education: what schools teach and how they sort", "e2u5-l2": "What International Relations studies: What makes a state", "e2u5-l5": "What International Relations studies: Empires, and how Europe’s state system spread", "e2u7-l2": "Cooperation, law and the global economy: Regional organizations: why neighbors organize, and how deeply", "e2u8-l3": "War, peace and global challenges: Deterrence and nuclear weapons", "e2u9-l1": "Who moves, and how we count them: What migration studies is, and who counts as a migrant", "e4u1-l10": "Global political history since 1900: Détente and the end of the Cold War, 1960–1991", "e4u1-l2": "Global political history since 1900: The First World War and the Paris peace, 1914–1923", "e4u1-l3": "Global political history since 1900: The Cold War begins: blocs, bombs and historians, 1945–1963", "e4u10-l4": "International law in depth: The law of the sea and territory", "e4u10-l5": "International law in depth: International criminal justice and its critics", "e4u11-l3": "Human rights in global politics: Do human rights treaties work?", "e4u12-l5": "Security, conflict and peacebuilding: Asia-Pacific security architecture", "e4u13-l2": "Global governance beyond the state: Clubs and minilateralism: G7, G20, BRICS and the Quad", "e4u5-l1": "Culture in a global age: What “culture” means, and why IR turned to it", "e4u9-l5": "International organizations in depth: Legitimacy, effectiveness and contestation"};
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
  lives: 3, maxLives: 5,                                 /* eggs (the lives), Time Attack and Endless; Endless: a perfect row gives one back */
  clock: 210, rightSecs: 2,                              /* Time Attack: seconds for the 6 rows (the clock stops while a block is judged); a right drop adds 2 s */
  okSecs: .9, wrongSecs: 2.4, clearSecs: 2.2, stageSecs: 2.8, readySecs: 1.6, introSecs: 1.1, endSecs: 1.8,
  pts: {right: 100, speed: 100, streak: 25, row: 200, perfect: 300}
};
/* the screen: HUD (0-10), the card (CY, CH tall), the field (FTOP to STRIP), the OLDER / NEWER strip (STRIP to H).
   FY0 and LAND are the old falling block's start and end: the plant clock still runs from FY0 to LAND (same speeds).
   X0 / XW: the gaps as one line, for the thumb strip and the keys (laneX / laneAt); the path draws them as spots. */
var W = 160, H = 240, HUD = 11, CY = 12, CH = 41, FTOP = 54, STRIP = 218, FY0 = 74, LAND = 124, X0 = 5, XW = 150;
var MODES = [["normal", "Normal", "No game clock, and no eggs to lose. A sign in the wrong place shows its real date, then moves to the correct spot."],
  ["timeattack", "Time Attack", "You have 210 seconds for 6 rows, and less time to plant each sign than in Normal. Each correct sign adds 2 seconds. You have 3 eggs: a sign in the wrong place costs one. Any time left gives bonus points."],
  ["endless", "Endless", "Rows keep coming, faster each time. You have 3 eggs, and a perfect row wins one back."]];
var BOARD = {normal: "timeline.normal", timeattack: "timeline.timeattack", endless: "timeline.endless"};
var RM = R.reduced();

var app, cv, scr, screen, g, inp, loop, live, thumb, dropBtn, ctl, SP = {};
var out = null, lo2 = null, g1 = null, g2 = null, mouseAt = null, shk = {x: 0, y: 0};
var G = null, paused = false, state = "title", demo = null, title = {t: 0}, afterDemo = null;

function store(){ return ICA.load(); }
function cfg(){ var a = store().arcade; a.timeline = a.timeline || {}; return a.timeline; }
function modeOf(){ var m = (store().arcade.modes || {}).timeline; return BOARD[m] ? m : "normal"; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes.timeline = m; ICA.save(); }
function deckOf(){ var d = cfg().deck; return CORE.DK[d] ? d : "mixed"; }
function crtOn(){ var c = cfg(); return c.crt == null ? !RM : !!c.crt; }
function mugiTop(key){ return AFX.mugiScore(store(), key); }   /* Mugi's rung today (arcadefx.js) */
function esc(s){ return ICA.esc ? ICA.esc(s) : String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
function say(t){ if (!live) return; live.textContent = ""; setTimeout(function(){ live.textContent = t; }, 30); }

/* ---------- text: the shell's bitmap font; accents and ʻokina are drawn plain (the font has no accents) ---------- */
var PL = {};
function plain(s){ s = String(s); if (PL[s]) return PL[s]; var o = s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s; o = o.replace(/[ʻʼ‘’]/g, "'"); return (PL[s] = o); }
function txt(s, x, y, col, o){ return R.text(g, plain(s), x, y, col, o); }
function meas(s){ return R.measure(plain(s), 1); }
function wrap(s, w){ return R.wrap(plain(s), w, 1); }
function fit(s, w){ s = plain(s); if (R.measure(s, 1) <= w) return s; while (s.length > 1 && R.measure(s + "...", 1) > w) s = s.slice(0, -1); return s.replace(/[\s,:]+$/, "") + "..."; }

/* ---------- the text layer: sharp Silkscreen and VT323 over the pixel screen ----------
   The pixel art is drawn on the small screen (g); words on the signs, the card, Mugi's note and the strip are queued with
   ht() while it's drawn, then drawn at full resolution on the visible canvas after Retro.Screen copies the pixels up
   (flushText). Sizes and positions are in screen pixels; y is the middle of the capitals. Widths are measured once a
   string (at 100 px) and cleared when the web fonts arrive; a word too wide for its board is drawn smaller to fit. */
var FONT = {silk: '"Silkscreen","JetBrains Mono",ui-monospace,monospace', vt: '"VT323","JetBrains Mono",ui-monospace,monospace'};
var HT = [], HT2 = [], MQ = null, MW = {}, CAPH = {};
function mq(){ if (!MQ) MQ = document.createElement("canvas").getContext("2d"); return MQ; }
function fstr(f, wt, sz){ return (wt || 400) + " " + sz + "px " + FONT[f]; }
/* width of s at 1 px (the font's own spacing) */
function twid(s, f, wt){ var k = f + (wt || 400) + "\u0001" + s; if (MW[k] == null){ var q = mq(); q.font = fstr(f, wt, 100); MW[k] = q.measureText(s).width / 100; } return MW[k]; }
/* the height of the capitals at 1 px, so text can be centered on them whatever font arrived */
function capH(f, wt){ var k = f + (wt || 400); if (CAPH[k] == null){ var q = mq(), m; q.font = fstr(f, wt, 100); m = q.measureText("H0");
  CAPH[k] = m.actualBoundingBoxAscent ? m.actualBoundingBoxAscent / 100 : .7; } return CAPH[k]; }
function fontsArrived(){ MW = {}; CAPH = {}; WT = {}; }
/* words into lines of at most w screen px */
var WT = {};
function wrapT(s, f, wt, sz, w){ var k = s + "\u0001" + f + wt + sz + "\u0001" + w; if (WT[k]) return WT[k];
  var words = String(s).split(/\s+/), lines = [], cur = "";
  words.forEach(function(x){ var t = cur ? cur + " " + x : x; if (cur && twid(t, f, wt) * sz > w){ lines.push(cur); cur = x; } else cur = t; });
  if (cur) lines.push(cur); return (WT[k] = lines); }
/* the biggest size (from sz down to min) at which text fits w wide, in at most max lines, lines lh = capitals x k apart, in h high */
function fitBlock(s, f, wt, sz, min, w, h, max, k){
  for (;; sz -= .2){ var lines = wrapT(s, f, wt, sz, w), lh = capH(f, wt) * sz * k;
    if (sz <= min || (lines.length <= max && lines.length * lh <= h + lh * .25)) return {lines: lines.slice(0, max), sz: sz, lh: lh}; } }
/* queue a string: o = {f: "silk" | "vt", wt, sz, col, al: "left" | "center" | "right", mw (max width), top (the second queue, over the overlays)} */
function ht(s, x, y, o){ if (s == null || s === "") return; (o.top ? HT2 : HT).push({s: String(s), x: x, y: y, o: o}); }
function flushText(q, list, k, ox, oy){
  if (!list.length) return;
  q.save(); q.setTransform(k, 0, 0, k, ox * k, oy * k); q.textBaseline = "alphabetic";
  for (var i = 0; i < list.length; i++){ var t = list[i], o = t.o, sz = o.sz, w = twid(t.s, o.f, o.wt) * sz;
    if (o.mw && w > o.mw){ sz *= o.mw / w; }
    q.font = fstr(o.f, o.wt, sz); q.fillStyle = o.col || P.ink; q.textAlign = o.al || "left";
    if (o.sh){ q.fillStyle = o.sh; q.fillText(t.s, t.x + sz * .08, t.y + capH(o.f, o.wt) * sz / 2 + sz * .08); q.fillStyle = o.col || P.ink; }
    q.fillText(t.s, t.x, t.y + capH(o.f, o.wt) * sz / 2); }
  q.restore(); list.length = 0;
}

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
  var cp = R.sprites(); SP.mugi = cp.mugi; SP.chick = cp.chick; SP.step = cp.step; SP.happy = cp.happy || cp.chick; SP.wings = cp.wings || SP.happy; SP.bonk = cp.bonk || cp.chick;
  /* the lives are eggs (Bug Hunt's egg) */
  var EGG = ["..X..", ".XXX.", "XXXXX", "XXXXX", "XXXXX", ".XXX."]; SP.egg = R.sprite(EGG, {X: "#fff6e0"}); SP.egg0 = R.sprite(EGG, {X: "#6e4630"});
  SP.scene = buildScene();
}
function icon(e){ return SP["i_" + (e && e.ic)] || SP.i_book; }

/* ---------- the farm path (owner-approved mockup, Dec 2026; dev/arcade/signpost-art) ----------
   Three rows of path, 20 px tiles (ChickPix.pathTile): the bottom row runs right from the left edge (older), up the
   right side, left along the middle row, up the left side, and right along the top row off the right edge (newer).
   Signs stand on the grass above their row, posts in the path's edge; the chick walks on the path under them.
   TY: each row's top edge. SPAN: where a sign's middle may go in each row, so no board covers a bend of the path, and
   the corner over the right bend stays clear for the pond. DIST: how many signs go in each row (bottom, middle, top). */
var TY = [196, 148, 100], SPAN = [[26, 114], [46, 114], [26, 134]];
var DIST = [[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1], [1, 2, 1], [2, 1, 2], [2, 2, 2], [3, 2, 2]];
var SKY = "#bfe3f2", HILL1 = "#b4dc98", HILL2 = "#9ccf7d", WOOD = "#c98a4f", WOODHI = "#dfa86c", WOODSH = "#a8703c", GRAIN = "#b87b44", POST = "#8a5636", INK = "#2a1810";
/* the places for k things along the path, oldest first: {x (middle), y (the row's top edge), r (row)} */
var SLOTS = {};
function slots(k){ if (SLOTS[k]) return SLOTS[k];
  var d = DIST[Math.min(k, DIST.length - 1)], out = [];
  for (var r = 0; r < 3; r++){ var c = d[r], s = SPAN[r];
    for (var i = 0; i < c; i++){ var f = c === 1 ? .5 : i / (c - 1); out.push({x: r === 1 ? s[1] - f * (s[1] - s[0]) : s[0] + f * (s[1] - s[0]), y: TY[r], r: r}); } }
  while (out.length < k) out.push(out[out.length - 1]);
  return (SLOTS[k] = out); }
function mk(w, h){ var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
function grid(q, rows, X, Y, pal){ rows.forEach(function(r, j){ for (var i = 0; i < r.length; i++){ var col = pal[r[i]]; if (col){ q.fillStyle = col; q.fillRect(X + i, Y + j, 1, 1); } } }); }
/* the still part of the field, drawn once: sky, hills, trees, fence, grass and flowers, the path */
function buildScene(){
  var CP = root.ChickPix, c = mk(W, H), q = c.getContext("2d");
  q.fillStyle = P.night; q.fillRect(0, 0, W, H);
  if (!CP){ q.fillStyle = "#a9d18e"; q.fillRect(0, FTOP, W, STRIP - FTOP); return c; }
  var C = CP.C, K = C.K; CP.use(q);
  for (var y = 60, r = 0; y < STRIP; y += 20, r++) for (var x = 0, i = 0; x < W; x += 20, i++){ if (CP.hash(i + 5, r * 3 + 1) < .22) CP.flowers(x, y, i * 7 + r); else CP.grass(x, y, i * 3 + r * 11); }
  q.fillStyle = SKY; q.fillRect(0, FTOP, W, 14);
  for (x = 0; x < W; x++){ var h1 = 59 + Math.round(3 * Math.sin(x / 13 + 1)), h2 = 64 + Math.round(2.5 * Math.sin(x / 8)); q.fillStyle = HILL1; q.fillRect(x, h1, 1, 72 - h1); q.fillStyle = HILL2; q.fillRect(x, h2, 1, 72 - h2); }
  q.fillStyle = C.g1; q.fillRect(0, 71, W, 2);
  CP.tree(-3, 53); CP.tree(143, 54);
  /* the fence along the back of the field */
  q.fillStyle = K; q.fillRect(0, 66, W, 1); q.fillRect(0, 70, W, 1); q.fillStyle = "#b0773f"; q.fillRect(0, 67, W, 1); q.fillRect(0, 71, W, 1);
  for (x = 4; x < W; x += 12){ q.fillStyle = K; q.fillRect(x, 64, 3, 10); q.fillStyle = WOOD; q.fillRect(x + 1, 65, 1, 8); }
  CP.bush(48, 61); CP.bush(104, 62);
  /* the path: the two bends first, then the rows over them */
  [[140, 168], [140, 176], [0, 120], [0, 128]].forEach(function(t){ CP.pathTile(t[0], t[1], t[0] + t[1], [true, false, true, false]); });
  for (i = 0; i < 8; i++){ x = i * 20;
    CP.pathTile(x, TY[0], i, [i === 7, i < 7, false, true]);
    CP.pathTile(x, TY[1], i + 9, [i === 0, i < 7, i === 7, i > 0]);
    CP.pathTile(x, TY[2], i + 19, [false, true, i === 0, i > 0]); }
  /* faint arrows on the path: the way to newer */
  [[48, 0, 1], [96, 0, 1], [92, 1, -1], [44, 1, -1], [48, 2, 1], [96, 2, 1]].forEach(function(a){ var ax = a[0], ay = TY[a[1]] + 8;
    q.fillStyle = C.pe; for (var j = 0; j < 3; j++){ q.fillRect(ax + a[2] * j, ay + j, 1, 1); q.fillRect(ax + a[2] * j, ay + 4 - j, 1, 1); } });
  return c;
}
/* the moving part of the field: the pond (ChickPix.pond, like Chick Code's), drifting clouds, two birds, butterflies */
var CLOUD = ["..WWWW....", ".WWWWWWW..", "WWWWWWWWWW"], BFLY = [["P.P", ".K.", "P.P"], [".P.", ".K.", ".P."]];
function sceneLive(now){
  var CP = root.ChickPix, t = RM ? 0 : now / 1000;
  g.drawImage(SP.scene, 0, 0);
  if (CP){ CP.use(g, ["p"]); g.save(); g.translate(140, 124); CP.pond(RM ? 0 : now); g.restore(); }
  g.save(); g.beginPath(); g.rect(0, FTOP, W, 12); g.clip();
  [[6, 56, 2.2], [70, 58, 1.6], [124, 55, 2.6]].forEach(function(cl){ var x = Math.round(((cl[0] + t * cl[2]) % (W + 24)) - 12); grid(g, CLOUD, x, cl[1], {W: P.cream}); });
  [[100, 58], [110, 56]].forEach(function(b, i){ var x = Math.round(((b[0] - t * 3) % (W + 10) + W + 10) % (W + 10) - 5), up = RM || Math.floor(t * 3 + i) % 2;
    g.fillStyle = P.ink; g.fillRect(x, b[1] + (up ? 0 : 1), 1, 1); g.fillRect(x + 1, b[1] + 1, 1, 1); g.fillRect(x + 2, b[1] + (up ? 0 : 1), 1, 1); });
  g.restore();
  [[64, 84, "#f6968c"], [126, 134, "#ffd65c"], [36, 180, "#c0a8cc"]].forEach(function(b, i){
    var x = Math.round(b[0] + 16 * Math.sin(t * .5 + i * 2.1)), y = Math.round(b[1] + 4 * Math.sin(t * 1.3 + i));
    grid(g, BFLY[RM ? 0 : Math.floor(t * 6 + i) % 2], x, y, {P: b[2], K: P.ink}); });
}

/* ---------- pools ---------- */
var PARTS = [], POPS = [];
for (var i0 = 0; i0 < 60; i0++) PARTS.push({life: 0, x: 0, y: 0, vx: 0, vy: 0, c: "#fff"});
for (var j0 = 0; j0 < 8; j0++) POPS.push({life: 0, x: 0, y: 0, t: "", c: "#fff"});
function burst(x, y, n){ if (RM) return; var cols = [P.gold, P.teal, P.sage, P.cream, P.orange];
  for (var k = 0, m = 0; k < PARTS.length && m < n; k++){ var p = PARTS[k]; if (p.life > 0) continue; m++;
    var a = Math.random() * Math.PI * 2, v = 20 + Math.random() * 45; p.life = .5 + Math.random() * .35; p.x = x + (Math.random() - .5) * 20; p.y = y; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - 25; p.c = cols[k % 5]; } }
/* the little puff of dust when a sign is planted */
function dust(x, y){ if (RM) return; var cols = ["#e9d6ae", "#dcc59c", "#c4a77c", P.cream];
  for (var k = 0, m = 0; k < PARTS.length && m < 10; k++){ var p = PARTS[k]; if (p.life > 0) continue; m++;
    var s = m % 2 ? 1 : -1; p.life = .3 + Math.random() * .25; p.x = x + s * (2 + Math.random() * 3); p.y = y - Math.random() * 2; p.vx = s * (14 + Math.random() * 22); p.vy = -10 - Math.random() * 16; p.c = cols[k % 4]; } }
function popup(x, y, t, col){ for (var k = 0; k < POPS.length; k++){ var p = POPS[k]; if (p.life > 0) continue; p.life = 1; p.x = x; p.y = y; p.t = t; p.c = col || P.gold; return; } }

/* ---------- a game ---------- */
function newGame(mode, plan){
  var seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0, rng = R.rng(seed), deck = deckOf();
  G = {mode: mode, deck: deck, rng: rng, plan: plan || (mode === "endless" ? null : CORE.standard(rng, deck, cfg().recent || [])), recent: (cfg().recent || []).slice(0, 60), bag: [],
    k: -1, row: null, stage: 0, placed: [], cur: null, fy: FY0, speed: 0, lane: 0, ax: W / 2, keyT: 0, keyD: 0, t: 0, sub: "ready",
    lives: TUNE.lives, clock: TUNE.clock, score: 0, streak: 0, combo: 0, right: 0, drops: 0, wrongs: 0, perfect: 0, rowsDone: 0,
    log: [], rows: [], judge: null, toast: null, toastT: 0, shake: 0, end: "", endAfter: false, timeBonus: 0};
  POS = {}; say("Get ready!");
}
function rowLabel(){ return G.mode === "endless" ? "ROW " + (G.k + 1) : "ROW " + (G.k % CORE.ROWS_PER_STAGE + 1) + " OF " + CORE.ROWS_PER_STAGE; }
function rowSay(){ return G.mode === "endless" ? "Row " + (G.k + 1) : "Stage " + G.stage + ", row " + (G.k % CORE.ROWS_PER_STAGE + 1) + " of " + CORE.ROWS_PER_STAGE; }
/* a date for a screen reader: "1324–25" is read "1324 to 1325" */
function sy(yl){ return String(yl).replace(/(\d\d)(\d\d)–(\d\d)\b/g, "$1$2 to $1$3").replace(/–/g, " to "); }
function nextRow(){
  G.k++;
  if (G.plan && G.k >= G.plan.length) return over("ALL CLEAR!");
  if (G.mode === "timeattack" && G.clock <= 0) return over("TIME UP!");
  var r = G.plan ? G.plan[G.k] : CORE.endlessRow(G.rng, G.k, G.deck, G.recent, G.bag);
  r.ids.forEach(function(id){ G.recent.unshift(id); }); G.recent = G.recent.slice(0, 60);
  var newStage = r.stage !== G.stage && (G.mode !== "endless" || G.k < 6);
  G.stage = r.stage; G.row = {deck: r.deck, n: r.n, queue: r.queue.slice(), wrong: 0, events: [r.anchor].concat(r.queue)};
  G.placed = [r.anchor]; G.cur = null; G.judge = null; POS = {chick: POS.chick};
  G.rows.push({deck: r.deck, events: G.row.events, marks: {}});
  G.rows[G.rows.length - 1].marks[r.anchor.id] = "anchor";
  G.sub = newStage ? "stage" : "intro"; G.t = 0;
  var D = CORE.DK[r.deck];
  if (newStage) say("Stage " + G.stage + ": " + CORE.STAGES[G.stage].name.toLowerCase() + ". " + CORE.STAGES[G.stage].text);
  else say(rowSay() + ": " + D.name + ". It starts with " + r.anchor.t + ", " + sy(r.anchor.yl) + ".");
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
function placedText(){ return G.placed.map(function(e, i){ return (i + 1) + ". " + e.t + ", " + sy(e.yl); }).join("; "); }
function gapText(j){
  var a = G.placed[j - 1], b = G.placed[j];
  return "Spot " + (j + 1) + " of " + lanes() + ": " + (a && b ? "after " + a.t + " (" + sy(a.yl) + "), before " + b.t + " (" + sy(b.yl) + ")" : a ? "after " + a.t + " (" + sy(a.yl) + "), the newest" : "before " + b.t + " (" + sy(b.yl) + "), the oldest") + ".";
}
function announce(){ var e = G.cur; say("New sign: " + e.t + ". Hint: " + e.h + ". The row so far: " + placedText() + ". " + gapText(G.lane) + " Use the left and right arrow keys, or a number key, to pick a spot, then press Space to plant."); }
var gapSay = 0;
function setLane(j, quiet){ if (!G || !G.cur) return; var n = lanes(); j = R.clamp(j, 0, n - 1); if (j !== G.lane){ G.lane = j; G.moved = true; if (!quiet){ R.sfx("tick"); clearTimeout(gapSay); gapSay = setTimeout(function(){ if (G && G.cur && G.sub === "live") say(gapText(G.lane)); }, 250); } } G.ax = laneX(j); }
function toast(t, secs, spoken){ G.toast = t; G.toastT = secs || 2.4; say(spoken || t); }

function drop(){
  if (!G || G.sub !== "live" || !G.cur) return;
  var e = G.cur, c = CORE.slot(G.placed, e), j = G.lane, ok = j === c, frac = Math.max(0, 1 - (G.fy - FY0) / (LAND - FY0));
  G.judge = {e: e, j: j, c: c, ok: ok, x: laneX(j), from: G.fy};
  /* the sign goes in where the chick stands: a thud and a puff of dust */
  var at = POS.chick || slots(lanes())[j]; POS[e.id] = {x: at.x, y: at.y}; dust(at.x, at.y + 4);
  G.log.push({id: e.id, ok: ok, row: G.rows.length - 1, late: j > c});
  G.rows[G.rows.length - 1].marks[e.id] = ok ? "ok" : (j > c ? "late" : "early");
  if (ok){
    G.right++; G.streak++;
    var pts = TUNE.pts.right + Math.round(TUNE.pts.speed * frac) + TUNE.pts.streak * Math.min(6, G.streak - 1);
    if (G.mode === "endless") pts = Math.round(pts * (1 + .05 * G.k));
    if (G.mode === "timeattack") G.clock += TUNE.rightSecs;
    G.score += pts; R.sfx("pop", Math.min(10, G.streak - 1)); chime(); popup(at.x, at.y - 34, "+" + pts, P.gold); burst(at.x, at.y - 14, 14); spark(at.x, at.y - 14, 9);
    say("Correct! " + e.t + ": " + sy(e.yl) + ".");
  } else {
    G.wrongs++; G.streak = 0; G.row.wrong++; R.sfx("wrong"); if (!RM) G.shake = .25;
    var other = j > c ? G.placed[c] : G.placed[c - 1];
    var what = e.t + " (" + e.yl + ") comes " + (j > c ? "before " : "after ") + (other ? other.t + " (" + other.yl + ")" : "that") + ". " + (G.mode === "normal" ? "It moves to the correct place." : "You lose an egg.");
    toast(what, TUNE.wrongSecs, sy(what));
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
  if (perfect){ G.perfect++; G.combo++; bonus += TUNE.pts.perfect * G.combo; if (G.mode === "endless" && G.lives < TUNE.maxLives){ G.lives++; popup(W - 20, 16, "+1 EGG", P.cream); } }
  else G.combo = 0;
  if (G.mode === "endless") bonus = Math.round(bonus * (1 + .05 * G.k));
  G.score += bonus; G.clearBonus = bonus; G.clearPerfect = perfect;
  var lastOfStage = G.plan && (G.k % CORE.ROWS_PER_STAGE === CORE.ROWS_PER_STAGE - 1);
  G.clearText = G.plan && G.k === G.plan.length - 1 ? "ALL CLEAR!" : lastOfStage ? "STAGE CLEAR!" : "ROW CLEAR!";
  R.sfx("clear"); burst(W / 2, TY[1], 30);
  say(G.clearText.replace("!", "") + (perfect ? ". Perfect row! Streak: " + G.combo + " perfect " + (G.combo > 1 ? "rows" : "row") + " in a row" : "") + ". " + bonus + " points. In order: " + placedText() + ".");
  G.sub = "rowclear"; G.t = 0;
}
function over(label){
  if (G.sub === "end") return;
  if (G.mode === "timeattack" && label === "ALL CLEAR!" && G.clock > 0){ var tb = 10 * Math.ceil(G.clock); G.score += tb; G.timeBonus = tb; }
  G.end = label; G.sub = "end"; G.t = 0; AFX.musicStop(); R.session.off(); R.sfx(label === "ALL CLEAR!" ? "clear" : "lose");
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time’s up." : "All clear!");
}

/* ---------- one fixed step (1/120 s) ---------- */
function step(dt){
  if (state === "title"){ title.t += dt; return; }
  if (state === "demo"){ demoStep(dt); return; }
  if (state !== "play" || paused || !G) return;
  G.t += dt; if (G.shake > 0) G.shake -= dt; if (G.toastT > 0) G.toastT -= dt;
  particles(dt); steer(dt); place(dt);
  var sub = G.sub;
  if (sub === "ready"){ if (G.t > TUNE.readySecs) nextRow(); return; }
  if (sub === "stage"){ if (G.t > TUNE.stageSecs){ G.sub = "intro"; G.t = 0; say(rowSay() + ": " + CORE.DK[G.row.deck].name + ". It starts with " + G.placed[0].t + ", " + sy(G.placed[0].yl) + "."); } return; }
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
  else if (mouseAt && mouseAt.y >= FTOP && mouseAt.y < STRIP){ var m = nearLane(mouseAt.x, mouseAt.y); if (m !== G.lane) setLane(m, true); }
}
/* the signs and the chick move to their places along the path (at once with reduced motion).
   items(): what stands on the path, oldest first: the signs, with the chick carrying the new one in the gap it's at,
   or the sign just planted (it moves to the right place after a slip). POS: where each one is drawn now. */
var POS = {};
function items(){
  var L = G.placed.map(function(e){ return {k: e.id, e: e, t: "sign"}; });
  if (G.judge){ var J = G.judge; L.splice(!J.ok && G.t > 1.2 ? J.c : J.j, 0, {k: J.e.id, e: J.e, t: "judge"}); }
  else if (G.cur && (G.sub === "live" || state === "demo")) L.splice(Math.min(G.lane, G.placed.length), 0, {k: "chick", e: G.cur, t: "carry"});
  return L;
}
function place(dt){
  var L = items(), S = slots(L.length), k = RM ? 1 : Math.min(1, dt * 9), chickTo = null;
  L.forEach(function(it, i){ var s = S[i], p = POS[it.k]; if (!p) p = POS[it.k] = {x: s.x, y: s.y};
    p.x += (s.x - p.x) * k; p.y += (s.y - p.y) * k; if (it.t !== "sign") chickTo = p; });
  var C = POS.chick || (POS.chick = {x: 12, y: TY[0]});
  /* after planting, the chick steps aside, to the right of the sign's post */
  if (chickTo && chickTo !== C){ C.x += (chickTo.x + 12 - C.x) * k; C.y += (chickTo.y - C.y) * k; }
}
/* the gap whose spot is nearest a point on the screen (a tap, the mouse) */
function nearLane(x, y){ var n = lanes(), S = slots(n), best = 0, bd = 1e9;
  for (var j = 0; j < n; j++){ var dx = S[j].x - x, dy = (S[j].y - 4 - y) * 1.3, d = dx * dx + dy * dy; if (d < bd){ bd = d; best = j; } }
  return best; }
function aimAt(j){ if (!G || G.sub !== "live") return; setLane(j); }

/* ---------- the how-to demo (13 s): Mugi plays one sign ---------- */
var DEMO_T = 13;
function startDemo(then){
  afterDemo = then; state = "demo"; paused = false; R.play(true); R.unlock();
  newGame("normal", [{deck: "des", n: 2, stage: 1, anchor: CORE.BY["g-jikji"], queue: [CORE.BY["g-gute"]], ids: ["g-jikji", "g-gute"]}]);
  G.k = 0; G.stage = 1; G.row = {deck: "des", n: 2, queue: [], wrong: 0, events: [CORE.BY["g-jikji"], CORE.BY["g-gute"]]}; G.placed = [CORE.BY["g-jikji"]];
  G.rows = [{deck: "des", events: G.row.events, marks: {"g-jikji": "anchor"}}];
  G.cur = CORE.BY["g-gute"]; G.sub = "live"; G.fy = FY0 + 22; G.speed = 0; G.lane = 0; G.ax = laneX(0); G.t = 0;
  demo = {t: 0, dropped: false}; setDrop(true); screen.fit(); cv.focus({preventScroll: true});
  say("How to play. 1: read the card: an event and a hint. Its date is hidden. 2: the chick carries her sign along the path, from older to newer; move it to the place where it belongs in time. 3: plant it. Press Space to skip.");
}
function demoStep(dt){
  var d = demo; d.t += dt; G.t += dt; particles(dt); place(dt); if (G.toastT > 0) G.toastT -= dt;
  if (d.t > 5 && d.t < 6 && G.lane !== 1){ G.lane = 1; G.ax = laneX(1); R.sfx("tick"); }
  if (d.t > 7.4 && !d.dropped){ d.dropped = true; G.drops = 1; drop(); }
  if (G.sub === "judge" && G.t > TUNE.okSecs + .4){ G.placed.splice(G.judge.c, 0, G.judge.e); G.cur = null; G.judge = null; G.sub = "done"; }
  if (d.t > DEMO_T) endDemo();
}
function endDemo(){ if (state !== "demo") return; cfg().seen = true; ICA.save(); demo = null; var t = afterDemo; afterDemo = null; if (t) t(); else toTitle(); }
function demoCaption(){
  var t = demo.t;
  return t < 5 ? ["1. READ THE CARD", "An event and a hint. Its date is a secret!"] :
    t < 7.4 ? ["2. PICK A SPOT", "The path runs from older to newer. After Jikji (1377)?"] :
    t < 10.2 ? ["3. PLANT IT!", "If you’re correct, the sign stays and shows its date."] :
    ["YOUR TURN!", "A wrong spot shows the real date. Fill a row to clear it!"];
}

/* ---------- drawing ----------
   Three layers: the pixel screen (g1: field, signs, chick, HUD, card, strip), the sharp words over it (HT), then a
   clear pixel layer for what goes over everything (g2: sparks, banners, the how-to note, pause) and its words (HT2). */
function draw(now){
  g = g1;
  if (state === "title"){ drawTitle(now); g2.clearRect(0, 0, W, H); return; }
  if (!G) return;
  var sx = 0, sy = 0, i;
  if (G.shake > 0 && !RM){ sx = Math.random() < .5 ? -1 : 1; sy = Math.random() < .5 ? -1 : 0; }
  shk.x = sx; shk.y = sy;
  g.save(); g.translate(sx, sy);
  g.fillStyle = P.night; g.fillRect(-2, -2, W + 4, H + 4);
  sceneLive(now);
  signs(now);
  g.restore();
  hud(); card(); strip(now);
  /* the top layer */
  g = g2; g.clearRect(0, 0, W, H);
  for (i = 0; i < PARTS.length; i++){ var p = PARTS[i]; if (p.life <= 0) continue; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); }
  sparks();
  for (i = 0; i < POPS.length; i++){ var q = POPS[i]; if (q.life <= 0) continue; txt(q.t, q.x, q.y, q.c, {align: "center", shadow: P.ink}); }
  if (G.judge){ var J = G.judge, jp = POS[J.e.id]; if (jp) txt(J.ok ? "✓" : "✗", Math.round(jp.x), Math.round(jp.y) - 34, J.ok ? "#3d8a44" : P.red, {align: "center", shadow: P.cream}); }
  if (G.sub === "ready") big("GET READY!", P.gold, G.mode === "timeattack" ? "210 SECONDS" : G.mode === "endless" ? "ENDLESS" : "6 ROWS", 120);
  else if (G.sub === "stage") stageCard();
  else if (G.sub === "intro") introCard();
  else if (G.sub === "rowclear") big(G.clearText, P.gold, (G.clearPerfect ? "PERFECT ×" + G.combo + "  " : "") + "+" + G.clearBonus, 116);
  else if (G.sub === "end") big(G.end, G.end === "ALL CLEAR!" ? P.gold : P.pink, "", 120);
  if (state === "demo") demoOverlay();
  if (paused){ g.fillStyle = "rgba(34,20,14,.85)"; g.fillRect(0, 0, W, H); HT2.length = 0; }
  g = g1;
}
/* after Retro.Screen has copied the pixels up: the words, the top layer, its words */
function present(){
  screen.present(); var k = screen.k;
  flushText(out, HT, k, shk.x, shk.y);
  out.imageSmoothingEnabled = false; out.drawImage(lo2, 0, 0, W * k, H * k);
  flushText(out, HT2, k, 0, 0);
}
function pad6(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
function hud(){
  g.fillStyle = P.night2; g.fillRect(0, 0, W, HUD);
  txt(pad6(G.score), 4, 2, P.gold);
  if (G.mode === "timeattack"){ var s = Math.max(0, Math.ceil(G.clock)); txt(Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + s % 60, W / 2 + 6, 2, s <= 10 ? P.orange : P.cream, {align: "center"}); }
  else if (state !== "demo" && G.row) txt(rowLabel(), W / 2 + 6, 2, P.cream, {align: "center"});
  /* lives are eggs (as in Bug Hunt) */
  if (G.mode !== "normal"){ var max = Math.max(TUNE.lives, G.lives); for (var i = 0; i < max; i++) g.drawImage(i < G.lives ? SP.egg : SP.egg0, W - 3 - (max - i) * 7, 3); }
  else if (G.streak > 1) txt("×" + G.streak, W - 4, 2, P.teal, {align: "right"});
}
/* a wooden board with soft corners, a light top edge, grain and a shaded bottom */
function plank(x, y, w, h, fill){
  g.fillStyle = P.ink; g.fillRect(x + 1, y, w - 2, h); g.fillRect(x, y + 1, w, h - 2);
  g.fillStyle = fill || WOOD; g.fillRect(x + 1, y + 1, w - 2, h - 2);
  g.fillStyle = WOODHI; g.fillRect(x + 2, y + 1, w - 4, 1);
  g.fillStyle = WOODSH; g.fillRect(x + 1, y + h - 3, w - 2, 2);
  g.fillStyle = GRAIN; for (var k = 0; k < Math.floor(w / 14); k++){ var gx = x + 4 + ((k * 23 + y * 7) % Math.max(1, w - 12)), gy = y + 4 + (k * 5) % Math.max(1, h - 8); g.fillRect(gx, gy, 5, 1); }
}
/* the card: the new event's sign (icon, label, hint) with the time to plant it, or Mugi's note after a slip */
function card(){
  var y = CY, e = G.judge ? G.judge.e : G.cur;
  if (G.toast && G.toastT > 0){ note(G.toast, 3, y, W - 6, CH); return; }
  plank(3, y, W - 6, CH);
  g.fillStyle = "#6e4630"; [[6, y + 3], [W - 8, y + 3], [6, y + CH - 6], [W - 8, y + CH - 6]].forEach(function(n){ g.fillRect(n[0], n[1], 2, 2); });
  if (!e){ var D = G.row ? CORE.DK[G.row.deck] : null;
    if (D){ ht(D.tag, W / 2, y + 15, {f: "silk", wt: 700, sz: 6, col: INK, al: "center", mw: W - 20}); ht(D.course, W / 2, y + 28, {f: "vt", sz: 9, col: "#5a3020", al: "center", mw: W - 20}); }
    return; }
  g.fillStyle = P.ink; g.fillRect(7, y + 3, 20, 20); g.fillStyle = P.night2; g.fillRect(8, y + 4, 18, 18); g.drawImage(icon(e), 11, y + 7);
  /* the label beside the icon (1 or 2 lines), the hint under both (1 or 2 lines), each as big as fits */
  var T = fitBlock(e.t, "silk", 700, 5.6, 3.4, 122, 17, 2, 1.9), ly = y + 13 - (T.lines.length - 1) * T.lh / 2;
  T.lines.forEach(function(l, k){ ht(l, 31, ly + k * T.lh, {f: "silk", wt: 700, sz: T.sz, col: INK, mw: 122}); });
  var Hn = fitBlock(e.h, "vt", 400, 9, 5.6, 146, 12, 2, 1.5), hy = y + 29.5 - (Hn.lines.length - 1) * Hn.lh / 2;
  Hn.lines.forEach(function(l, k){ ht(l, 8, hy + k * Hn.lh, {f: "vt", sz: Hn.sz, col: "#4a2a1a", mw: 146}); });
  /* the time to plant: the old falling block's clock, as a bar along the bottom of the card */
  if (G.sub === "live" && state !== "demo"){ var f = Math.max(0, 1 - (G.fy - FY0) / (LAND - FY0)), bw = Math.round((W - 12) * f);
    g.fillStyle = "#6e4630"; g.fillRect(6, y + CH - 3, W - 12, 1); g.fillStyle = f < .3 ? P.orange : P.gold; g.fillRect(6, y + CH - 3, bw, 1); }
}
/* Mugi's note: cream paper with a folded corner, Mugi on the left, the words in VT323 (first line in red-brown) */
function note(text, x, y, w, h, top, head){
  var gg = g; g.fillStyle = P.ink; g.fillRect(x + 1, y, w - 2, h); g.fillRect(x, y + 1, w, h - 2);
  g.fillStyle = P.cream; g.fillRect(x + 1, y + 1, w - 2, h - 2);
  g.fillStyle = P.paper2; for (var i = 0; i < 6; i++) g.fillRect(x + w - 7 + i, y + 1, 1, i + 1);
  g.fillStyle = P.ink; for (i = 0; i < 6; i++) g.fillRect(x + w - 7 + i, y + 1 + i, 1, 1);
  g.fillStyle = "rgba(59,36,25,.08)"; for (var ly = y + 9; ly < y + h - 2; ly += 7) g.fillRect(x + 28, ly, w - 34, 1);
  if (SP.mugi) g.drawImage(SP.mugi, 0, 0, 20, Math.min(32, h - 6), x + 4, y + 3, 20, Math.min(32, h - 6));
  var tw = w - 36, hh = head ? 8 : 0, B = fitBlock(text, "vt", 400, 9.4, 5, tw, h - 7 - hh, 6, 1.55), y0 = y + hh + (h - hh) / 2 - (B.lines.length - 1) * B.lh / 2;
  if (head) ht(head, x + 28, y + 7, {f: "silk", wt: 700, sz: 5, col: "#8a3a22", mw: tw, top: top});
  B.lines.forEach(function(l, k){ ht(l, x + 28, y0 + k * B.lh, {f: "vt", sz: B.sz, col: k === 0 && !head ? "#8a3a22" : INK, mw: tw, top: top}); });
  g = gg;
}
/* ---------- signs ---------- */
var TSZ = 4.6, YSZ = 9.6;
function signW(e){ return Math.max(30, Math.min(48, Math.ceil(Math.max(twid(e.s, "silk", 700) * TSZ, twid(CORE.shortYear(e), "vt") * YSZ)) + 7)); }
/* a signpost: its post in the path's edge (ty = the row's top edge), the board above. mode: anchor (given), ok, fix
   (moved after a slip), crack (just planted in the wrong place), carry (in the chick's wings: "?" for the year) */
function sign(e, x, ty, mode, lift){
  var w = signW(e), cx = Math.round(x), bx = Math.round(x - w / 2), by = Math.round(ty - 24 - (lift || 0)), h = 18;
  if (mode !== "carry"){ g.fillStyle = "rgba(59,36,25,.25)"; g.fillRect(cx - 5, ty + 3, 11, 2);
    g.fillStyle = P.ink; g.fillRect(cx - 2, by + h - 1, 5, ty + 5 - (by + h - 1)); g.fillStyle = POST; g.fillRect(cx - 1, by + h - 1, 3, ty + 4 - (by + h - 1)); g.fillStyle = "#a8744f"; g.fillRect(cx - 1, by + h, 1, ty + 3 - (by + h)); }
  plank(bx, by, w, h, mode === "crack" ? "#d4987a" : WOOD);
  g.fillStyle = "#6e4630"; g.fillRect(bx + 2, by + 3, 1, 1); g.fillRect(bx + w - 3, by + 3, 1, 1);
  if (mode === "anchor"){ g.fillStyle = P.ink; g.fillRect(cx - 2, by - 1, 5, 3); g.fillStyle = P.gold; g.fillRect(cx - 1, by, 3, 1); }   /* the given sign: a gold tack */
  if (mode === "fix" || mode === "crack"){ g.fillStyle = P.red; g.fillRect(bx + w - 6, by + 1, 5, 1); g.fillRect(bx + w - 2, by + 1, 1, 5); }   /* a corner notch: moved after a slip */
  if (mode === "crack"){ g.fillStyle = P.ink; [[3, 1], [4, 2], [5, 3], [5, 4], [6, 5], [7, 6], [8, 7], [8, 8], [9, 9], [10, 10], [10, 11], [11, 12], [12, 13], [13, 14]].forEach(function(p){ g.fillRect(bx + p[0] + 4, by + p[1] + 1, 1, 1); }); }
  var yc = mode === "anchor" ? "#3b2419" : mode === "ok" ? "#1f5a2a" : mode === "carry" ? "#8a3a22" : "#9a2f1a";
  ht(e.s || "", x, by + 5.2, {f: "silk", wt: 700, sz: TSZ, col: INK, al: "center", mw: w - 5});
  ht(mode === "carry" ? "?" : CORE.shortYear(e), x, by + 11.8, {f: "vt", sz: YSZ, col: yc, al: "center", mw: w - 5});
  return w;
}
/* the dashed "plant here" spot: the outline of a sign and its post, where the carried one would go */
function ghost(x, ty, w){
  var bx = Math.round(x - w / 2), by = ty - 24, h = 18, cx = Math.round(x);
  g.fillStyle = "rgba(255,252,240,.38)"; g.fillRect(bx, by, w, h);
  g.fillStyle = "rgba(59,36,25,.75)";
  for (var i = 0; i < w; i += 4){ g.fillRect(bx + i, by, 2, 1); g.fillRect(bx + i, by + h - 1, 2, 1); }
  for (i = 0; i < h; i += 4){ g.fillRect(bx, by + i, 1, 2); g.fillRect(bx + w - 1, by + i, 1, 2); }
  for (i = by + h + 1; i < ty + 5; i += 3){ g.fillRect(cx - 3, i, 1, 2); g.fillRect(cx + 3, i, 1, 2); }
  g.fillStyle = "rgba(59,36,25,.3)"; g.fillRect(cx - 5, ty + 3, 11, 2);
}
/* the IT Chick (with her Prize Counter hat) standing on the path in front of x; feet on the path's lower edge */
function worn(spr, x, y){ var PZ = root.ICAPrizes; if (PZ && PZ.drawWorn) PZ.drawWorn(g, spr, x, y, 20); else g.drawImage(spr, x, y); }
/* peck sparkles from the Prize Counter (shared/prizes.js): a burst on a right answer, on the top layer (g2) */
function spark(x, y, n){ var PZ = root.ICAPrizes; if (PZ && PZ.sparkle && g2) try { PZ.sparkle(g2, x, y, {n: n}); } catch(e){} }
function sparks(){ var PZ = root.ICAPrizes; if (PZ && PZ.sparkles) try { PZ.sparkles(g2); } catch(e){} }
function chickAt(x, ty, spr){ g.fillStyle = "rgba(59,36,25,.25)"; g.fillRect(Math.round(x) - 7, ty + 18, 15, 2); worn(spr, Math.round(x) - 10, ty); }
/* everything on the path, back rows first: signs, the spot and the carried sign, the chick */
function signs(now){
  var L = items(), C = POS.chick, carry = null, judge = null, rows = [[], [], []];
  L.forEach(function(it){ var p = POS[it.k]; if (!p) return; var r = p.y < 124 ? 2 : p.y < 172 ? 1 : 0; rows[r].push(it); if (it.t === "carry") carry = it; if (it.t === "judge") judge = it; });
  [2, 1, 0].forEach(function(r){ rows[r].forEach(function(it){ var p = POS[it.k], mk = G.rows.length ? G.rows[G.rows.length - 1].marks[it.e.id] : "ok";
    if (it.t === "carry"){ ghost(p.x, Math.round(p.y), signW(it.e)); return; }
    if (it.t === "judge"){ var J = G.judge; sign(it.e, p.x, Math.round(p.y), J.ok ? "ok" : G.t <= 1.2 ? "crack" : "fix", Math.max(0, 5 - G.t * 45)); return; }
    sign(it.e, p.x, Math.round(p.y), mk === "anchor" ? "anchor" : mk === "ok" ? "ok" : "fix"); }); });
  if (!C) return;
  var moving = carry && Math.abs(slots(L.length)[L.indexOf(carry)].x - C.x) + Math.abs(slots(L.length)[L.indexOf(carry)].y - C.y) > 1.5;
  var step = !RM && Math.floor(now / 140) % 2, ty = Math.round(C.y);
  if (carry){ var bob = moving ? (step ? 1 : 0) : (!RM && Math.floor(now / 500) % 2 ? 1 : 0), cx = Math.round(C.x);
    g.fillStyle = P.ink; g.fillRect(cx - 2, ty - 12 - bob, 5, 18); g.fillStyle = POST; g.fillRect(cx - 1, ty - 12 - bob, 3, 17);
    chickAt(C.x, ty, moving && step ? SP.step : SP.chick);
    sign(carry.e, C.x, ty, "carry", 5 + bob); return; }
  if (judge){ var J = G.judge, spr = J.ok ? (G.t < .6 ? SP.wings : SP.happy) : SP.bonk; chickAt(C.x, Math.round(C.y), spr); return; }
  if (G.sub !== "end") chickAt(C.x, ty, SP.chick);
}
/* the strip under the field: the OLDER / NEWER buttons (HTML, over it) and, between them, the years around the spot */
function strip(now){
  var y = STRIP; g.fillStyle = P.night; g.fillRect(0, y, W, H - y); g.fillStyle = P.ink; g.fillRect(0, y, W, 1); g.fillStyle = "#4a2e20"; g.fillRect(0, y + 1, W, 1);
  var mx = W / 2, mw = 62;
  if (state === "demo") return;
  if (G.sub === "live" && G.cur){
    if (G.k === 0 && G.mode === "normal" && G.drops === 1 && G.t < 5 && !G.moved){
      ht(R.coarse() ? "TAP A SPOT ON THE PATH" : "USE ARROWS OR MOUSE", mx, y + 8, {f: "silk", sz: 3.6, col: P.gold, al: "center", mw: mw});
      ht(R.coarse() ? "THEN PRESS PLANT" : "SPACE OR CLICK TO PLANT", mx, y + 15, {f: "silk", sz: 3.6, col: P.gold, al: "center", mw: mw}); return; }
    var a = G.placed[G.lane - 1], b = G.placed[G.lane];
    ht(a ? CORE.shortYear(a) : "OLDEST", mx - 9, y + 11, {f: a ? "vt" : "silk", sz: a ? 9.4 : 3.6, col: a ? P.gold : P.stone3, al: "right", mw: 21});
    ht("?", mx, y + 11, {f: "vt", sz: 10, col: P.cream, al: "center"});
    ht(b ? CORE.shortYear(b) : "NEWEST", mx + 9, y + 11, {f: b ? "vt" : "silk", sz: b ? 9.4 : 3.6, col: b ? P.gold : P.stone3, al: "left", mw: 21});
    g.fillStyle = P.stone2; g.fillRect(mx - 6, y + 11, 2, 1); g.fillRect(mx + 5, y + 11, 2, 1);
    return; }
  if (G.row){ ht("STAGE " + G.stage + " · " + CORE.DK[G.row.deck].tag, mx, y + 8, {f: "silk", sz: 3.6, col: P.stone3, al: "center", mw: mw});
    ht(CORE.STAGES[G.stage].name, mx, y + 15, {f: "silk", sz: 3.6, col: P.stone3, al: "center", mw: mw}); }
}
function big(t, col, sub, y){ g.fillStyle = "rgba(34,20,14,.88)"; g.fillRect(0, y - 4, W, sub ? 34 : 22); var sc = R.measure(t, 2) > W - 10 ? 1 : 2; R.text(g, t, W / 2, y, col, {align: "center", scale: sc, shadow: P.ink}); if (sub) txt(sub, W / 2, y + 18, P.cream, {align: "center", shadow: P.ink}); }
/* a new row: its deck, and the event it starts with (named, with its date) */
function introCard(){
  var a = G.placed[0], y = 98; g.fillStyle = "rgba(34,20,14,.92)"; g.fillRect(0, y - 4, W, 50);
  R.text(g, rowLabel(), W / 2, y, P.cream, {align: "center", scale: 2, shadow: P.ink});
  txt(CORE.DK[G.row.deck].tag + ": STARTS WITH", W / 2, y + 18, P.stone3, {align: "center"});
  txt(fit(a.t + ", " + a.yl, W - 8), W / 2, y + 30, P.gold, {align: "center", shadow: P.ink});
}
function panelBox(x, y, w, h){ g.fillStyle = P.ink; g.fillRect(x + 2, y + 2, w, h); g.fillRect(x - 1, y - 1, w + 2, h + 2); g.fillStyle = P.paper; g.fillRect(x, y, w, h); }
function stageCard(){
  var S = CORE.STAGES[G.stage], lines = wrap(S.text, 120), h = 46 + lines.length * 9, y = 90;
  panelBox(14, y, W - 28, h);
  R.text(g, "STAGE " + G.stage, W / 2, y + 5, P.wood, {align: "center", scale: 2});
  g.fillStyle = P.ink; g.fillRect(14, y + 22, W - 28, 11); txt(S.name, W / 2, y + 24, P.gold, {align: "center"});
  lines.forEach(function(l, k){ txt(l, W / 2, y + 37 + k * 9, P.ink, {align: "center"}); });
}
/* the how-to: Mugi's cream note in the middle of the field (the middle row is empty in the demo) */
function demoOverlay(){
  var c = demoCaption(), x = 6, w = W - 12, h = 42, y = 124, t = demo.t;
  note(c[1], x, y, w, h, true, c[0]);
  if (t < 5) txt("▲", 140, CY + CH + 1, P.gold, {shadow: P.ink});
  txt(R.coarse() ? "TAP TO SKIP" : "SPACE TO SKIP", W - 6, y + h + 3, P.cream, {align: "right", shadow: P.ink});
  var bw = Math.round((w - 8) * Math.min(1, t / DEMO_T)); g.fillStyle = P.paper2; g.fillRect(x + 4, y + h - 3, w - 8, 1); g.fillStyle = P.gold2; g.fillRect(x + 4, y + h - 3, bw, 1);
}
/* the title: the logo on a big sign over the field, and the chick planting Gutenberg's Bible between Jikji and Morse */
var TT = {pos: {}};
function drawTitle(now){
  var t = title.t, i;
  g.fillStyle = P.night; g.fillRect(0, 0, W, H);
  sceneLive(now);
  /* the logo board on two posts */
  [16, W - 19].forEach(function(px){ g.fillStyle = P.ink; g.fillRect(px - 1, 50, 5, 18); g.fillStyle = POST; g.fillRect(px, 50, 3, 17); });
  plank(4, 6, W - 8, 46, "#a8703c");
  g.fillStyle = "#6e4630"; [[8, 9], [W - 10, 9], [8, 47], [W - 10, 47]].forEach(function(n){ g.fillRect(n[0], n[1], 2, 2); });
  R.text(g, "WHICH CAME", W / 2, 11, P.cream, {align: "center", scale: 2, shadow: P.ink});
  R.text(g, "FIRST?", W / 2, 27, P.gold, {align: "center", scale: 3, shadow: P.ink});
  /* the little story: the chick walks the Bible past Jikji, plants it before Morse; then again */
  var row = ["b-cune", "g-jikji", "b-morse"].map(function(id){ return CORE.BY[id]; }), gute = CORE.BY["g-gute"];
  var cyc = RM ? 4 : t % 7, lane = cyc < 1.6 ? 0 : cyc < 3 ? 1 : 2, planted = cyc >= 3.6, L = row.slice();
  if (planted) L.splice(2, 0, gute); else L.splice(lane, 0, null);
  var S = slots(4), k = RM ? 1 : .14, P2 = TT.pos;
  L.forEach(function(e, j){ var key = e ? e.id : "chick", p = P2[key] || (P2[key] = {x: S[j].x, y: S[j].y}); p.x += (S[j].x - p.x) * k; p.y += (S[j].y - p.y) * k; });
  if (planted && !P2._pl){ P2[gute.id] = {x: P2.chick.x, y: P2.chick.y}; P2._pl = 1; dust(P2.chick.x, P2.chick.y + 4); }
  if (!planted && P2._pl){ P2._pl = 0; delete P2[gute.id]; }
  [2, 1, 0].forEach(function(r){ L.forEach(function(e){ var p = P2[e ? e.id : "chick"]; if (!p || (p.y < 124 ? 2 : p.y < 172 ? 1 : 0) !== r) return;
    if (!e){ ghost(p.x, Math.round(p.y), signW(gute)); return; }
    sign(e, p.x, Math.round(p.y), e === gute ? "ok" : "anchor", e === gute ? Math.max(0, 5 - (cyc - 3.6) * 45) : 0); }); });
  var C = P2.chick, ty = Math.round(C.y);
  if (!planted){ var step = !RM && Math.floor(now / 140) % 2, cx = Math.round(C.x);
    g.fillStyle = P.ink; g.fillRect(cx - 2, ty - 12 - step, 5, 18); g.fillStyle = POST; g.fillRect(cx - 1, ty - 12 - step, 3, 17);
    chickAt(C.x, ty, step ? SP.step : SP.chick); sign(gute, C.x, ty, "carry", 5 + step); }
  else chickAt(C.x + 12, ty, cyc < 4.4 ? SP.wings : SP.happy);
  for (i = 0; i < PARTS.length; i++){ var p = PARTS[i]; if (p.life <= 0) continue; p.life -= 1 / 60; p.x += p.vx / 60; p.y += p.vy / 60; p.vy += 110 / 60; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); }
  /* the strip: the best score, the line, TAP TO START */
  g.fillStyle = P.night; g.fillRect(0, STRIP, W, H - STRIP); g.fillStyle = P.ink; g.fillRect(0, STRIP, W, 1);
  var b = AFX.top(store(), BOARD[modeOf()]);
  ht("Plant each event in its place in time!", W / 2, STRIP + 7, {f: "vt", sz: 8.4, col: P.cream, al: "center", mw: W - 8});
  /* TAP TO START and YOUR BEST share the line when both fit; when they don't, YOUR BEST shows while TAP TO START blinks off
     (with reduced motion TAP TO START stays, and YOUR BEST is in the panel under the screen) */
  /* the start card (Retro.StartCard) on the bottom of the screen: mode, deck, your best and Start */
}

/* ---------- page ---------- */
var PAUSE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 3 L17 10 L5 17 Z" fill="currentColor"/></svg>';
function setDrop(on){ if (dropBtn) dropBtn.hidden = !on; if (ctl) ctl.hidden = !on; }
function setPaused(b){
  if (state !== "play" || !G || G.sub === "end") b = false;
  if (paused === b) return; paused = b; var pz = document.getElementById("pz"), mn = document.getElementById("menu");
  if (pz){ pz.setAttribute("aria-pressed", String(b)); pz.setAttribute("aria-label", b ? "Resume" : "Pause"); pz.innerHTML = b ? PLAY_SVG : PAUSE_SVG; }
  if (mn){ mn.innerHTML = b ? menuHTML() : ""; mn.hidden = !b; }
  setDrop(!b);
  if (b){ R.sfx("pause"); AFX.musicStop(); R.session.off(); inp.left = inp.right = false; say("Paused."); var rb = document.getElementById("resume"); if (rb) rb.focus({preventScroll: true}); }
  else { inp.take(); R.session.on(); AFX.musicStart(song()); say("Game resumed."); cv.focus({preventScroll: true}); }
}
function howHTML(){
  return '<p class="rg-keys">' + (R.coarse() ? 'Tap a spot on the path, press <b>OLDER</b> or <b>NEWER</b>, or slide your thumb in the <b>strip under the screen</b> to move the chick. Then press <b>PLANT</b> to plant the sign. Taps on the card do nothing, so you can’t plant by accident.' :
    'Press the <kbd><span aria-hidden="true">←</span><span class="sr-only">left arrow</span></kbd> <kbd><span aria-hidden="true">→</span><span class="sr-only">right arrow</span></kbd> keys, the <b>OLDER</b> and <b>NEWER</b> buttons or <kbd>1</kbd>–<kbd>7</kbd>, or point at the path with the mouse, to move the chick. Press <kbd>Space</kbd>, <kbd><span aria-hidden="true">↓</span><span class="sr-only">down arrow</span></kbd> or click to plant the sign. <kbd>P</kbd> pauses.') + '</p>';
}
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume"><span aria-hidden="true">▶ </span>Resume</button>' + howHTML() +
    '<p class="rg-keys">The path runs from <b>older</b> (bottom left) to <b>newer</b> (top right). Read the event and its hint on the card, then plant its sign where it belongs. The years around your spot show between OLDER and NEWER.</p>' +
    '<div class="mrow"><button class="btn" id="quit">Game menu</button><a class="btn" href="index.html" id="back2" aria-label="Back to the Arcade"><span aria-hidden="true">‹ </span>Arcade</a></div></div>';
}
/* taps: the title screen starts; in a game a tap in the row area aims at that gap (DROP drops); taps on the card do nothing. A mouse click drops. */
var nudgeAt = 0, downAt = null;
function tapAt(i){
  R.unlock();
  if (state === "title") return;   /* the start card's Start button starts a game */
  if (state === "demo"){ endDemo(); return; }
  if (state !== "play" || paused || !G) return;
  if ((G.sub === "stage" || G.sub === "ready") && G.t > .6){ G.t = 99; return; }
  if ((G.sub === "rowclear" || G.sub === "judge" && !G.judge.ok) && G.t > 1.3){ G.t = 99; return; }
  if (G.sub !== "live") return;
  if (i.mouse){ if (mouseAt && mouseAt.y >= FTOP && mouseAt.y < STRIP) setLane(nearLane(mouseAt.x, mouseAt.y), true); drop(); return; }
  if (i.key){ drop(); return; }
  if (i.zone && downAt){ var sp = screen.toScreen(downAt.x, downAt.y); if (sp.y >= FTOP && sp.y < STRIP){ aimAt(nearLane(sp.x, sp.y)); return; } if (sp.y >= STRIP) return; }
  if (!i.zone && performance.now() - nudgeAt > 4000){ nudgeAt = performance.now(); toast("Tap a spot on the path, or use OLDER and NEWER, then press PLANT.", 2); }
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
function deckHint(d){ if (d === "mixed") return "One row from each deck, Big picture first."; var D = CORE.DK[d]; return (d === "big" ? "From across the site" : "From the course" + (/ and /.test(D.course) ? "s " : " ") + D.course) + " · " + CORE.EV.filter(function(e){ return e.d === d; }).length + " events."; }
var startCard = null;
function panelTitle(){
  var m = modeOf(), row = MODES.filter(function(x){ return x[0] === m; })[0], best = AFX.top(store(), BOARD[m]), dk = deckOf();
  document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML =
    '<div><h2 id="md-l">Mode</h2></div><div class="segs" role="group" aria-labelledby="md-l">' + MODES.map(function(x){ return '<button type="button" data-tmode="' + x[0] + '" aria-pressed="' + (x[0] === m) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" id="mdh" aria-live="polite">' + esc(row[2]) + '</p>' +
    '<div><h2 id="dk-l">Deck</h2></div><div class="segs" role="group" aria-labelledby="dk-l">' + [["mixed", "Mixed"]].concat(CORE.DECKS.map(function(D){ return [D.id, D.name]; })).map(function(x){ return '<button type="button" data-tdeck="' + x[0] + '" aria-pressed="' + (x[0] === dk) + '">' + esc(x[1]) + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" id="dkh" aria-live="polite">' + esc(deckHint(dk)) + '</p>' +
    '<div class="rg-best" id="best"><span>MUGI’S BEST <b>' + AFX.num(mugiTop(BOARD[m])) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    '<div class="rg-go"><button class="btn primary" id="start">START<span aria-hidden="true"> ▶</span></button><button class="btn" id="how">How to play</button></div>' +
    '<p class="intro">Events come one at a time, with a hint but <b>no date</b>. The IT Chick carries each one as a signpost along a farm path that runs from <b>older</b> (bottom left) to <b>newer</b> (top right). Plant it where it belongs: before or after the signs already there? Fill a row to clear it. The events come from the site’s courses, from the first writing to the web.</p>' +
    '<div class="rg-opts">' + R.crtOpt(crtOn()) + '</div>' + howHTML();
  if (startCard) startCard.refresh();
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
  var line = grade === "S" ? (G.end === "ALL CLEAR!" ? "Every sign in the correct place. You’re a time traveler!" : "Every sign you planted was correct!") + (first ? " First score saved, too." : isBest ? " And a new best!" : "") :
    first ? "First score saved! Play again to beat it." : isBest ? "New best! History is starting to line up for you." :
    grade === "A" ? "Sharp sense of time! Just a slip or two." : grade === "B" ? "Nice work! The dates above explain the tricky ones." : "Good practice. Read the hint, then think: older or newer?";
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
      var res = m === "anchor" ? '<span class="tl-an">start sign</span>' : m === "ok" ? '<span class="ok"><span aria-hidden="true">✓ </span>correct</span>' : '<span class="no"><span aria-hidden="true">✗ </span>placed ' + (m === "late" ? "too late" : "too early") + '</span>';
      return '<li><b class="tl-y"><span aria-hidden="true">' + esc(e.yl) + '</span><span class="sr-only">' + esc(sy(e.yl)) + '</span></b><span class="tl-t">' + esc(e.t) + ' <a class="tl-src" href="' + esc(e.src) + '" target="_blank" rel="noopener" aria-label="Source for ' + esc(e.t) + ' (opens a new tab)">source</a></span>' + res + '</li>'; }).join("") + '</ol></div>'; }).join("");
  var brow = AFX.board(st, key).slice(0, 4), base = "../";
  var board = '<div class="rg-board" aria-label="Top five"><h3>WHICH CAME FIRST? · ' + esc(MODES.filter(function(m){ return m[0] === G.mode; })[0][1].toUpperCase()) + ' · TOP 5</h3>' +
    AFX.boardRows(st, key, entry, base) + '</div>';
  var label = G.mode === "endless" ? "ENDLESS · " + G.rowsDone + " ROWS" : G.mode === "timeattack" ? "TIME ATTACK" : "NORMAL";
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh"><h2 class="rt" id="rh">WHICH CAME FIRST? · ' + esc(label) + '</h2>' +
    '<div class="endl' + (G.end === "ALL CLEAR!" ? '' : ' out') + '">' + esc(G.end) + '</div>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow"><div class="grade"><span class="sr-only">Grade </span>' + grade + (grade === "S" ? '<span class="sr-only">, the top grade</span>' : '') + '</div><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>' +
    G.right + ' of ' + judged + ' placed correctly · accuracy ' + acc + '%<br>' + G.rowsDone + ' rows cleared · ' + G.perfect + ' perfect' + (G.timeBonus ? '<br>time bonus +' + AFX.num(G.timeBonus) : '') + '</div></div>' +
    '<div class="rg-rules tl-rows"><h3>YOUR ROWS, IN TIME ORDER</h3>' + rows + '</div>' +
    '<div class="rg-learn"><h3>WHAT YOU LEARNED</h3><ul>' + notes + '</ul></div>' + board +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt=""><p><b>Mugi:</b> ' + esc(AFX.mugiSay(st, key, G.score, line)) + '</p></div>' +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. " + G.end + " Score " + G.score + ". You placed " + G.right + " of " + judged + " correctly. Accuracy " + acc + " percent.");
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
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="0" role="img" aria-label="Which Came First? game screen. Each new event is read out with the signs on the path so far. Use the left and right arrow keys, or a number key, to pick a spot. Press Space to plant the sign, and P to pause." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div>' +
    '<div class="tl-ctl" id="ctl" hidden><button type="button" class="tl-dir" id="older" tabindex="-1" aria-label="Older: move the chick back along the path"><span aria-hidden="true">◀ </span>OLDER</button><button type="button" class="tl-dir" id="newer" tabindex="-1" aria-label="Newer: move the chick forward along the path">NEWER<span aria-hidden="true"> ▶</span></button></div>' +
    '<button type="button" class="tl-drop" id="drop" aria-label="Plant" hidden>PLANT</button><div class="rg-menu" id="menu" hidden></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p>' +
    '<section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = document.getElementById("cv"); scr = document.getElementById("scr"); live = document.getElementById("live"); dropBtn = document.getElementById("drop"); ctl = document.getElementById("ctl");
  var cab = document.getElementById("cab");
  thumb = R.Pad(scr, cv, "Slide here to steer");
  screen = R.Screen(cv, W, H, {box: scr, thumb: 150, overlays: [scr.querySelector(".crt"), ctl], onFit: function(S){ thumb.fit(); ctl.style.setProperty("--k", S.scale + "px"); },
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});
  g = g1 = screen.ctx; out = cv.getContext("2d"); lo2 = mk(W, H); g2 = lo2.getContext("2d"); g2.imageSmoothingEnabled = false; sprites();
  /* the web fonts for the words on the signs: measure again once they're here */
  if (document.fonts && document.fonts.load){ Promise.all(["700 10px Silkscreen", "10px Silkscreen", "10px VT323"].map(function(f){ return document.fonts.load(f).catch(function(){}); })).then(fontsArrived);
    if (document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", fontsArrived); }
  /* the control zone: the field and everything under it. The card at the top never takes a touch. */
  inp = R.Input(scr, screen, {zone: FTOP / H, sens: 1.2, onTap: tapAt, onKey: function(k){
    if (k === " " || k === "Spacebar" || k === "ArrowDown" || k === "s" || k === "S" || (k === "Enter" && document.activeElement === cv)){ if (document.activeElement && document.activeElement.tagName === "BUTTON" && document.activeElement !== cv && document.activeElement !== dropBtn) return false; tapAt({key: true, tap: true}); return true; }
    if ((k === "p" || k === "P" || k === "Escape") && state === "play"){ setPaused(!paused); return true; }
    if (/^[1-7]$/.test(k) && state === "play" && !paused && G && G.sub === "live"){ aimAt(+k - 1); return true; }
    return false; }});
  scr.addEventListener("pointerdown", function(e){ downAt = {x: e.clientX, y: e.clientY}; });
  /* the mouse over the path points the chick at the nearest spot */
  scr.addEventListener("pointermove", function(e){ if (e.pointerType === "mouse") mouseAt = screen.toScreen(e.clientX, e.clientY); });
  scr.addEventListener("pointerleave", function(e){ if (e.pointerType === "mouse") mouseAt = null; });
  /* OLDER / NEWER: one spot along the path a press (pointerdown, so a thumb tap moves at once) */
  [["older", -1], ["newer", 1]].forEach(function(b){ var el = document.getElementById(b[0]);
    el.addEventListener("pointerdown", function(e){ e.preventDefault(); e.stopPropagation(); R.unlock(); mouseAt = null; if (state === "demo"){ endDemo(); return; } if (state === "play" && !paused && G && G.sub === "live") setLane(G.lane + b[1]); });
    el.addEventListener("click", function(e){ if (e.detail === 0 && state === "play" && !paused && G && G.sub === "live") setLane(G.lane + b[1]); }); });
  /* arrows step one gap per press (the key's own repeat moves on while it's held); Retro.Input keeps left / right for itself */
  document.addEventListener("keydown", function(e){
    var k = e.key, dir = k === "ArrowLeft" || k === "a" || k === "A" ? -1 : k === "ArrowRight" || k === "d" || k === "D" ? 1 : 0;
    if (!dir || e.altKey || e.ctrlKey || e.metaKey || state !== "play" || paused || !G || G.sub !== "live") return;
    var t = e.target; if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable) || document.querySelector("dialog[open]") || document.getElementById("sheetbg")) return;
    mouseAt = null; setLane(G.lane + dir);
  });
  /* DROP: pointerdown, so a thumb tap drops at once */
  dropBtn.addEventListener("pointerdown", function(e){ e.preventDefault(); R.unlock(); if (state === "demo"){ endDemo(); return; } if (state === "play" && !paused && G){ if (G.sub === "live") drop(); else tapAt({key: true, tap: true}); } });
  dropBtn.addEventListener("click", function(e){ if (e.detail === 0 && state === "play" && !paused) drop(); });
  startCard = R.StartCard(scr, cv, {
    groups: function(){ return [
      {label: "Mode", opts: MODES.map(function(x){ return [x[0], x[1]]; }), cur: modeOf(), set: function(m){ setMode(m); panelTitle(); }},
      {label: "Deck", select: true, opts: [["mixed", "Mixed"]].concat(CORE.DECKS.map(function(D){ return [D.id, D.name]; })), cur: deckOf(), set: function(d){ cfg().deck = d; ICA.save(); panelTitle(); }}]; },
    hint: function(){ return "Plant each event in its place in time! " + MODES.filter(function(x){ return x[0] === modeOf(); })[0][2]; },
    note: function(){ var b = AFX.top(store(), BOARD[modeOf()]); return b != null ? "Your best: " + AFX.num(b) : ""; },
    start: function(){ start(); }});
  loop = R.Loop(step, function(t){ draw(t); present(); startCard.frame(state === "title"); if ((state === "play" || state === "demo") && G) thumb.set(G.cur ? (laneX(G.lane) / W) : .5); }); loop.start();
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
  _demo: function(){ return demo; }, _start: start,
  /* the middle of gap j's spot on the path, in page px (for a test tap) */
  _spot: function(j){ var S = slots(lanes())[j], r = cv.getBoundingClientRect(); return [r.left + S.x * r.width / W, r.top + (S.y - 4) * r.height / H]; }, _skipDemo: endDemo, _lanes: function(){ return G ? lanes() : 0; }, _wrap: wrap, _meas: meas,
  _new: function(mode, deck){ cfg().seen = true; setMode(mode); if (deck) cfg().deck = deck; start(); },
  /* runs the game without drawing, as fast as it goes, with bot(G, dt) called every step */
  _run: function(secs, bot){ var n = Math.round(secs * 120); for (var k = 0; k < n && (state === "play" || state === "demo"); k++){ if (bot) bot(G, 1 / 120); step(1 / 120); } return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);

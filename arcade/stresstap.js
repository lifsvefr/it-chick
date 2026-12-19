/* IT CHICK Academy · Syllable Stomp (Arcade, retro games). A rhythm game for English word stress (US English).
   A word comes up as a row of crates, one crate per syllable (pho · tog · ra · pher), with no mark on the strong one.
   The card says what the word means and whether it's a noun, a verb or an adjective. The beat counts in (1 2 3 4), then
   the IT Chick hops from crate to crate, one syllable per beat. Tap the crate of the STRESSED syllable as the chick
   lands on it: PERFECT and GOOD are on the beat, OK is the right crate off the beat, MISS is the wrong crate.
   After each answer the browser's voice (en-US) says the word, and the strong syllable shows in capitals (phoTOGrapher).
   A slip shows Mugi's tip: the pattern behind the word (REcord / reCORD, -tion, -ic, -ity, compound nouns...).
   The words live in data/arcade-stress.js (198 words with CMU-style stress, checked by tools/check_stress.py).
   A standard game is 3 stages of 6 words (about 2 minutes):
     Stage 1 two beats (noun / verb pairs, two-syllable words, compound nouns), Stage 2 endings (-tion, -ic, -ical,
     -cian, strong endings like -eer), Stage 3 long words (-ity, -ian, -ogy and -graphy, word families).
   Modes (arcade.modes.stress): Normal (default: no timing, no eggs to lose; the chick hops the beats again and again until
   you tap a crate), Time Attack (on the beat; 90 seconds on the clock for 18 words, 3 eggs; time left is bonus),
   Endless (on the beat, faster every word; 3 eggs; 5 on-beat answers in a row give one back).
   Boards: arcade.boards["stress.<mode>"]. Tuning: TUNE below. Test: tools/check_stress.py. */
(function(root){
"use strict";
var DATA = (root && root.STRESS) || (typeof require !== "undefined" ? require("../data/arcade-stress.js") : null);

/* =====================================================================
   CORE: the word lists and the game plan (no DOM; tools/check_stress.py loads it in node)
   ===================================================================== */
var CORE = (function(){
  var WORDS = DATA.WORDS, PATS = DATA.PATTERNS, BY = {}, PAT = {};
  WORDS.forEach(function(w){ BY[w.id] = w; });
  PATS.forEach(function(p){ PAT[p.id] = p; });
  var STAGES = [null,
    {name: "TWO SYLLABLES", pats: ["nv", "two", "cmp", "odd"], text: "Most short nouns are strong on the 1st syllable, and most short verbs on the 2nd. Watch out: some words break the rule!"},
    {name: "ENDINGS", pats: ["tion", "ic", "ical", "cian", "end"], text: "Endings point to the stress: inforMAtion, fanTAStic. Some endings take the stress themselves: engiNEER. Words from stage 1 come back too."},
    {name: "LONG WORDS", pats: ["ity", "ian", "ogy", "fam"], text: "-ity, -ogy, -graphy: the stress is on the 3rd syllable from the end: phoTOGraphy. In word families, the stress can jump. Earlier words come back too."}];
  var PER_STAGE = 6;
  /* the rule: how many syllables from the end the stress falls for each ending */
  var FROM_END = {tion: 2, sion: 2, ic: 2, cian: 2, cial: 2, tial: 2, ical: 3, ity: 3, ian: 3, logy: 3, graphy: 3, grapher: 3, cracy: 3, meter: 3, ee: 1, eer: 1, ese: 1, ique: 1, oo: 1, oon: 1};
  /* the syllable the pattern predicts (-1 = no rule: word families are learned word by word) */
  function ruleStress(w){
    var n = w.syl.length;
    if (w.pat === "nv" || w.pat === "two") return w.pos === "v" ? n - 1 : 0;
    if (w.pat === "cmp") return 0;
    if (w.sx && FROM_END[w.sx]) return n - FROM_END[w.sx];
    return -1;
  }
  function shuffle(rng, a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* one word that matches f: not used in this game, not a form of a pair already used, words from recent games last */
  function pick(rng, f, used, avoid){
    var all = shuffle(rng, WORDS.filter(function(w){ return f(w) && !used[w.id] && !(w.pair && used["pair:" + w.pair]); }));
    var fresh = all.filter(function(w){ return avoid.indexOf(w.id) < 0; });
    var w = fresh[0] || all[0] || null;
    if (w){ used[w.id] = 1; if (w.pair) used["pair:" + w.pair] = 1; }
    return w;
  }
  function isP(p){ var a = p.split("|"); return function(w){ return a.indexOf(w.pat) > -1; }; }
  /* Looser stages (owner + Gemini, 19 Dec 2026: options 1 and 3).
     1. A full game is 3 stages of 6 words, drawn at random from the stage's patterns, at most 2 from one pattern
        (a noun / verb pair counts as one pattern and always comes side by side). The pair shows up in about half the
        games. From stage 2 on, 1 to 3 words come back from earlier stages.
     3. A one-stage game (the Stage option): 12 words from one stage's patterns only, at most 3 from one pattern. */
  var MAXPAT = {full: 2, one: 3};
  function patKey(w){ return w.pat; }
  function stageOwn(rng, st, n, used, avoid, cap, count){
    var pats = STAGES[st].pats, out = [];
    if (st === 1 && rng() < .5){
      /* the pair: a noun and its verb (same spelling), next to each other, in either order */
      var pairs = shuffle(rng, WORDS.filter(function(w){ return w.pair && w.pos === "n" && !used["pair:" + w.pair]; }));
      var fresh = pairs.filter(function(w){ return avoid.indexOf(w.id) < 0; }), nn = fresh[0] || pairs[0];
      if (nn){ var v = BY[nn.pair + "-v"]; used[nn.id] = used[v.id] = used["pair:" + nn.pair] = 1; count.nv = cap; out.push(rng() < .5 ? [nn, v] : [v, nn]); }
    }
    var tries = 0, size = function(){ return out.reduce(function(t, x){ return t + (Array.isArray(x) ? 2 : 1); }, 0); };
    while (size() < n && tries++ < 200){
      var open = pats.filter(function(p){ return (count[p] || 0) < cap; });
      if (!open.length) open = pats;
      var p = open[Math.floor(rng() * open.length)];
      var w = pick(rng, function(x){ return x.pat === p; }, used, avoid) || pick(rng, function(x){ return pats.indexOf(x.pat) > -1; }, used, avoid);
      if (w) p = w.pat;
      if (w){ count[p] = (count[p] || 0) + 1; out.push(w); }
    }
    shuffle(rng, out);
    var flat = []; out.forEach(function(x){ if (Array.isArray(x)) flat.push(x[0], x[1]); else flat.push(x); });
    return flat.slice(0, n).map(function(w){ return {w: w, stage: st}; });
  }
  /* avoid = word ids from the last games, used again only when needed; only = 1, 2 or 3 for a one-stage game */
  function standard(rng, avoid, only){
    var used = {}, plan = []; avoid = avoid || [];
    if (only) return stageOwn(rng, only, 12, used, avoid, MAXPAT.one, {});
    var count = {};
    for (var st = 1; st <= 3; st++){
      var back = st === 1 ? 0 : 1 + Math.floor(rng() * 3), own = stageOwn(rng, st, PER_STAGE - back, used, avoid, MAXPAT.full, count);
      var earlier = []; for (var e = 1; e < st; e++) earlier = earlier.concat(STAGES[e].pats);
      for (var k = 0; k < back; k++){
        var w = pick(rng, function(x){ return earlier.indexOf(x.pat) > -1 && x.pat !== "nv" && (count[x.pat] || 0) < MAXPAT.full + 1; }, used, avoid)
          || pick(rng, function(x){ return earlier.indexOf(x.pat) > -1 && x.pat !== "nv"; }, used, avoid);
        if (w){ count[w.pat] = (count[w.pat] || 0) + 1; own.push({w: w, stage: st}); }
      }
      if (st > 1) shuffle(rng, own);
      plan = plan.concat(own);
    }
    return plan;
  }
  /* Endless: stage 1 words first, then endings, then long words, then all mixed; no word again for a while */
  function endlessWord(rng, k, recent, only){
    var st = only || (k < 6 ? 1 : k < 14 ? 2 : k < 22 ? 3 : 1 + Math.floor(rng() * 3));
    var pats = STAGES[st].pats, p = pats[Math.floor(rng() * pats.length)], used = {};
    (recent || []).forEach(function(id){ used[id] = 1; });
    var w = pick(rng, isP(p), used, []) || pick(rng, function(){ return true; }, used, []) || WORDS[Math.floor(rng() * WORDS.length)];
    return {w: w, stage: st};
  }
  /* the word with the strong syllable in capitals: "re·CORD" */
  function marked(w, sep){ return w.syl.map(function(s, i){ return i === w.st ? s.toUpperCase() : s.toLowerCase(); }).join(sep == null ? "·" : sep); }
  var POS = {n: "noun", v: "verb", adj: "adjective"};
  return {WORDS: WORDS, PATS: PATS, BY: BY, PAT: PAT, STAGES: STAGES, PER_STAGE: PER_STAGE, FROM_END: FROM_END, POS: POS,
    ruleStress: ruleStress, shuffle: shuffle, standard: standard, endlessWord: endlessWord, marked: marked, LESSON: DATA.LESSON, LESSON_T: DATA.LESSON_T};
})();
if (typeof module !== "undefined" && module.exports) module.exports = CORE;
if (!root || !root.document) return;

/* =====================================================================
   GAME
   ===================================================================== */
var R = root.Retro, AFX = root.ArcadeFX, P = R.PAL, ICA = root.ICA;
var TUNE = {
  spb: {normal: .5, timeattack: .6, endless: .66, demo: .6},  /* seconds a beat */
  endlessFaster: .012, endlessMin: .42,                        /* Endless: each word a little faster, never under .42 s a beat */
  countIn: 4, normalCount: 2, normalGap: 3,                    /* beats before the first syllable; Normal loops the hop with a short rest */
  perfect: .09, good: .18,                                     /* seconds either side of the beat */
  lives: 3, maxLives: 5, heal: 5,                              /* eggs (the lives), Time Attack and Endless; Endless: 5 on-beat answers in a row give an egg back */
  clock: 90,                                                   /* Time Attack: seconds of beat time for the 18 words (the clock stops between words) */
  lateGrace: .3,                                               /* no tap this long after the last beat's window = a miss */
  okSecs: 1.15, wrongSecs: 2.9, stageSecs: 3.6, readySecs: 3.4, endSecs: 1.8,
  pts: {right: 100, perfect: 300, good: 200, ok: 80, streak: 25}
};
var W = 160, H = 240, HUD = 11, CY = 13, CH = 44, WY = 66, DOTY = 92, BY = 152, BH = 26, X0 = 4, XW = 152, GAP = 3, JY = 192, BAR = 219;
var MODES = [["normal", "Normal", "No timing, and no eggs to lose. The chick hops from crate to crate until you tap the strong one."],
  ["timeattack", "Time Attack", "Tap on the beat: 18 words, 90 seconds on the clock. You have 3 eggs, and a wrong crate costs one. Any time left gives bonus points."],
  ["endless", "Endless", "Tap on the beat. The words get faster each time. You have 3 eggs; 5 on-beat answers in a row win an egg back."]];
var BOARD = {normal: "stress.normal", timeattack: "stress.timeattack", endless: "stress.endless"};
var RM = R.reduced();

var app, cv, scr, screen, g, live, padsEl, loop, SP = {};
var G = null, paused = false, state = "title", demo = null, title = {t: 0}, afterDemo = null, litPad = -2;

function store(){ return ICA.load(); }
function cfg(){ var a = store().arcade; a.stress = a.stress || {}; return a.stress; }
function modeOf(){ var m = (store().arcade.modes || {}).stress; return BOARD[m] ? m : "normal"; }
var STAGE_OPTS = [["all", "All stages"], ["1", "Two syllables"], ["2", "Endings"], ["3", "Long words"]];
function stageOf(){ var v = cfg().stage; return STAGE_OPTS.some(function(x){ return x[0] === v; }) ? v : "all"; }
function stageNum(){ var v = stageOf(); return v === "all" ? 0 : +v; }
function setStage(v){ cfg().stage = v; ICA.save(); }
function stageHint(){ var n = stageNum(); return n ? " One stage: " + (modeOf() === "endless" ? "words from that stage only." : "12 words" + (modeOf() === "timeattack" ? " and 60 seconds." : ".")) + " Practice only: the score isn’t saved." : ""; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes.stress = m; ICA.save(); }
function crtOn(){ var c = cfg(); return c.crt == null ? !RM : !!c.crt; }
function mugiTop(key){ return AFX.mugiScore(store(), key); }   /* Mugi's rung today (arcadefx.js) */
function esc(s){ return ICA.esc ? ICA.esc(s) : String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
function say(t){ if (!live) return; live.textContent = ""; setTimeout(function(){ live.textContent = t; }, 30); }
/* stress for a screen reader: many screen readers ignore capitals, so "reCORD" is said in words */
var STRESSY = /([A-Za-z]*?)([A-Z]{2,})([a-z]*)/g;
function isStressy(m, a, c){ return /[a-z]/.test(a + c) && !/[A-Z]/.test(a); }
function srText(t){ return String(t).replace(STRESSY, function(m, a, b, c){ return isStressy(m, a, c) ? m.toLowerCase() + " (stress on " + b.toLowerCase() + ")" : m; }); }
function srHTML(t){ var out = "", last = 0; String(t).replace(STRESSY, function(m, a, b, c, at){ if (!isStressy(m, a, c)) return m;
    out += esc(t.slice(last, at)) + '<span aria-hidden="true">' + esc(m) + '</span><span class="sr-only">' + esc(m.toLowerCase() + " (stress on " + b.toLowerCase() + ")") + '</span>'; last = at + m.length; return m; });
  return out + esc(String(t).slice(last)); }
/* "re-CORD: the stress is on cord" */
/* a stressed word in HTML: the strong part bold and in capitals for the eye, the stress in words for a screen reader.
   srB("re", "cord", 1) = re<b>CORD</b>; srB("infor", "ma", "tion", 1): the part at index st is strong */
function srB(){ var parts = [].slice.call(arguments, 0, -1), st = arguments[arguments.length - 1];
  return '<span aria-hidden="true">' + parts.map(function(p, i){ return i === st ? "<b>" + esc(p.toUpperCase()) + "</b>" : esc(p); }).join("") + '</span><span class="sr-only">' +
    esc(parts.join("") + " (stress on " + parts[st] + ")") + '</span>'; }
function stressSay(w){ return CORE.marked(w, "-") + ": the stress is on " + w.syl[w.st].toLowerCase(); }
function txt(s, x, y, col, o){ return R.text(g, s, x, y, col, o); }
function meas(s, sc){ return R.measure(s, sc || 1); }
function wrap(s, w){ return R.wrap(s, w, 1); }
function rhythm(){ return G && G.mode !== "normal"; }

/* ---------- the voice: a recorded clip (word.audio) when there is one, else the browser's en-US voice ---------- */
var SPEECH = (function(){ try { return "speechSynthesis" in root && typeof root.SpeechSynthesisUtterance === "function"; } catch(e){ return false; } })();
var VOICE = null, DUCK = .45, clip = null;
function pickVoice(){
  if (!SPEECH) return; try {
    var v = root.speechSynthesis.getVoices() || [], us = v.filter(function(x){ return /^en[-_]US/i.test(x.lang); });
    us.sort(function(a, b){ function s(x){ return (/Google|Samantha|Aria|Jenny|Natural/i.test(x.name) ? 0 : 2) + (x.localService ? 0 : 1); } return s(a) - s(b); });
    VOICE = us[0] || null;
  } catch(e){}
}
function voiceOn(){ var c = cfg(); return c.voice == null ? true : !!c.voice; }
function canSpeak(){ return SPEECH || CORE.WORDS.some(function(w){ return w.audio; }); }
function speak(w){
  if (!w || !voiceOn() || !AFX.soundOn()) return;
  if (w.audio){ try { if (clip) clip.pause(); clip = new Audio((ICA.base || "../") + w.audio); var p = clip.play(); if (p && p.catch) p.catch(function(){}); } catch(e){} return; }
  if (!SPEECH) return;
  try {
    root.speechSynthesis.cancel();
    var u = new root.SpeechSynthesisUtterance(w.say || w.w); u.lang = "en-US"; if (VOICE) u.voice = VOICE; u.rate = .9;
    u.volume = Math.max(.2, Math.min(1, AFX.fxVol()));
    u.onstart = function(){ AFX.duckMusic(.2); }; u.onend = u.onerror = function(){ AFX.duckMusic(state === "play" ? DUCK : 1); };
    root.speechSynthesis.speak(u);
  } catch(e){}
}
/* iOS lets a page speak only after a tap has spoken once: a silent word on START */
function warmVoice(){ if (!SPEECH || !voiceOn()) return; try { var u = new root.SpeechSynthesisUtterance(" "); u.volume = 0; root.speechSynthesis.speak(u); } catch(e){} }

/* ---------- sprites and the farm ---------- */
function sprites(){
  var cp = R.sprites(); SP.chick = cp.chick; SP.step = cp.step; SP.happy = cp.happy; SP.wings = cp.wings; SP.bonk = cp.bonk; SP.mugi = cp.mugi;
  /* the lives are eggs (Bug Hunt's egg) */
  var EGG = ["..X..", ".XXX.", "XXXXX", "XXXXX", "XXXXX", ".XXX."]; SP.egg = R.sprite(EGG, {X: "#fff6e0"}); SP.egg0 = R.sprite(EGG, {X: "#6e4630"});
  var c = document.createElement("canvas"); c.width = W; c.height = H; var q = c.getContext("2d");
  q.fillStyle = P.night; q.fillRect(0, 0, W, H); q.fillStyle = P.dot;
  for (var y = 3; y < H; y += 9) for (var x = 3 + ((y / 9) % 2) * 5; x < W; x += 10) q.fillRect(x, y, 1, 1);
  /* a fence behind the crates, grass under them, soil below */
  q.fillStyle = P.woodDk; q.fillRect(0, BY - 30, W, 3); q.fillRect(0, BY - 16, W, 3);
  for (var px = 6; px < W; px += 22){ q.fillStyle = P.woodDk; q.fillRect(px, BY - 36, 5, 36); q.fillStyle = P.wood; q.fillRect(px + 1, BY - 35, 3, 1); }
  q.fillStyle = "#5e9e58"; q.fillRect(0, BY + BH, W, 3); q.fillStyle = "#3f7a46"; q.fillRect(0, BY + BH + 3, W, 1);
  for (var gx = 2; gx < W; gx += 7){ q.fillStyle = "#86c072"; q.fillRect(gx, BY + BH - 1, 1, 2); }
  q.fillStyle = "#3a2418"; q.fillRect(0, BY + BH + 4, W, 10);
  SP.floor = c;
}

/* ---------- pools ---------- */
var PARTS = [], POPS = [];
for (var i0 = 0; i0 < 60; i0++) PARTS.push({life: 0, x: 0, y: 0, vx: 0, vy: 0, c: "#fff"});
for (var j0 = 0; j0 < 6; j0++) POPS.push({life: 0, x: 0, y: 0, t: "", c: "#fff"});
function burst(x, y, n){ if (RM) return; var cols = [P.gold, P.teal, P.sage, P.cream, P.orange];
  for (var k = 0, m = 0; k < PARTS.length && m < n; k++){ var p = PARTS[k]; if (p.life > 0) continue; m++;
    var a = Math.random() * Math.PI * 2, v = 20 + Math.random() * 45; p.life = .5 + Math.random() * .35; p.x = x + (Math.random() - .5) * 16; p.y = y; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - 30; p.c = cols[k % 5]; } }
function popup(x, y, t, col){ for (var k = 0; k < POPS.length; k++){ var p = POPS[k]; if (p.life > 0) continue; p.life = 1; p.x = x; p.y = y; p.t = t; p.c = col || P.gold; return; } }

/* ---------- a game ---------- */
function newGame(mode, plan){
  var seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0, rng = R.rng(seed);
  var only = mode === "demo" ? 0 : stageNum();
  G = {mode: mode, rng: rng, only: only, plan: plan || (mode === "endless" ? null : CORE.standard(rng, cfg().recent || [], only)), recent: (cfg().recent || []).slice(0, 40),
    k: -1, stage: 0, cur: null, sub: "ready", t: 0, bt: 0, beat: -1, spb: TUNE.spb[mode] || .6, cursor: 0, judge: null,
    lives: TUNE.lives, clock: TUNE.clock * (plan || only ? (plan ? plan.length : 12) / 18 : 1), score: 0, streak: 0, bestStreak: 0, run: 0, right: 0, seen: 0, perfect: 0, good: 0, ok: 0, misses: 0,
    log: [], toast: null, toastT: 0, shake: 0, end: "", endAfter: false, timeBonus: 0, mood: null, moodT: 0, counted: false};
}
/* the 3-2-1 before the first word (like Dye Shed's serve countdown): GET READY! for 0.7 s, then 3, 2, 1 */
function countdown(){ if (!G || G.sub !== "ready" || !G.counted || G.t < .7) return 0; return Math.max(1, 3 - Math.floor((G.t - .7) / .9)); }
/* hear the word again after answering: a crate (or R) replays it and holds the next word a moment */
function replay(){ if (!G || !G.cur || !G.judge) return; R.unlock(); var was = cfg().voice; cfg().voice = true; speak(G.cur); cfg().voice = was; G.rp = true; }
/* Next: off the stage card (the first one leads to GET READY), or on from an answer */
function next(){
  if (state === "demo"){ demoNext(); return; }
  if (state !== "play" || paused || !G || G.t < .25) return;
  R.unlock();
  if (G.sub === "stage"){ if (G.k === 0 && !G.counted){ G.counted = true; G.sub = "ready"; G.t = 0; G.cd = 0; say("Get ready!"); } else startWord(); return; }
  if (G.sub === "result"){ if (G.endAfter) over("GAME OVER"); else nextWord(); }
}
/* the bar of big buttons over the bottom of the screen: what it shows now ("" = hidden) */
function barKey(){
  if (paused || !G) return "";
  if (state === "demo") return demo && demo.step !== 1 ? "demo" + demo.step : "";
  if (state !== "play") return "";
  if (G.sub === "stage") return "stage";
  if (G.sub === "result") return "result";
  return "";
}
var barWas = null, startCard = null;
function syncBar(){
  var bar = document.getElementById("stbar"); if (!bar) return;
  var k = barKey();
  if (k !== barWas){
    barWas = k; bar.hidden = !k;
    var hear = document.getElementById("sthear"), nx = document.getElementById("stnext");
    hear.hidden = !(k === "result" || k === "demo2");
    nx.innerHTML = k === "demo3" ? "Play<span aria-hidden=\"true\"> ▶</span>" : k === "stage" && G && G.k === 0 && !G.counted ? "Start<span aria-hidden=\"true\"> ▶</span>" : "Next<span aria-hidden=\"true\"> ▶</span>";
  }
  if (!k) return;
  /* sit on the bottom strip of the game screen (below the judge line), whatever size the screen is */
  var r = cv.getBoundingClientRect(), s = scr.getBoundingClientRect(), top = r.top - s.top + r.height * 209 / H, h = r.height * 29 / H;
  bar.style.left = (r.left - s.left) + "px"; bar.style.width = r.width + "px"; bar.style.top = top + "px"; bar.style.height = h + "px";
}
function wordLabel(){ return G.plan ? "WORD " + (G.k + 1) + " OF " + G.plan.length : "WORD " + (G.k + 1); }
function wordSay(){ return G.plan ? "Word " + (G.k + 1) + " of " + G.plan.length : "Word " + (G.k + 1); }
function nextWord(){
  G.k++;
  if (G.plan && G.k >= G.plan.length) return over("ALL CLEAR!");
  if (G.mode === "timeattack" && G.clock <= 0) return over("TIME UP!");
  var e = G.plan ? G.plan[G.k] : CORE.endlessWord(G.rng, G.k, G.recent, G.only);
  G.recent.unshift(e.w.id); G.recent = G.recent.slice(0, 40);
  var newStage = e.stage !== G.stage && (G.mode !== "endless" || G.k < 22);
  G.stage = e.stage; G.next = e.w;
  if (newStage){ G.sub = "stage"; G.t = 0; var S = CORE.STAGES[G.stage]; say("Stage " + G.stage + ": " + S.name.toLowerCase() + ". " + srText(S.text)); return; }
  startWord();
}
function spbNow(){ return G.mode === "endless" ? Math.max(TUNE.endlessMin, TUNE.spb.endless - TUNE.endlessFaster * G.k) : TUNE.spb[G.mode] || .6; }
function startWord(){
  var w = G.next; G.cur = w; G.next = null; G.sub = "word"; G.t = 0; G.bt = 0; G.beat = -1; G.judge = null; G.cursor = 0; G.toast = null; G.toastT = 0;
  var was = G.spb; G.spb = spbNow();
  if (G.mode === "endless" && G.k > 0 && G.k % 5 === 0 && G.spb < was) popup(W / 2, JY - 4, "SPEED UP!", P.orange);
  setPads(); litPad = -2;
  say(wordSay() + ". " + w.w + ", " + CORE.POS[w.pos] + ": " + w.g + ". " + w.syl.length + " syllables: " + w.syl.join(", ") + ". " +
    (rhythm() ? "Tap when the chick lands on the strong one, or press its number." : "Press the number of the strong syllable."));
}
function countIn(){ return G.mode === "normal" ? TUNE.normalCount : TUNE.countIn; }
/* the beat the chick is on: count-in beats first (negative syllable), then one beat per syllable; Normal loops */
function beatPos(){
  var n = G.cur.syl.length, ci = countIn(), b = G.bt / G.spb;
  if (G.mode === "normal"){ var L = ci + n + TUNE.normalGap; b = b % L; }
  return b - ci;   /* < 0: counting in; 0 = landing on syllable 1 */
}
function beatTime(i){ return (countIn() + i) * G.spb; }
function crateX(i, n){ var cw = (XW - GAP * (n - 1)) / n; return X0 + i * (cw + GAP); }
function crateW(n){ return (XW - GAP * (n - 1)) / n; }
function crateAt(x){ var n = G.cur.syl.length; for (var i = 0; i < n; i++){ var a = crateX(i, n); if (x < a + crateW(n) + GAP / 2) return i; } return n - 1; }
function toast(t, secs, spoken){ G.toast = t; G.toastT = secs || 2.6; say(spoken || t); }

/* a tap: b = a crate (0..n-1), or -1 = "the crate the chick is on" (Space, or a tap that isn't on a crate) */
function tap(b){
  if (!G || G.sub !== "word" || G.judge || !G.cur) return;
  var w = G.cur, n = w.syl.length;
  if (b < 0){
    if (!rhythm()) b = G.cursor;
    else { var p = G.bt / G.spb - countIn(); if (p < -.5) return; b = R.clamp(Math.round(p), 0, n - 1); }
  }
  b = R.clamp(b, 0, n - 1);
  if (b !== w.st){ judge(b, "miss", 0); return; }
  if (!rhythm()){ judge(b, "right", 0); return; }
  var d = G.bt - beatTime(w.st), ad = Math.abs(d);
  judge(b, ad <= TUNE.perfect ? "perfect" : ad <= TUNE.good ? "good" : "ok", d);
}
function judge(b, kind, d){
  var w = G.cur, ok = kind !== "miss", cx = b >= 0 ? crateX(b, w.syl.length) + crateW(w.syl.length) / 2 : W / 2;
  G.judge = {b: b, kind: kind, d: d, ok: ok}; G.seen++;
  G.log.push({id: w.id, b: b, kind: kind});
  if (ok){
    G.right++; G.streak++; G.bestStreak = Math.max(G.bestStreak, G.streak);
    var base = kind === "right" ? TUNE.pts.right : TUNE.pts[kind], pts = base + TUNE.pts.streak * Math.min(6, G.streak - 1);
    if (G.mode === "endless") pts = Math.round(pts * (1 + .04 * G.k));
    G.score += pts; if (kind !== "right") G[kind]++;
    if (kind === "perfect" || kind === "good"){ G.run++; if (G.mode === "endless" && G.run >= TUNE.heal){ G.run = 0; if (G.lives < TUNE.maxLives){ G.lives++; popup(W - 18, 16, "+1 EGG", P.cream); } } }
    else G.run = 0;
    R.sfx("pop", Math.min(10, G.streak - 1)); if (kind === "perfect" || kind === "right") chime();
    burst(cx, BY, kind === "perfect" ? 18 : 10); popup(cx, BY - 34, "+" + pts, P.gold); spark(cx, BY - 12, kind === "perfect" ? 10 : 7);
    G.mood = kind === "perfect" || kind === "right" ? "wings" : "happy"; G.moodT = .8;
    var tag = kind === "perfect" ? "Perfect!" : kind === "good" ? "Good!" : kind === "ok" ? "Right crate, but too " + (d < 0 ? "early." : "late.") : "Right!";
    say(tag + " " + stressSay(w) + ".");
  } else {
    G.misses++; G.streak = 0; G.run = 0; R.sfx("wrong"); if (!RM) G.shake = .25; G.mood = "bonk"; G.moodT = 1.2;
    var rule = CORE.PAT[w.pat].rule;
    toast(CORE.marked(w, "") + " (" + CORE.POS[w.pos] + "). " + rule, 1e9, "Not this one. " + stressSay(w) + ", the " + CORE.POS[w.pos] + ". " + srText(rule));
    if (G.mode === "timeattack" || G.mode === "endless"){ G.lives--; if (G.lives <= 0) G.endAfter = true; }
  }
  speak(w); markPads();
  G.sub = "result"; G.t = 0; G.rp = false;
}
function chime(){ if (!AFX) return; AFX.tone(R.mf(88), .06, .18, "triangle", .12); }
/* the beat: a woodblock tick to count in (a higher one on 4), then the same soft "dum" on every syllable, so the sound never gives the answer away */
function beatSound(i){
  if (!AFX) return;
  if (i < 0){ AFX.tone(R.mf(i === -1 ? 91 : 84), 0, .04, "square", .09); AFX.noise(0, .02, .08, 6000); }
  else { AFX.tone(R.mf(57), 0, .12, "triangle", .2, R.mf(52)); AFX.noise(0, .04, .1, 1400); }
}
function over(label){
  if (G.sub === "end") return;
  if (G.mode === "timeattack" && label === "ALL CLEAR!" && G.clock > 0){ var tb = 10 * Math.ceil(G.clock); G.score += tb; G.timeBonus = tb; }
  G.end = label; G.sub = "end"; G.t = 0; AFX.musicStop(); AFX.duckMusic(1); R.session.off(); R.sfx(label === "ALL CLEAR!" ? "clear" : "lose");
  setPads(true);
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time’s up." : "All clear!");
}

/* ---------- one fixed step (1/120 s) ---------- */
function step(dt){
  if (state === "title"){ title.t += dt; return; }
  if (state === "demo"){ demoStep(dt); return; }
  if (state !== "play" || paused || !G) return;
  common(dt);
  var sub = G.sub;
  /* the first stage card comes up at once; after it, GET READY and 3-2-1 before the first word */
  if (sub === "ready"){ if (!G.counted){ nextWord(); return; } var cd = countdown(); if (cd && cd !== G.cd){ G.cd = cd; R.sfx("tick"); say(String(cd)); } if (G.t > TUNE.readySecs) startWord(); return; }
  /* stage cards and answers wait for the player: Next (or Space) moves on */
  if (sub === "stage" || sub === "result"){ if (AUTO && G.t > (sub === "stage" ? TUNE.stageSecs : G.judge.ok ? TUNE.okSecs : TUNE.wrongSecs)) next(); return; }
  if (sub === "end"){ if (G.t > TUNE.endSecs) results(); return; }
  if (sub === "word"){
    if (G.mode === "timeattack"){ var before = Math.ceil(G.clock); G.clock -= dt; if (G.clock <= 10 && Math.ceil(G.clock) < before && G.clock > 0) R.sfx("tick"); if (G.clock <= 0){ G.clock = 0; over("TIME UP!"); return; } }
    wordStep(dt);
  }
}
function common(dt){
  G.t += dt; if (G.shake > 0) G.shake -= dt; if (G.toastT > 0) G.toastT -= dt; if (G.moodT > 0) G.moodT -= dt;
  for (var k = 0; k < PARTS.length; k++){ var p = PARTS[k]; if (p.life <= 0) continue; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 110 * dt; }
  for (k = 0; k < POPS.length; k++){ var q = POPS[k]; if (q.life <= 0) continue; q.life -= dt * .9; q.y -= 12 * dt; }
}
function wordStep(dt){
  G.bt += dt;
  var b = Math.floor(G.bt / G.spb + 1e-6);
  if (b > G.beat){ G.beat = b; var n = G.cur.syl.length, ci = countIn(), i = b - ci;
    if (G.mode === "normal"){ var L = ci + n + TUNE.normalGap; i = (b % L) - ci; }
    if (i < n) beatSound(i); }
  if (rhythm() && G.sub === "word" && G.bt > beatTime(G.cur.syl.length - 1) + TUNE.good + TUNE.lateGrace) judge(-1, "miss", 0);
}

/* ---------- the how-to demo (13 s): Mugi plays one word ---------- */
/* tools/check_stress.py only: AUTO moves past stage cards, answers and demo steps by itself, so its bots can play whole games (players always press Next) */
var AUTO = false;
function startDemo(then){
  afterDemo = then; state = "demo"; paused = false; R.play(true); R.unlock(); warmVoice();
  newGame("demo", [{w: CORE.BY["record-v"], stage: 1}]); G.k = 0; G.stage = 1; G.next = CORE.BY["record-v"]; startWord();
  demo = {t: 0, step: 0, tapped: false}; screen.fit(); cv.focus({preventScroll: true});
  demoSay();
}
/* four steps; 0, 2 and 3 wait for Next, step 1 plays the beat and the chick's tap by itself */
function demoStep(dt){
  var d = demo; d.t += dt; common(dt);
  if (d.step === 1 && G.sub === "word"){
    wordStep(dt);
    if (!d.tapped && G.bt >= beatTime(G.cur.st)){ d.tapped = true; tap(G.cur.st); }
  }
  if (d.step === 1 && G.sub === "result" && G.t > 1.2){ d.step = 2; d.t = 0; demoSay(); }
  else if (AUTO && d.step !== 1 && d.t > 2) demoNext();
}
function demoNext(){ if (!demo || demo.step === 1 || demo.t < .25) return; R.unlock(); if (demo.step === 3){ endDemo(); return; } demo.step++; demo.t = 0; demoSay(); }
function demoSay(){ var c = demoCaption(); say(c[0].replace(/^\d\. /, "") + ". " + c[1]); }
function endDemo(){ if (state !== "demo") return; cfg().seen = true; ICA.save(); demo = null; try { if (SPEECH) root.speechSynthesis.cancel(); } catch(e){} var t = afterDemo; afterDemo = null; if (t) t(); else toTitle(); }
function demoCaption(){
  var s = demo.step;
  return s === 0 ? ["1. READ THE WORD", "Noun or verb? The card tells you. Here: a VERB."] :
    s === 1 ? ["2. FEEL THE BEAT", "1 2 3 4, then the chick hops one syllable a beat."] :
    s === 2 ? ["3. TAP THE STRONG ONE!", "This verb is strong on syllable 2: to reCORD. Tap Hear again to listen."] :
    ["4. YOUR TURN!", "No timing in Normal mode: tap the strong crate. The game waits for you."];
}

/* ---------- drawing ---------- */
function draw(now){
  if (state === "title"){ drawTitle(now); return; }
  if (!G) return;
  var sx = 0, sy = 0, i;
  if (G.shake > 0 && !RM){ sx = Math.random() < .5 ? -1 : 1; sy = Math.random() < .5 ? -1 : 0; }
  g.save(); g.translate(sx, sy);
  g.drawImage(SP.floor, 0, 0);
  if (G.cur && (G.sub === "word" || G.sub === "result")){ crates(); chick(); wordLine(); dots(); }
  card(); hud();
  for (i = 0; i < PARTS.length; i++){ var p = PARTS[i]; if (p.life <= 0) continue; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); }
  sparks();
  for (i = 0; i < POPS.length; i++){ var q = POPS[i]; if (q.life <= 0) continue; txt(q.t, q.x, q.y, q.c, {align: "center", shadow: P.ink}); }
  if (state !== "demo") judgeLine(); bottomBar();
  if (G.sub === "ready" && G.counted){ var cd = countdown(); big(cd ? String(cd) : "GET READY!", P.gold, G.mode === "timeattack" ? "YOU HAVE 90 SECONDS." : G.mode === "endless" ? "HOW FAR CAN YOU GO?" : (G.plan ? G.plan.length + " WORDS." : "GET READY!"), 96); }
  else if (G.sub === "stage") stageCard();
  else if (G.sub === "end") big(G.end, G.end === "ALL CLEAR!" ? P.gold : P.pink, "", 100);
  if (state === "demo") demoOverlay();
  if (paused){ g.fillStyle = "rgba(34,20,14,.85)"; g.fillRect(0, 0, W, H); }
  g.restore();
}
function pad6(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
function hud(){
  g.fillStyle = P.night2; g.fillRect(0, 0, W, HUD);
  txt(pad6(G.score), 4, 2, P.gold);
  if (G.mode === "timeattack"){ var s = Math.max(0, Math.ceil(G.clock)); txt(Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + s % 60, W / 2 + 6, 2, s <= 10 ? P.orange : P.cream, {align: "center"}); }
  else if (state !== "demo" && G.k >= 0) txt(wordLabel(), W / 2 + 6, 2, P.cream, {align: "center"});
  /* lives are eggs (as in Bug Hunt) */
  if (G.mode === "timeattack" || G.mode === "endless"){ var max = Math.max(TUNE.lives, G.lives); for (var i = 0; i < max; i++) g.drawImage(i < G.lives ? SP.egg : SP.egg0, W - 3 - (max - i) * 7, 3); }
  else if (G.streak > 1) txt("×" + G.streak, W - 4, 2, P.teal, {align: "right"});
}
/* the card: noun / verb / adjective and the meaning, or Mugi's tip after a slip */
function card(){
  var y = CY;
  if (G.toast && G.toastT > 0){
    g.fillStyle = P.ink; g.fillRect(3, y, W - 6, CH); g.fillStyle = P.night2; g.fillRect(4, y + 1, W - 8, CH - 2);
    if (SP.mugi) g.drawImage(SP.mugi, 0, 0, 20, 16, 6, y + 5, 20, 16);
    var lines = wrap(G.toast, 124).slice(0, 4), y0 = y + (lines.length >= 4 ? 3 : lines.length === 3 ? 8 : 13);
    lines.forEach(function(l, k){ txt(l, 30, y0 + k * 10, k === 0 ? P.gold : P.cream); });
    return;
  }
  g.fillStyle = P.ink; g.fillRect(3, y, W - 6, CH); g.fillStyle = P.paper; g.fillRect(4, y + 1, W - 8, CH - 2);
  var w = G.cur || G.next;
  if (!w || G.sub === "stage" || G.sub === "ready"){ txt("SYLLABLE STOMP", W / 2, y + 10, P.wood, {align: "center"}); txt("Find the strong syllable!", W / 2, y + 24, P.stone2, {align: "center"}); return; }
  var pos = CORE.POS[w.pos].toUpperCase(), pw = meas(pos) + 6;
  g.fillStyle = w.pos === "v" ? P.teal : w.pos === "adj" ? P.pink : P.gold; g.fillRect(6, y + 4, pw, 11);
  txt(pos, 9, y + 6, P.ink);
  txt(w.syl.length + " SYLLABLES", W - 8, y + 6, P.stone2, {align: "right"});
  var gl = wrap(w.g, 148).slice(0, 2);
  gl.forEach(function(l, k){ txt(l, 6, y + 20 + k * 10, P.ink); });
}
/* the word over the crates: plain before the tap, then with the strong syllable in capitals */
function wordLine(){
  var w = G.cur, done = !!G.judge, sc = 2;
  var parts = w.syl.map(function(s, i){ return done && i === w.st ? s.toUpperCase() : s; });
  var dotW = done ? 4 : 0, tw = function(s){ return parts.reduce(function(a, p){ return a + meas(p, s); }, 0) + dotW * s * (parts.length - 1); };
  if (tw(2) > W - 8) sc = 1;
  var x = Math.round(W / 2 - tw(sc) / 2), y = WY;
  parts.forEach(function(p, i){
    var col = done ? (i === w.st ? P.gold : P.stone3) : P.cream;
    txt(p, x, y, col, {scale: sc, shadow: P.ink}); x += meas(p, sc);
    if (done && i < parts.length - 1){ g.fillStyle = P.stone2; g.fillRect(x + sc, y + 3 * sc, sc, sc); x += dotW * sc; }
  });
}
/* the count-in: four lamps that light on 1 2 3 4 (rhythm modes) */
function dots(){
  if (!rhythm() || G.judge) return;
  var p = G.bt / G.spb, ci = countIn();
  if (p >= ci + .5) return;
  for (var i = 0; i < ci; i++){ var x = W / 2 - (ci * 14) / 2 + i * 14 + 7, on = p >= i;
    g.fillStyle = P.ink; g.fillRect(x - 5, DOTY - 1, 10, 11); g.fillStyle = on ? (i === ci - 1 ? P.orange : P.gold) : P.stone2; g.fillRect(x - 4, DOTY, 8, 9);
    txt(String(i + 1), x, DOTY + 1, on ? P.ink : P.night2, {align: "center"}); }
}
function crates(){
  var w = G.cur, n = w.syl.length, cw = crateW(n), J = G.judge, bp = beatPos(), lit = Math.floor(bp + .5);
  var litOn = !J && bp > -.5 && (bp + .5) % 1 < .6 && lit < n ? lit : -1;
  var sc = w.syl.every(function(s){ return meas(s, 2) <= cw - 6; }) ? 2 : 1;
  for (var i = 0; i < n; i++){
    var x = Math.round(crateX(i, n)), cwi = Math.round(crateX(i, n) + cw) - x, y = BY, strong = J && i === w.st, wrong = J && !J.ok && i === J.b;
    if (strong) y -= 3;
    var fill = strong ? P.gold : i === litOn ? P.wood2 : P.wood, edge = strong ? P.gold2 : wrong ? P.red : i === litOn ? P.gold : P.ink;
    g.fillStyle = edge; g.fillRect(x, y, cwi, BH + (strong ? 3 : 0));
    g.fillStyle = fill; g.fillRect(x + 1, y + 1, cwi - 2, BH - 2 + (strong ? 3 : 0));
    g.fillStyle = strong ? P.gold2 : P.woodDk; g.fillRect(x + 2, y + BH - 5 + (strong ? 3 : 0), cwi - 4, 1); g.fillRect(x + 2, y + 4, cwi - 4, 1);
    var s = strong ? w.syl[i].toUpperCase() : w.syl[i], ss = meas(s, sc) <= cwi - 4 ? sc : 1;
    txt(s, x + cwi / 2, y + Math.round((BH - 7 * ss) / 2), strong ? P.ink : P.cream, {align: "center", scale: ss, shadow: strong ? null : P.woodDk});
    if (wrong){ txt("✗", x + cwi - 4, y + 2, P.red, {align: "right"}); }
    if (!J && G.mode === "normal" && i === G.cursor && G.keyUsed){ g.fillStyle = P.gold; g.fillRect(x, BY + BH, cwi, 2); }
    if (!J && i < 9 && !R.coarse()) txt(String(i + 1), x + cwi / 2, BY + BH + 6, P.stone3, {align: "center"});
  }
}
/* a chick sprite with the hat from the Prize Counter if one is worn (shared/prizes.js ICAPrizes.drawWorn) */
function worn(spr, x, y){ var PZ = root.ICAPrizes; if (PZ && PZ.drawWorn) PZ.drawWorn(g, spr, x, y); else g.drawImage(spr, x, y); }
/* peck sparkles from the Prize Counter (shared/prizes.js): a burst over the chick on a right answer */
function spark(x, y, n){ var PZ = root.ICAPrizes; if (PZ && PZ.sparkle) try { PZ.sparkle(g, x, y, {n: n}); } catch(e){} }
function sparks(){ var PZ = root.ICAPrizes; if (PZ && PZ.sparkles) try { PZ.sparkles(g); } catch(e){} }
/* the chick: bobs on the count-in, then hops one crate a beat and lands on each syllable */
function chick(){
  var w = G.cur, n = w.syl.length, cw = crateW(n), bp = G.judge ? (G.judge.b >= 0 ? G.judge.b : n - 1) : beatPos(), x, y = BY - 20, hop = 0;
  function cx(i){ return crateX(i, n) + cw / 2; }
  if (bp < -1){ x = cx(0); hop = 3 * Math.sin(Math.PI * (((bp % 1) + 1) % 1)); }
  else if (bp < 0){ x = cx(0); hop = 10 * Math.sin(Math.PI * (bp + 1)); }
  else if (bp < n - 1){ var i = Math.floor(bp), f = bp - i; x = cx(i) + (cx(i + 1) - cx(i)) * f; hop = 14 * Math.sin(Math.PI * f); }
  else { x = cx(n - 1); }
  if (G.judge && G.judge.ok && G.t < .5) hop = 8 * Math.sin(Math.PI * G.t / .5);
  if (G.judge && G.judge.b >= 0 && G.judge.b === w.st) y -= 3;
  if (RM) hop = 0;
  var s = G.moodT > 0 && G.mood && SP[G.mood] ? SP[G.mood] : hop > 4 ? SP.step || SP.chick : SP.chick;
  if (s) worn(s, Math.round(x - 10), Math.round(y - hop));
}
function judgeLine(){
  if (!G.cur) return;
  if (G.judge && G.sub === "result"){
    var J = G.judge, t = {perfect: "PERFECT!", good: "GOOD!", ok: "OK", right: "RIGHT!", miss: J.b < 0 ? "TOO SLOW!" : "MISS"}[J.kind];
    var col = {perfect: P.gold, good: P.teal, ok: P.cream, right: P.gold, miss: P.pink}[J.kind];
    R.text(g, t, W / 2, JY + 2, col, {align: "center", scale: 2, shadow: P.ink});
    if (J.kind === "ok") txt("RIGHT SYLLABLE, BUT " + (J.d < 0 ? "EARLY" : "LATE"), W / 2, JY + 15, P.stone3, {align: "center"});
    return;
  }
  if (G.sub === "word" && !(state === "demo")){
    var blink = RM || Math.floor(G.t * 2) % 2 === 0;
    if (G.mode === "normal" && blink) txt("TAP THE STRONG CRATE", W / 2, JY + 6, P.gold, {align: "center"});
    if (rhythm() && G.bt / G.spb < countIn()) txt("GET THE BEAT…", W / 2, JY + 6, P.stone3, {align: "center"});
  }
}
function bottomBar(){
  g.fillStyle = P.night2; g.fillRect(0, BAR, W, H - BAR); g.fillStyle = P.ink; g.fillRect(0, BAR, W, 1);
  if (state === "demo") return;
  var t1 = "", t2 = "";
  if (G.sub === "word"){
    if (rhythm()){ t1 = "Tap as the chick lands"; t2 = "on the STRONG syllable."; }
    else { t1 = "Which syllable is strong?"; t2 = R.coarse() ? "Tap its crate." : "Click it or press 1–" + G.cur.syl.length + "."; }
  } else if (G.sub === "result" || G.sub === "stage" || barKey()){ return; }
  else if (G.stage){ t1 = "STAGE " + G.stage + ": " + CORE.STAGES[G.stage].name; }
  txt(t1, W / 2, BAR + 3, P.stone3, {align: "center"}); txt(t2, W / 2, BAR + 12, P.stone3, {align: "center"});
}
function big(t, col, sub, y){ g.fillStyle = "rgba(34,20,14,.88)"; g.fillRect(0, y - 4, W, sub ? 34 : 22); var sc = meas(t, 2) > W - 10 ? 1 : 2; R.text(g, t, W / 2, y, col, {align: "center", scale: sc, shadow: P.ink}); if (sub) txt(sub, W / 2, y + 18, P.cream, {align: "center", shadow: P.ink}); }
function panelBox(x, y, w, h){ g.fillStyle = P.ink; g.fillRect(x + 2, y + 2, w, h); g.fillRect(x - 1, y - 1, w + 2, h + 2); g.fillStyle = P.paper; g.fillRect(x, y, w, h); }
function stageCard(){
  var S = CORE.STAGES[G.stage], lines = wrap(S.text, 120), h = 46 + lines.length * 9, y = 70;
  panelBox(14, y, W - 28, h);
  R.text(g, "STAGE " + G.stage, W / 2, y + 5, P.wood, {align: "center", scale: 2});
  g.fillStyle = P.ink; g.fillRect(14, y + 22, W - 28, 11); txt(S.name, W / 2, y + 24, P.gold, {align: "center"});
  lines.forEach(function(l, k){ txt(l, W / 2, y + 37 + k * 9, P.ink, {align: "center"}); });
}
function demoOverlay(){
  /* Mugi's note sits between the word and the crates (the crates stay in view); during the beat, at the bottom */
  var c = demoCaption(), lines = wrap(c[1], 118), h = 16 + lines.length * 9, y = demo.step === 1 ? H - 3 - h : Math.min(DOTY + 4, BY - 4 - h);
  panelBox(4, y, W - 8, h);
  if (SP.mugi) g.drawImage(SP.mugi, 0, 0, 20, 16, 7, y + 3, 20, 16);
  txt(c[0], 31, y + 3, P.wood); lines.forEach(function(l, k){ txt(l, 31, y + 12 + k * 9, P.ink); });
  if (demo.step === 0) txt("▲", 18, CY + CH + 1, P.gold, {shadow: P.ink});
}
/* the title: the logo, and the chick hopping pho · tog · ra · pher with TOG lighting up on its beat */
function drawTitle(now){
  g.drawImage(SP.floor, 0, 0);
  var t = title.t;
  var ts = meas("SYLLABLE", 3) <= W - 8 ? 3 : 2;
  R.text(g, "SYLLABLE", W / 2, 14, P.cream, {align: "center", scale: ts, shadow: P.ink});
  R.text(g, "STOMP!", W / 2, 40, P.gold, {align: "center", scale: ts, shadow: P.ink});
  txt("Find the strong syllable!", W / 2, 70, P.cream, {align: "center"});
  var syl = ["pho", "tog", "ra", "pher"], n = 4, cw = crateW(n), spb = .5, L = 8, b = RM ? 1 : (t / spb) % L - 2;
  for (var i = 0; i < n; i++){ var x = Math.round(crateX(i, n)), cwi = Math.round(crateX(i, n) + cw) - x, on = i === 1 && b >= .9 && b < 2.4, y = BY - (on ? 3 : 0);
    g.fillStyle = on ? P.gold2 : P.ink; g.fillRect(x, y, cwi, BH + (on ? 3 : 0)); g.fillStyle = on ? P.gold : P.wood; g.fillRect(x + 1, y + 1, cwi - 2, BH - 2 + (on ? 3 : 0));
    var s = on ? syl[i].toUpperCase() : syl[i], ss = meas(s, 2) <= cwi - 4 ? 2 : 1; txt(s, x + cwi / 2, y + Math.round((BH - 7 * ss) / 2), on ? P.ink : P.cream, {align: "center", scale: ss, shadow: on ? null : P.woodDk}); }
  var cx = function(i){ return crateX(i, n) + cw / 2; }, px, hop = 0;
  if (b < 0){ px = cx(0); hop = 4 * Math.sin(Math.PI * (((b % 1) + 1) % 1)); } else if (b < n - 1){ var k = Math.floor(b), f = b - k; px = cx(k) + (cx(k + 1) - cx(k)) * f; hop = 14 * Math.sin(Math.PI * f); } else px = cx(n - 1);
  if (RM) hop = 0;
  if (SP.chick) worn(b >= .9 && b < 1.6 ? SP.wings || SP.chick : SP.chick, Math.round(px - 10), Math.round(BY - 20 - hop));
  if (b >= .9 && b < 2) R.text(g, "phoTOGrapher", W / 2, 96, P.gold, {align: "center", scale: meas("phoTOGrapher", 2) <= W - 6 ? 2 : 1, shadow: P.ink});
  else R.text(g, "photographer", W / 2, 96, P.cream, {align: "center", scale: 2, shadow: P.ink});
  if (SP.mugi) g.drawImage(SP.mugi, 8, 190);
  /* the start card (Retro.StartCard) covers the bottom: mode, how to play, your best and Start */
}

/* ---------- the thumb strip: one big pad per syllable under the screen (phones) ---------- */
function setPads(clear){
  if (!padsEl) return;
  if (clear || !G || !G.cur){ padsEl.innerHTML = ""; return; }
  var w = G.cur, n = w.syl.length, fs = n <= 2 ? 26 : n === 3 ? 22 : n === 4 ? 18 : 15;
  padsEl.style.setProperty("--fs", fs + "px");
  padsEl.innerHTML = w.syl.map(function(s, i){ return '<button type="button" data-pad="' + i + '" aria-label="Syllable ' + (i + 1) + ' of ' + n + ': ' + esc(s) + '">' + esc(s) + '</button>'; }).join("");
  fitPads(fs);
}
/* narrow phones (320-360 px) with 5 syllables (or-gan-i-za-tion): shrink the pad font until every syllable fits, in capitals (the answer shows the strong one in capitals) */
function fitPads(fs){
  var bs = [].slice.call(padsEl.children); if (!bs.length || !padsEl.offsetWidth) return;
  var was = bs.map(function(b){ return b.textContent; });
  bs.forEach(function(b){ b.textContent = b.textContent.toUpperCase(); });
  while (fs > 10 && bs.some(function(b){ return b.scrollWidth > b.clientWidth + .5; })){ fs--; padsEl.style.setProperty("--fs", fs + "px"); }
  bs.forEach(function(b, i){ b.textContent = was[i]; });
}
function markPads(){
  if (!padsEl || !G || !G.cur || !G.judge) return;
  [].forEach.call(padsEl.children, function(b, i){ b.classList.remove("on"); b.classList.toggle("st", i === G.cur.st); b.classList.toggle("no", !G.judge.ok && i === G.judge.b); if (i === G.cur.st) b.textContent = G.cur.syl[i].toUpperCase(); });
}
function lightPads(){
  if (!padsEl || !G || !G.cur || G.sub !== "word" || G.judge) return;
  var bp = beatPos(), lit = Math.floor(bp + .5), on = bp > -.5 && (bp + .5) % 1 < .6 && lit < G.cur.syl.length ? lit : -1;
  if (on === litPad) return; litPad = on;
  [].forEach.call(padsEl.children, function(b, i){ b.classList.toggle("on", i === on); });
}

/* ---------- page ---------- */
var PAUSE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 3 L17 10 L5 17 Z" fill="currentColor"/></svg>';
function setPaused(b){
  if (state !== "play" || !G || G.sub === "end") b = false;
  if (paused === b) return; paused = b; var pz = document.getElementById("pz"), mn = document.getElementById("menu");
  if (pz){ pz.setAttribute("aria-pressed", String(b)); pz.setAttribute("aria-label", b ? "Resume" : "Pause"); pz.innerHTML = b ? PLAY_SVG : PAUSE_SVG; }
  if (mn){ mn.innerHTML = b ? menuHTML() : ""; mn.hidden = !b; }
  if (b){ R.sfx("pause"); AFX.musicStop(); R.session.off(); try { if (SPEECH) root.speechSynthesis.cancel(); } catch(e){} say("Paused."); var rb = document.getElementById("resume"); if (rb) rb.focus({preventScroll: true}); }
  else {
    /* a word in the middle of its beat starts its count-in again, so nobody loses a beat to the pause */
    if (G && G.sub === "word" && rhythm()){ G.bt = 0; G.beat = -1; }
    R.session.on(); AFX.musicStart(song()); AFX.duckMusic(DUCK); say("Game resumed."); cv.focus({preventScroll: true});
  }
}
function voiceOpt(id){ return canSpeak() ? '<label><input type="checkbox" id="' + id + '"' + (voiceOn() ? " checked" : "") + '> Say each word (US voice)</label>' : '<span class="rg-hint">This browser can’t read the words aloud.</span>'; }
function howHTML(){
  return '<p class="rg-keys">' + (R.coarse() ? 'Tap a crate on the screen, or one of the <b>big pads under it</b>. In Time Attack and Endless, tap as the chick lands on the strong syllable.' :
    'Click a crate or press its number <kbd>1</kbd>–<kbd>5</kbd>. In Time Attack and Endless, <kbd>Space</kbd> taps the crate the chick is on. In Normal, the <kbd><span aria-hidden="true">←</span><span class="sr-only">left arrow</span></kbd> <kbd><span aria-hidden="true">→</span><span class="sr-only">right arrow</span></kbd> keys pick a crate. <kbd>P</kbd> pauses.') + '</p>';
}
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume"><span aria-hidden="true">▶ </span>Resume</button>' + howHTML() +
    '<p class="rg-keys">Every word with two or more syllables has <b>one main strong syllable</b>: louder, longer and higher. Nouns with two syllables are usually strong first (' + srB('re', 'cord', 0) + '), verbs second (' + srB('re', 'cord', 1) + '). Tap first, then hear the word. After each answer the game waits for you: <b>Hear again</b> plays the word again (or press R), and <b>Next</b> (or Space) goes on. Endings help: ' + srB('infor', 'ma', 'tion', 1) + ', ' + srB('fan', 'tas', 'tic', 1) + ', ' + srB('a', 'bil', 'ity', 1) + '.</p>' +
    '<div class="rg-opts">' + voiceOpt("optvoice2") + '</div>' +
    '<div class="mrow"><button class="btn" id="quit">Game menu</button><a class="btn" href="index.html" id="back2" aria-label="Back to the Arcade"><span aria-hidden="true">‹ </span>Arcade</a></div></div>';
}
/* a press on the stage: pointerdown, so a tap on the beat counts the moment the finger lands */
function pressAt(cx, cy, mouse){
  R.unlock();
  if (state === "title") return;   /* the start card's Start button starts a game */
  if (state === "demo"){ if (G && G.sub === "result"){ var q = screen.toScreen(cx, cy); if (q.y >= BY - 36 && q.y < BY + BH + 4) replay(); } return; }
  if (state !== "play" || paused || !G) return;
  if (G.sub === "stage"){ next(); return; }
  if (G.sub === "ready") return;
  var p = screen.toScreen(cx, cy);
  if (G.sub === "result"){ if (p.y >= BY - 36 && p.y < BY + BH + 4) replay(); return; }
  if (G.sub !== "word") return;
  if (p.y >= BY - 36 || (mouse && p.y > CY + CH)) tap(crateAt(p.x));
}
function start(){
  R.unlock(); warmVoice();
  if (!cfg().seen){ startDemo(start); return; }
  R.sfx("start"); state = "play"; paused = false; var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false;
  panelPlay(); newGame(modeOf()); setPads(true); R.play(true); AFX.musicStart(song()); AFX.duckMusic(DUCK); R.session.on(); cv.focus({preventScroll: true}); screen.fit(); sizeCrt(); window.scrollTo(0, 0);
}
function toTitle(){ state = "title"; paused = false; G = null; demo = null; AFX.musicStop(); AFX.duckMusic(1); R.play(false); setPads(true); var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; } document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false; panelTitle(); screen.fit(); sizeCrt(); }
function sndBtns(){
  var on = AFX.soundOn(), mu = AFX.musicOn();
  return '<button class="iconbtn" id="snd" aria-pressed="' + on + '" aria-label="Sound effects" title="Sound ' + (on ? "on" : "off") + '"><span aria-hidden="true">' + (on ? "🔊" : "🔇") + '</span></button>' +
    '<button class="iconbtn' + (mu ? "" : " off") + '" id="mus" aria-pressed="' + mu + '" aria-label="Music" title="Music ' + (mu ? "on" : "off") + '"><span aria-hidden="true">♪</span></button>';
}
function syncSnd(){ var s = document.getElementById("sndw"); if (s) s.innerHTML = sndBtns(); }
function panelTitle(){
  var m = modeOf(), row = MODES.filter(function(x){ return x[0] === m; })[0], best = AFX.top(store(), BOARD[m]);
  document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML =
    '<div><h2 id="md-l">Mode</h2></div><div class="segs" role="group" aria-labelledby="md-l">' + MODES.map(function(x){ return '<button type="button" data-smode="' + x[0] + '" aria-pressed="' + (x[0] === m) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<div><h2 id="sg-l">Stage</h2></div><div class="segs" role="group" aria-labelledby="sg-l">' + STAGE_OPTS.map(function(x){ return '<button type="button" data-sstage="' + x[0] + '" aria-pressed="' + (x[0] === stageOf()) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" id="mdh" aria-live="polite">' + esc(row[2] + stageHint()) + '</p>' +
    '<div class="rg-best" id="best"><span>MUGI’S BEST <b>' + AFX.num(mugiTop(BOARD[m])) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    '<div class="rg-go"><button class="btn primary" id="start">START<span aria-hidden="true"> ▶</span></button><button class="btn" id="how">How to play</button></div>' +
    '<p class="intro">Every English word with two or more syllables has <b>one main strong syllable</b>. A word comes up as a row of crates, one per syllable. The beat counts in, then the chick hops from crate to crate. <b>Tap the strong one</b>: a ' + srB('re', 'cord', 0) + ' or to ' + srB('re', 'cord', 1) + '? Tap first, then hear the word. After each answer the game waits for you: <b>Hear again</b> plays the word again (or press R), and <b>Next</b> (or Space) goes on. Three stages teach the patterns, and each new stage brings back words from the earlier ones: noun and verb pairs, compound nouns, endings like <i>-tion</i>, <i>-ic</i> and <i>-ity</i>, and word families. US English.</p>' +
    '<div class="rg-opts">' + voiceOpt("optvoice") + R.crtOpt(crtOn()) + '</div>' + howHTML();
  if (startCard) startCard.refresh();
}
function panelPlay(){
  document.getElementById("pz").hidden = false; document.getElementById("pz").innerHTML = PAUSE_SVG;
  document.getElementById("panel").innerHTML = '<p class="rg-note" id="note" aria-hidden="true"></p>';
}
function sizeCrt(){ if (scr) scr.classList.toggle("crt-on", crtOn()); }

/* ---------- results: score, accuracy, every word with its stress, what you learned ---------- */
function results(){
  state = "res"; paused = false; AFX.musicStop(); AFX.duckMusic(1); R.session.off(); R.play(false); setPads(true);
  var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  var st = store(), key = BOARD[G.mode], prev = AFX.top(st, key), isBest = G.score > 0 && (prev == null || G.score > prev), first = prev == null && G.score > 0;
  if (G.only){ isBest = false; first = false; }
  var entry = G.score > 0 && !G.only ? AFX.add(st, key, G.score) : null;
  cfg().recent = G.log.map(function(x){ return x.id; }).concat(cfg().recent || []).slice(0, 40);
  ICA.save();
  var judged = G.log.length, acc = judged ? Math.round(100 * G.right / judged) : 0, grade = AFX.grade(G.right, judged, 10);
  AFX.sfx(isBest ? "best" : G.misses === 0 ? "clear" : "end");
  var mood = (isBest && !first) || grade === "S" || grade === "A" ? "yay" : grade === "B" ? "hello" : "think";
  var line = grade === "S" ? (G.mode === "normal" ? "Every strong syllable found. Great work!" : "Every strong syllable, right on the beat. You’ve got rhythm!") + (first ? " First score saved, too." : isBest ? " And a new best!" : "") :
    first ? "First score saved! Play again to beat it." : isBest ? "New best! You’re finding the rhythm!" :
    grade === "A" ? "So close to perfect! Check the one or two words above." : grade === "B" ? "Nice work. The patterns above explain the tricky ones." : "Good practice. Look for the clues: noun or verb? Which ending?";
  /* notes: patterns you slipped on first, then the others in the order played; three at most */
  var order = [], seen = {};
  G.log.filter(function(x){ return x.kind === "miss"; }).concat(G.log).forEach(function(x){ var p = CORE.BY[x.id].pat; if (!seen[p]){ seen[p] = 1; order.push(p); } });
  var notes = order.slice(0, 3).map(function(p){ return '<li>' + srHTML(CORE.PAT[p].learn) + '</li>'; }).join("") +
    '<li>More in the lesson <a href="../quests/index.html#' + CORE.LESSON + '">' + esc(CORE.LESSON_T) + '</a>.</li>';
  var OK = '<span aria-hidden="true">✓ </span>', NO = '<span aria-hidden="true">✗ </span>', KIND = {perfect: OK + "perfect", good: OK + "good", ok: OK + "off beat", right: OK + "right", miss: NO + "miss"};
  var words = G.log.map(function(x){ var w = CORE.BY[x.id], ok = x.kind !== "miss";
    return '<li><b class="st-w"><span aria-hidden="true">' + w.syl.map(function(s, i){ return i === w.st ? '<em>' + esc(s.toUpperCase()) + '</em>' : esc(s.toLowerCase()); }).join("·") + '</span><span class="sr-only">' + esc(w.w + ", stress on " + w.syl[w.st].toLowerCase() + ",") + '</span></b>' +
      '<span class="st-pos">' + esc(CORE.POS[w.pos]) + '</span><span class="' + (ok ? "ok" : "no") + '">' + KIND[x.kind] + '</span>' +
      (canSpeak() ? '<button type="button" class="st-say" data-say="' + esc(w.id) + '" aria-label="Hear ' + esc(w.w) + ', the ' + esc(CORE.POS[w.pos]) + '"><span aria-hidden="true">▶</span></button>' : '') + '</li>'; }).join("");
  var brow = AFX.board(st, key).slice(0, 4), base = "../";
  var board = '<div class="rg-board" aria-label="Top five"><h3>SYLLABLE STOMP · ' + esc(MODES.filter(function(m){ return m[0] === G.mode; })[0][1].toUpperCase()) + ' · TOP 5</h3>' +
    AFX.boardRows(st, key, entry, base) + '</div>';
  var label = (G.mode === "endless" ? "ENDLESS · " + judged + " WORDS" : G.mode === "timeattack" ? "TIME ATTACK" : "NORMAL") + (G.only ? " · " + STAGE_OPTS[G.only][1].toUpperCase() : "");
  var beatLine = G.mode === "normal" ? "" : '<br>' + G.perfect + ' perfect · ' + G.good + ' good · ' + G.ok + ' off beat';
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh"><h2 class="rt" id="rh">SYLLABLE STOMP · ' + esc(label) + '</h2>' +
    '<div class="endl' + (G.end === "ALL CLEAR!" ? '' : ' out') + '">' + esc(G.end) + '</div>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    (G.only ? '<p class="small muted" style="text-align:center">Stage practice: only games with all stages go on the board.</p>' : '') +
    '<div class="grow"><div class="grade"><span class="sr-only">Grade </span>' + grade + (grade === "S" ? '<span class="sr-only">, the top grade</span>' : '') + '</div><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>' +
    G.right + ' of ' + judged + ' right · accuracy ' + acc + '%' + (G.bestStreak > 1 ? '<br>best streak: ' + G.bestStreak + ' in a row' : '') + beatLine + (G.timeBonus ? '<br>time bonus +' + AFX.num(G.timeBonus) : '') + '</div></div>' +
    '<div class="rg-rules st-words"><h3>YOUR WORDS · STRONG SYLLABLE IN CAPITALS</h3><ol>' + words + '</ol></div>' +
    '<div class="rg-learn"><h3>WHAT YOU LEARNED</h3><ul>' + notes + '</ul></div>' + board +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt=""><p><b>Mugi:</b> ' + esc(AFX.mugiSay(st, key, G.score, line)) + '</p></div>' +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. " + G.end + " Score " + G.score + ". " + G.right + " of " + judged + " right. Accuracy " + acc + " percent.");
  var a = document.getElementById("again"); if (a) a.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
function confirmQuit(then){
  if (state !== "play" || !G || G.sub === "end"){ then(); return; }
  setPaused(true);
  var d = document.createElement("dialog"); d.className = "rg-dlg"; d.setAttribute("aria-labelledby", "qdt");
  d.innerHTML = '<h2 id="qdt">Quit Syllable Stomp?</h2><p>Your score for this game won’t be saved.</p><div class="row"><button class="btn" value="stay" autofocus>Keep playing</button><button class="btn primary" value="quit">Quit</button></div>';
  document.body.appendChild(d);
  d.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) d.close(b.value); });
  d.addEventListener("close", function(){ var v = d.returnValue; d.parentNode.removeChild(d); if (v === "quit"){ AFX.musicStop(); R.session.off(); then(); } else { cv.focus({preventScroll: true}); } });
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}
function typing(t){ return t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable); }

function mount(){
  app = document.getElementById("app");
  app.innerHTML = '<div class="rg-bar"><a class="btn small bk" href="index.html" id="back">‹ Arcade</a><span class="gt">SYLLABLE STOMP</span>' +
    '<button class="iconbtn" id="pz" aria-label="Pause" aria-pressed="false" hidden>' + PAUSE_SVG + '</button><span id="sndw" style="display:contents">' + sndBtns() + '</span></div>' + R.session.card("../") +
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="0" role="img" aria-label="Syllable Stomp game screen. Each word is read out with its syllables. Press the number of the strong syllable; in Time Attack and Endless press it, or Space, as the chick lands on it. P pauses." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div>' +
    '<div class="st-pads" id="pads" role="group" aria-label="Syllables"></div>' +
    '<div class="st-bar" id="stbar" hidden><button type="button" class="st-hear" id="sthear"><span aria-hidden="true">🔊 </span>Hear again</button><button type="button" class="st-next" id="stnext">Next</button></div>' +
    '<div class="rg-menu" id="menu" hidden></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p>' +
    '<section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = document.getElementById("cv"); scr = document.getElementById("scr"); live = document.getElementById("live"); padsEl = document.getElementById("pads");
  var cab = document.getElementById("cab");
  screen = R.Screen(cv, W, H, {box: scr, thumb: 150, overlays: [scr.querySelector(".crt")],
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});
  g = screen.ctx; sprites();
  /* the stage takes presses on pointerdown (no wait for the finger to lift); the pads under the screen pick their syllable */
  scr.addEventListener("pointerdown", function(e){
    if (e.button > 0) return;
    var pad = e.target.closest && e.target.closest("[data-pad]");
    if (pad){ e.preventDefault(); R.unlock(); if (state === "play" && !paused && G && G.sub === "word") tap(+pad.getAttribute("data-pad")); else if ((state === "play" || state === "demo") && !paused && G && G.sub === "result") replay(); else pressAt(e.clientX, e.clientY, false); return; }
    if (e.target.closest && e.target.closest("button, a, input, label, .rg-menu")) return;
    pressAt(e.clientX, e.clientY, e.pointerType === "mouse");
  });
  /* a keyboard press on a pad (Enter or Space) */
  padsEl.addEventListener("click", function(e){ var pad = e.target.closest("[data-pad]"); if (pad && e.detail === 0 && state === "play" && !paused) tap(+pad.getAttribute("data-pad")); });
  document.addEventListener("keydown", function(e){
    if (e.altKey || e.ctrlKey || e.metaKey || typing(e.target) || document.querySelector("dialog[open]") || document.getElementById("sheetbg")) return;
    var k = e.key, onBtn = document.activeElement && document.activeElement.tagName === "BUTTON" || document.activeElement && document.activeElement.tagName === "A";
    if ((k === "p" || k === "P" || k === "Escape") && state === "play"){ setPaused(!paused); e.preventDefault(); return; }
    if (paused) return;
    if (k === " " || k === "Spacebar" || (k === "Enter" && document.activeElement === cv)){
      if (onBtn) return; e.preventDefault(); R.unlock();
      if (state === "title"){ if (document.activeElement === cv) start(); return; }
      if (state === "demo"){ demoNext(); return; }
      if (state !== "play" || !G) return;
      if (G.sub === "word"){ G.keyUsed = true; tap(-1); } else next();
      return;
    }
    if ((k === "r" || k === "R") && (state === "play" || state === "demo") && G && G.sub === "result"){ e.preventDefault(); replay(); return; }
    if (state !== "play" || !G || G.sub !== "word") return;
    if (/^[1-9]$/.test(k) && +k <= G.cur.syl.length){ e.preventDefault(); R.unlock(); G.keyUsed = true; tap(+k - 1); return; }
    if (k === "ArrowLeft" || k === "ArrowRight"){ e.preventDefault(); G.keyUsed = true; G.cursor = R.clamp(G.cursor + (k === "ArrowLeft" ? -1 : 1), 0, G.cur.syl.length - 1); R.sfx("tick"); say("Syllable " + (G.cursor + 1) + ": " + G.cur.syl[G.cursor]); }
  });
  startCard = R.StartCard(scr, cv, {
    groups: function(){ return [{label: "Mode", opts: MODES.map(function(x){ return [x[0], x[1]]; }), cur: modeOf(), set: function(m){ setMode(m); panelTitle(); }},
      {label: "Stage", opts: STAGE_OPTS, cur: stageOf(), set: function(v){ setStage(v); panelTitle(); }}]; },
    hint: function(){ return MODES.filter(function(x){ return x[0] === modeOf(); })[0][2] + stageHint(); },
    note: function(){ var b = AFX.top(store(), BOARD[modeOf()]); return b != null ? "Your best: " + AFX.num(b) : ""; },
    start: function(){ start(); }});
  loop = R.Loop(step, function(t){ draw(t); screen.present(); lightPads(); syncBar(); startCard.frame(state === "title"); }); loop.start();
  document.getElementById("sthear").addEventListener("click", function(){ replay(); });
  document.getElementById("stnext").addEventListener("click", function(){ next(); });
  panelTitle(); sizeCrt();
  if (SPEECH){ pickVoice(); try { root.speechSynthesis.onvoiceschanged = pickVoice; } catch(e){} }
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ setPaused(true); loop.stop(); } else loop.start(); });
  root.addEventListener("blur", function(){ if (state === "play") setPaused(true); });
  ICA.onSheet = function(open){ if (open && state === "play") setPaused(true); };
  ICA.onSettings = function(k){ if (k === "sound" || k === "vol"){ syncSnd(); AFX.applyVolume(); if (!AFX.soundOn()) AFX.musicStop(); } };
  app.addEventListener("click", function(e){
    var t;
    if ((t = e.target.closest("[data-sstage]"))){ setStage(t.getAttribute("data-sstage")); R.sfx("tick"); panelTitle(); return; }
    if ((t = e.target.closest("[data-smode]"))){ setMode(t.getAttribute("data-smode")); R.sfx("tick"); panelTitle(); var nb = app.querySelector('[data-smode="' + modeOf() + '"]'); if (nb) nb.focus(); return; }
    if ((t = e.target.closest("[data-say]"))){ R.unlock(); var w = CORE.BY[t.getAttribute("data-say")], was = cfg().voice; cfg().voice = true; speak(w); cfg().voice = was; return; }
    if (e.target.closest("#start")){ start(); return; }
    if (e.target.closest("#how")){ startDemo(toTitle); return; }
    if (e.target.closest("#again")){ start(); return; }
    if (e.target.closest("#quit")){ confirmQuit(toTitle); return; }
    if (e.target.closest("#pz")){ setPaused(!paused); return; }
    if (e.target.closest("#resume")){ setPaused(false); return; }
    if (e.target.closest("#snd")){ R.setSound(!AFX.soundOn()); syncSnd(); R.sfx("tick"); if (AFX.soundOn() && state === "play" && !paused){ AFX.musicStart(song()); AFX.duckMusic(DUCK); } return; }
    if (e.target.closest("#mus")){ R.setMusic(!AFX.musicOn()); syncSnd(); if (AFX.musicOn() && state === "play" && !paused){ AFX.musicStart(song()); AFX.duckMusic(DUCK); } return; }
    if ((t = e.target.closest("[data-brk]"))){ R.session.reset(); var bc = t.closest(".brk"); bc.parentNode.removeChild(bc); return; }
    if ((t = e.target.closest("#back, #back2"))){ if (state === "play" && G && G.sub !== "end"){ e.preventDefault(); confirmQuit(function(){ location.href = "index.html"; }); } }
  });
  app.addEventListener("change", function(e){
    if (e.target.id === "optcrt"){ cfg().crt = e.target.checked; ICA.save(); sizeCrt(); }
    if (e.target.id === "optvoice" || e.target.id === "optvoice2"){ cfg().voice = e.target.checked; ICA.save(); if (!e.target.checked && SPEECH) try { root.speechSynthesis.cancel(); } catch(x){} }
  });
}

/* the game's own tune: "haybale", C major, 100 bpm, calm (no drums, no crashes), so the beat ticks stay clear on top (original, made with ChipMusic) */
function song(){ return "haybale"; }
if (root.ChipMusic && root.ChipMusic.add) root.ChipMusic.add("haybale", {bpm: 100, prog: ["C", "Am", "F", "G", "C", "Em", "F", "G"], leadLen: .6, calm: true,
  lead: [[72,1],[0,1],[76,1],[79,1],[76,2],[72,2], [69,1],[72,1],[76,2],[74,1],[72,1],[69,2], [65,1],[69,1],[72,1],[77,1],[76,2],[72,2], [74,2],[71,1],[67,1],[74,4],
         [79,1],[0,1],[76,1],[72,1],[79,2],[76,2], [71,1],[76,1],[79,1],[76,1],[83,2],[79,2], [77,1],[76,1],[72,1],[69,1],[72,2],[77,2], [74,2],[76,2],[79,4]],
  bass: [[0,0],[4,7],[8,0],[12,7]], k: [], s: []});

root.StressTap = {mount: mount, CORE: CORE, TUNE: TUNE,
  /* for tests (tools/check_stress.py) */
  _auto: function(b){ AUTO = !!b; }, _next: function(){ next(); }, _g: function(){ return G; }, _state: function(){ return state; }, _tap: tap, _press: pressAt, _beatTime: function(i){ return G ? beatTime(i) : 0; },
  _demo: function(){ return demo; }, _start: start, _skipDemo: endDemo, _wrap: wrap, _meas: meas, _crateW: crateW,
  _new: function(mode){ cfg().seen = true; setMode(mode); start(); },
  /* runs the game without drawing, as fast as it goes, with bot(G, dt) called every step */
  _run: function(secs, bot){ var n = Math.round(secs * 120); for (var k = 0; k < n && (state === "play" || state === "demo"); k++){ if (bot) bot(G, 1 / 120); step(1 / 120); } return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);

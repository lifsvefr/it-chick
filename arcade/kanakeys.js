/* IT CHICK Academy · Kana Keys (Dec 2026 rebuild, owner): a retro typing game on the retro shell (arcade/retro.js), like
   Particle Pop. A word hangs on the sign at the top; a fox trots in from the right toward the coop (in Endless, crows fly in too). Type the word's
   reading (romaji turns into kana as you type, like a Japanese keyboard; a Japanese keyboard works too) and the chick fires a
   seed: the fox runs away. If the fox reaches the coop, it takes an egg. After every word the sign shows the reading and the
   meaning, and the game waits for Next (the owner's pacing rule: nothing moves on by itself).
   Levels: Hiragana and Katakana (single kana, KLAB.kana), N5 / N4 / N3 (Kanji Lab vocab, KLAB.vocab; every word has a clip).
   Show: See it (the word in kanji) or Hear it (a clip; type what you hear).
   Modes: Normal (20 words, 3 eggs), Time Attack (90 s of typing time; the clock stops on the result card), Endless (3 eggs, the
   foxes walk faster each word; 5 right in a row win an egg back). Boards keep the hub's names: type (Normal), type.timed,
   type.endless (new). Settings keep the hub's keys: arcade.modes.type, jp.lv2.type, jp.md2.type.
   Phones: while you play, the screen fits above the on-screen keyboard (visualViewport). */
(function(root){
"use strict";
var R = root.Retro, AFX = root.ArcadeFX, P = R.PAL, ICA = root.ICA;
var W = 160, H = 240, SY = 13, SH = 62, FB = 198, PATH = 212, IB = 24, CX = 44;
/* the title is 240 rows tall like every retro game; the play screen is 200 (less empty sky), so it stays large above a
   phone's keyboard. lay() sets the rows that depend on it. */
function lay(play){ H = play ? 200 : 240; FB = play ? 158 : 198; PATH = FB + 14; if (screen && screen.resize) screen.resize(H); }
var TUNE = {N: 20, clock: 90, lives: 3, maxLives: 5, heal: 5, flight: .3,
  walk: {relaxed: 14, timed: 12, endless: 14}, walkLess: .35, walkMin: 5, hint: 6,
  pts: {right: 100, quick: 100, hinted: 50, streak: 20, streakMax: 200}};
var MODES = [["relaxed", "Normal", "20 words and 3 eggs. The foxes walk slowly, and the game waits for you between words."],
  ["timed", "Time Attack", "90 seconds on the clock. The clock stops while you read the answer. Fast, correct answers score more."],
  ["endless", "Endless", "The foxes walk a little faster each time, and from word 15, crows fly in too. You have 3 eggs: a fox or crow that reaches the coop takes one. 5 right in a row win an egg back."]];
var BOARD = {relaxed: "type", timed: "type.timed", endless: "type.endless"};
var LEVELS = [["hira", "Hiragana"], ["kata", "Katakana"], ["N5", "N5"], ["N4", "N4"], ["N3", "N3"]];
var SHOWS = [["see", "See it"], ["hear", "Hear it"]];
var RM = R.reduced();

var app, cv, scr, screen, g, live, loop, layer, signEl, barEl, inp, okBtn, startCard, SP = {};
var G = null, paused = false, state = "title", title = {t: 0}, AUTO = false, KL = null, loading = false;

function store(){ return ICA.load(); }
function cfg(){ var a = store().arcade; a.keysg = a.keysg || {}; return a.keysg; }
function modeOf(){ var m = (store().arcade.modes || {}).type; return BOARD[m] ? m : "relaxed"; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes.type = m; ICA.save(); }
/* the level and See it / Hear it are the hub's own settings (jp.lv2.type, jp.md2.type) */
function jp(){ var s = store(); s.jp = s.jp || {}; return s.jp; }
function levelOf(){ var l = (jp().lv2 || {}).type; return LEVELS.some(function(x){ return x[0] === l; }) ? l : "N5"; }
function setLevel(l){ var j = jp(); j.lv2 = j.lv2 || {}; j.lv2.type = l; ICA.save(); }
function showOf(){ var m = (jp().md2 || {}).type; return m === "hear" ? "hear" : "see"; }
function setShow(m){ var j = jp(); j.md2 = j.md2 || {}; j.md2.type = m; ICA.save(); }
function nameOf(list, v){ var r = list.filter(function(x){ return x[0] === v; })[0]; return r ? r[1] : ""; }
function crtOn(){ var c = cfg(); return c.crt == null ? !RM : !!c.crt; }
function esc(s){ return ICA.esc ? ICA.esc(s) : String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
function say(t){ if (!live) return; live.textContent = ""; setTimeout(function(){ live.textContent = t; }, 30); }
function txt(s, x, y, col, o){ return R.text(g, s, x, y, col, o); }
function shuffle(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* ---------- the words ---------- */
/* the words (KLAB) and the clip list (ICA_AUDIO: which words have a checked clip) both come before a game can start */
var waiting = [];
function loadWords(then){
  if (then) waiting.push(then);
  if (root.KLAB && root.ICA_AUDIO){ KL = root.KLAB; var w = waiting; waiting = []; w.forEach(function(f){ f(); }); return; }
  if (loading) return; loading = true;
  var need = [["KLAB", "../data/lab-kanji.js?v=" + (ICA.version || "1")], ["ICA_AUDIO", "../data/audio-index.js?v=" + (ICA.version || "1")]].filter(function(x){ return !root[x[0]]; }), left = need.length;
  need.forEach(function(x){
    var sc = document.createElement("script"); sc.src = x[1];
    sc.onload = function(){ if (--left > 0) return; loading = false; if (startCard) startCard.refresh(); loadWords(); };
    sc.onerror = function(){ loading = false; say("The words didn’t load. Check your connection and try again."); };
    document.head.appendChild(sc);
  });
}
/* a card: w what the sign shows, r the reading, m meaning, ok every reading that counts, key the clip */
function deckOf(lv){
  if (!KL) return [];
  var ix = ICA.audioIndex().ja || {};
  if (lv === "hira" || lv === "kata"){
    return (KL.kana[lv === "hira" ? "h" : "k"] || []).map(function(k){
      /* を: typed wo (this course's spelling) or o (Hepburn), which turns into お; the other spellings the kana list accepts count too */
      var ok = [k[0]].concat((k[3] || []).concat(k[4] || []).map(function(s){ return RK.conv(s, false); }));
      /* は: its kana clip is は|ha (a bare は would be the particle wa). A kana with no clip of its own (へ, whose bare clip
         would be the particle e) borrows its twin's: ヘ says the same sound, he. */
      var twin = k[0].replace(/[ぁ-ゖ]/g, function(ch){ return String.fromCharCode(ch.charCodeAt(0) + 0x60); }).replace(/[ァ-ヶ]/g, function(ch){ return lv === "kata" ? String.fromCharCode(ch.charCodeAt(0) - 0x60) : ch; });
      var key = ix[k[0] + "|" + k[1]] ? k[0] + "|" + k[1] : k[0] !== "へ" && ix[k[0]] ? k[0] : ix[twin] ? twin : k[0];
      return {w: k[0], r: k[0], ro: k[1], m: "", ok: ok, key: key, kana: true};
    });
  }
  /* a word written in kanji plays its own word|reading clip (voiced from the kana, Dec 2026: the clips voiced from the kanji
     sometimes read it wrong: 一行 as いっこう); a word without one is left out until it has one */
  return KL.vocab.filter(function(v){ return v.l === lv && v.r.length <= 8 && (showOf() === "hear" || v.w !== v.r) && (v.w === v.r || ix[v.w + "|" + v.r]); }).map(function(v){
    var key = ix[v.w + "|" + v.r] ? v.w + "|" + v.r : v.w;
    return {w: v.w, r: v.r, m: String(v.m[0] || "").split(";")[0], ok: [v.r].concat(v.ar || []), key: key};
  });
}

/* romaji → kana, live: a trailing n / nn / lone consonant stays as letters until the next key decides it (from the Arcade hub) */
var RK = (function(){
  var t = {a:"あ",i:"い",u:"う",e:"え",o:"お"}, V = "aiueo";
  function row(c, ks){ for (var i = 0; i < 5; i++) if (ks[i]) t[c + V[i]] = ks[i]; }
  row("k","かきくけこ"); row("g","がぎぐげご"); row("s","さしすせそ"); row("z","ざじずぜぞ"); row("t","たちつてと"); row("d","だぢづでど");
  row("n","なにぬねの"); row("h","はひふへほ"); row("b","ばびぶべぼ"); row("p","ぱぴぷぺぽ"); row("m","まみむめも"); row("r","らりるれろ");
  t.ya = "や"; t.yu = "ゆ"; t.yo = "よ"; t.ye = "いぇ"; t.wa = "わ"; t.wo = "を"; t.wi = "うぃ"; t.we = "うぇ";
  t.shi = "し"; t.chi = "ち"; t.tsu = "つ"; t.fu = "ふ"; t.ji = "じ"; t.vu = "ゔ";
  [["la","ぁ"],["li","ぃ"],["lu","ぅ"],["le","ぇ"],["lo","ぉ"],["lya","ゃ"],["lyu","ゅ"],["lyo","ょ"],["ltu","っ"],["ltsu","っ"],["lwa","ゎ"]].forEach(function(p){ t[p[0]] = p[1]; t["x" + p[0].slice(1)] = p[1]; });
  var Y = {a:"ゃ",u:"ゅ",o:"ょ"};
  [["ky","き"],["gy","ぎ"],["sy","し"],["sh","し"],["zy","じ"],["jy","じ"],["j","じ"],["ty","ち"],["cy","ち"],["ch","ち"],["dy","ぢ"],["ny","に"],["hy","ひ"],["by","び"],["py","ぴ"],["my","み"],["ry","り"]].forEach(function(p){
    for (var v in Y) t[p[0] + v] = p[1] + Y[v]; });
  t.she = "しぇ"; t.che = "ちぇ"; t.je = "じぇ"; t.jye = "じぇ";
  [["f","ふ"],["v","ゔ"],["ts","つ"]].forEach(function(p){ t[p[0]+"a"] = p[1]+"ぁ"; t[p[0]+"i"] = p[1]+"ぃ"; t[p[0]+"e"] = p[1]+"ぇ"; t[p[0]+"o"] = p[1]+"ぉ"; });
  t.thi = "てぃ"; t.dhi = "でぃ"; t.twu = "とぅ"; t.dwu = "どぅ"; t["-"] = "ー"; t.nn = "ん"; t["n'"] = "ん"; t.xn = "ん";
  var CONS = "bcdfghjklmpqrstvwxz";
  function conv(s, live){
    s = s.toLowerCase(); var out = "", i = 0;
    while (i < s.length){
      var c = s[i];
      if (!/[a-z'\-]/.test(c)){ out += c; i++; continue; }
      if (c === "n"){
        var n1 = s[i+1], n2 = s[i+2];
        if (n1 === undefined){ out += live ? "n" : "ん"; i++; continue; }
        if (n1 === "n"){ if (n2 === undefined && live){ out += "nn"; i += 2; continue; } if (n2 && /[aiueoy]/.test(n2)){ out += "ん"; i++; continue; } out += "ん"; i += 2; continue; }
        if (n1 === "'"){ out += "ん"; i += 2; continue; }
        if (!/[aiueoy]/.test(n1)){ out += "ん"; i++; continue; }
      }
      if (CONS.indexOf(c) > -1 && s[i+1] === c){ out += "っ"; i++; continue; }
      if (c === "t" && s[i+1] === "c" && s[i+2] === "h"){ out += "っ"; i++; continue; }   // matcha
      var hit = null;
      for (var L = 4; L >= 1; L--){ var k = s.substr(i, L); if (k.length === L && t[k]){ hit = k; break; } }
      if (hit){ out += t[hit]; i += hit.length; continue; }
      if (live && i >= s.length - 3 && Object.keys(t).some(function(k){ return k.indexOf(s.slice(i)) === 0; })){ out += s.slice(i); break; }   // still being typed
      out += c; i++;
    }
    return out;
  }
  var vow = {}; Object.keys(t).forEach(function(k){ var v = k.slice(-1); if (V.indexOf(v) > -1) vow[t[k].slice(-1)] = v; });
  ["ゃ","ゅ","ょ"].forEach(function(k, n){ vow[k] = "auo"[n]; });
  function hira(s){ return s.replace(/[ァ-ヶ]/g, function(ch){ return String.fromCharCode(ch.charCodeAt(0) - 0x60); }).replace(/ヴ/g, "ゔ"); }
  /* compare readings: katakana = hiragana, ー = the vowel before it (コーヒー = こおひい), and づ/ぢ = ず/じ (same sound) */
  function norm(s){ s = hira(s).replace(/\s+/g, "").replace(/づ/g, "ず").replace(/ぢ/g, "じ"); var o = ""; for (var i = 0; i < s.length; i++){ var ch = s[i]; if (ch === "ー" && o){ o += t[vow[o.slice(-1)]] || "ー"; } else o += ch; } return o; }
  return {conv: conv, norm: norm};
})();

/* ---------- sprites: ChickPix's chick and Mugi; the fox and the crow (Dec 2026, owner: drawn chibi like the barn cats of
   Coop Corners, with a fluffy tail low and to the left). Both face right; mirrored, they come in from the right. ---------- */
var FOX_TOP = [
  ".............KK....KK...",
  "............KdK....KdK..",
  "...........KdAAK..KAAdK.",
  "..........KAAAAAKKAAAAAK",
  ".KKKK.....KAAAAAAAAAAAAK",
  "KwwwwKK...KAAEEAAAAEEAAK",
  "KwwwwAAKK.KwAEHAAAAEHAwK",
  "KwwAAAAaK.KwPwAAKKAAwPwK",
  ".KKAAAAaKKKwwwwwwwwwwwK.",
  "...KKAAAAAAKwwwwwwwwwK..",
  "...KAAAAAAAAKwwwwwwwK...",
  "..KAAAAAAAAAAwwwwwwwK...",
  "..KAAAAAAAAAAAwwwwwAK...",
  "...KAAAAAAAAAAAAAAAK....",
  "...KAAAKKKKKKKAAAAAK...."];
var FOX_LEGS = {
  idle: [
    "...KAAKAAK...KAAKAAK....",
    "...KddKddK...KddKddK....",
    "...KKKKKKK...KKKKKKK...."],
  stepA: [
    "....KAAKAAK.KAAKAAK.....",
    "....KddKddK.KddKddK.....",
    "....KKKKKKK.KKKKKKK....."],
  stepB: [
    "...KAAKddK...KddKAAK....",
    "...KddKKKK...KKKKddK....",
    "...KKKK.........KKKK...."]};
var FOX_PAL = {"A": "#ec7a3c", "a": "#cf5f2a", "w": "#fff6e0", "d": "#5a3328", "E": "#2b1a12", "H": "#fffcf0", "P": "#f6968c", "K": "#3b2419"};
/* the crow: round like the chick, a big shiny eye and a little blush; it flies in with its wings up and down */
var CROW = {
  idle: [
    "....................",
    "..........KK........",
    "........KKKKK.......",
    "......KKAAAAKK......",
    ".....KAAAAAAAAK.....",
    "....KAAAAAAAAAAK....",
    "....KAAAAAAAWWAK....",
    "...KAAAAAAAWEHAAK...",
    "...KAAAAAAAWEEAAKK..",
    "..KAhhhAAAAAWWAKbbK.",
    ".KAhhhhhAAAAPPAKBBK.",
    "KaKhhhhhAAAAAAAAKK..",
    "KaaKhhhAAAAAAAAAK...",
    ".KaaKKAAAAAAAAAK....",
    "..KKaaKAAAAAAAK.....",
    "....KKKKKKKKKK......",
    ".......KBK.KBK......",
    "......KBBK.KBBK.....",
    "....................",
    "...................."],
  hop: [
    "..........KK........",
    "........KKKKK.......",
    "......KKAAAAKK......",
    ".....KAAAAAAAAK.....",
    "....KAAAAAAAAAAK....",
    "....KAAAAAAAWWAK....",
    "...KAAAAAAAWEHAAK...",
    "...KAAAAAAAWEEAAKK..",
    "..KAhhhAAAAAWWAKbbK.",
    ".KAhhhhhAAAAPPAKBBK.",
    "KaKhhhhhAAAAAAAAKK..",
    "KaaKhhhAAAAAAAAAK...",
    ".KaaKKAAAAAAAAAK....",
    "..KKaaKAAAAAAAK.....",
    "....KKKKKKKKKK......",
    ".......KBK..KBK.....",
    "......KBBK.KBBK.....",
    "....................",
    "....................",
    "...................."],
  flap1: [
    ".KKK................",
    "KhhhK.....KK........",
    "KhhhhK..KKKKK.......",
    "KhhhhhKKAAAAKK......",
    ".KhhhhKAAAAAAAK.....",
    "..KhhhKAAAAAAAAK....",
    "...KhhKAAAAAWWAK....",
    "...KKKAAAAAWEHAAK...",
    "...KAAAAAAAWEEAAKK..",
    "..KAAAAAAAAAWWAKbbK.",
    ".KAAAAAAAAAAPPAKBBK.",
    "KaKAAAAAAAAAAAAAKK..",
    "KaaKAAAAAAAAAAAAK...",
    ".KaaKKAAAAAAAAAK....",
    "..KKaaKAAAAAAAK.....",
    "....KKKKKKKKKK......",
    "....................",
    "....................",
    "....................",
    "...................."],
  flap2: [
    "....................",
    "..........KK........",
    "........KKKKK.......",
    "......KKAAAAKK......",
    ".....KAAAAAAAAK.....",
    "....KAAAAAAAAAAK....",
    "....KAAAAAAAWWAK....",
    "...KAAAAAAAWEHAAK...",
    "...KAAAAAAAWEEAAKK..",
    "..KAAAAAAAAAWWAKbbK.",
    ".KAKhhhKAAAAPPAKBBK.",
    "KaKKhhhhKAAAAAAAKK..",
    "KaaKhhhhhKAAAAAAK...",
    ".KaaKhhhhhKAAAAK....",
    "..KKaKhhhKAAAAK.....",
    "....KKKKKKKKKK......",
    "....................",
    "....................",
    "....................",
    "...................."]};
var CROW_PAL = {"K": "#22191d", "A": "#3e4154", "a": "#2b2d3b", "h": "#5d6584", "B": "#8a8078", "b": "#b9aea2", "W": "#fffcf0", "E": "#22191d", "H": "#fffcf0", "P": "#e8909a"};
function grid(rows, pal, w, h, y0, mirror){
  var c = document.createElement("canvas"); c.width = w; c.height = h; var q = c.getContext("2d");
  rows.forEach(function(r, j){ for (var i = 0; i < r.length; i++){ var k = r[i]; if (k === "." || !pal[k]) continue; q.fillStyle = pal[k]; q.fillRect(mirror ? w - 1 - i : i, j + (y0 || 0), 1, 1); } });
  return c;
}
function sprites(){
  var CP = root.ChickPix; if (!CP) return; var s = CP.sprites();
  SP.chick = s.chick; SP.step = s.step; SP.happy = s.happy; SP.bonk = s.bonk; SP.wings = s.wings; SP.mugi = s.mugi;
  /* the fox: trotting left (toward the coop) and running right (away), 4 frames each; the crow: flying both ways */
  SP.fox = {right: ["idle", "stepA", "idle", "stepB"].map(function(k){ return grid(FOX_TOP.concat(FOX_LEGS[k]), FOX_PAL, 24, 20, 2); }),
    left: ["idle", "stepA", "idle", "stepB"].map(function(k){ return grid(FOX_TOP.concat(FOX_LEGS[k]), FOX_PAL, 24, 20, 2, true); })};
  SP.crow = {right: ["flap1", "flap2"].map(function(k){ return grid(CROW[k], CROW_PAL, 20, 20, 0); }),
    left: ["flap1", "flap2"].map(function(k){ return grid(CROW[k], CROW_PAL, 20, 20, 0, true); })};
}
function worn(spr, x, y){ var PZ = root.ICAPrizes; if (PZ && PZ.drawWorn) PZ.drawWorn(g, spr, x, y); else g.drawImage(spr, x, y); }

var PARTS = [], POPS = [];
function burst(x, y, n, cols){ if (RM) return; cols = cols || [P.gold, P.teal, P.cream, P.pink]; for (var i = 0; i < n; i++){ var a = Math.random() * Math.PI * 2, v = 30 + Math.random() * 60;
  PARTS.push({x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, life: .5 + Math.random() * .4, c: cols[i % cols.length]}); } if (PARTS.length > 160) PARTS.splice(0, PARTS.length - 160); }
function popup(x, y, t, col){ POPS.push({x: x, y: y, t: t, c: col || P.gold, life: 1}); if (POPS.length > 8) POPS.shift(); }

/* ---------- a game ---------- */
var FOE_X0 = 164, FOE_X1 = 58;   /* where a fox or crow starts (off the right edge) and where it reaches the coop */
var CROW_Y = 30;                   /* how high a crow flies above the path */
function newGame(mode){
  var deck = shuffle(deckOf(levelOf()).slice());
  G = {mode: mode, show: showOf(), level: levelOf(), deck: deck, k: -1, score: 0, streak: 0, best: 0, right: 0, seen: 0, lives: TUNE.lives, clock: TUNE.clock, log: [],
    sub: "ready", t: 0, cur: null, el: 0, tries: 0, hinted: false, foe: null, shot: null, judge: null, shake: 0, end: "", hop: 0, cheer: 0, bonk: 0};
  PARTS.length = 0; POPS.length = 0;
}
function countdown(){ if (!G || G.sub !== "ready" || G.t < .7) return 0; return Math.max(1, 3 - Math.floor((G.t - .7) / .9)); }
function walkTime(){ var w = TUNE.walk[G.mode]; return G.mode === "endless" ? Math.max(TUNE.walkMin, w - G.k * TUNE.walkLess) : w; }
function hintAt(){ return Math.min(TUNE.hint, walkTime() * .45); }
function nextWord(){
  if (G.mode === "relaxed" && G.k + 1 >= TUNE.N) return over("ALL CLEAR!");
  G.k++;
  if (G.k >= G.deck.length) G.deck = G.deck.concat(shuffle(G.deck.slice(0, G.k)));
  G.cur = G.deck[G.k]; G.el = 0; G.tries = 0; G.hinted = false; G.botWrong = null; G.shot = null; G.judge = null; G.sub = "type"; G.t = 0;
  /* Endless: from word 15 crows fly in too (a little faster), more often from word 30 */
  var crow = G.mode === "endless" && G.k >= 14 && Math.random() < (G.k >= 29 ? .5 : .35);
  G.foe = {kind: crow ? "crow" : "fox", x: FOE_X0, y: crow ? PATH - 20 - CROW_Y : PATH - 20, st: "walk", t: 0, walk: walkTime() * (crow ? .85 : 1)};
  inp.value = ""; inp.className = ""; inp.placeholder = "type in romaji or kana";
  renderSign(); syncBar(); focusInput();
  if (G.show === "hear") play();
  var w = G.cur;
  say((G.mode === "relaxed" ? "Word " + (G.k + 1) + " of " + TUNE.N + ". " : "") + (G.show === "hear" ? "Listen, then type what you hear." : (w.kana ? "Type this kana." : "Type the reading.") + (w.m ? " It means " + w.m + "." : "")));
}
function play(){ if (!G || !G.cur) return; var b = signEl.querySelector(".kk-hear"); if (ICA.say("ja", G.cur.key, b) === false) say("That clip isn’t available offline."); }
function focusInput(){ if (inp && state === "play" && !paused) try { inp.focus({preventScroll: true}); } catch(e){} }

/* what was typed counts if it matches any reading (katakana = hiragana, ー = the vowel, づ = ず); a final は may be typed わ */
function matches(v){
  var w = G.cur, mine = RK.norm(RK.conv(v, false));
  /* kinnyoubi: keyboards differ on nn + y/vowel (きんようび vs きんにょうび), so either counts */
  var alt = mine.replace(/んに([ゃゅょ])/g, function(m, y){ return "ん" + {"ゃ":"や","ゅ":"ゆ","ょ":"よ"}[y]; }).replace(/ん([なにぬねの])/g, function(m, k){ return "ん" + "あいうえお"["なにぬねの".indexOf(k)]; });
  var wa = function(x){ return w.kana ? x : x.replace(/わ$/, "は"); };   /* a word ending in the particle は (実は) may be typed わ; the kana は alone is ha */
  return w.ok.map(RK.norm).some(function(c){ return c === mine || c === alt || c === wa(mine); }) || v === w.w;
}
function check(final){
  if (!G || G.sub !== "type" || paused) return;
  var v = inp.value.trim(); if (!v) return;
  if (matches(v)) return fire();
  if (!final) return;
  /* the first wrong check costs nothing but the speed bonus: the reading shows as a hint. The second is a miss. */
  if (G.tries === 0){ G.tries++; G.hinted = true; G.bonk = .5; R.sfx("wrong"); inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake"); renderSign(); say("Not quite. The reading is shown on the sign now. Try again."); return; }
  miss("wrong");
}
/* right: the chick hops and fires a seed at the fox or crow */
function fire(){
  G.sub = "fly"; G.t = 0; G.hop = .22; inp.value = G.cur.r; inp.className = "ok";
  G.shot = {t: 0, x0: CX + 8, y0: PATH - 12, x1: G.foe.x + 8, y1: G.foe.y + 10}; R.sfx("launch");
}
function landed(){
  var w = G.cur, quick = G.hinted ? 0 : Math.max(0, Math.round(TUNE.pts.quick * (1 - G.el / hintAt())));
  G.seen++; G.right++; G.streak++; G.best = Math.max(G.best, G.streak);
  var pts = (G.hinted ? TUNE.pts.hinted : TUNE.pts.right) + quick + Math.min((G.streak - 1) * TUNE.pts.streak, TUNE.pts.streakMax);
  G.score += pts; G.foe.st = "run"; G.foe.t = 0; G.cheer = .8;
  burst(G.foe.x + 10, G.foe.y + 10, 14); popup(Math.max(24, Math.min(W - 24, G.foe.x + 10)), Math.max(30, G.foe.y - 10), "+" + pts, P.gold);   /* kept on the screen when it has only just come in */ R.sfx("pop", Math.min(G.streak, 8));
  if (G.mode === "endless" && G.streak % TUNE.heal === 0 && G.lives < TUNE.maxLives){ G.lives++; popup(CX, PATH - 40, "+1 EGG", P.pink); }
  G.judge = {ok: true, pts: pts};
  G.log.push({w: w, ok: true});
  toResult();
  if (G.show === "see") play();
  say("Right! " + w.r + (w.m ? ", " + w.m : "") + ". Plus " + pts + " points. Press Enter or tap Next.");
}
/* a miss (two wrong checks, Show me, or too slow): the fox (or crow) slips into the coop and takes an egg */
function miss(why){
  var w = G.cur; G.seen++; G.streak = 0; G.bonk = .7; G.shake = .3; R.sfx("wrong");
  G.foe.st = "steal"; G.foe.t = 0; G.foe.x0 = G.foe.x;
  if (G.mode !== "timed"){ G.lives--; popup(CX, PATH - 40, "-1 EGG", P.pink); }
  G.judge = {ok: false, why: why};
  G.log.push({w: w, ok: false});
  inp.value = ""; inp.className = "";
  toResult(); play();
  say((why === "slow" ? "Too slow. " : why === "show" ? "" : "Not quite. ") + "The reading is " + w.r + (w.m ? ", " + w.m : "") + ". Press Enter or tap Next.");
}
function toResult(){
  G.sub = "result"; G.t = 0;
  if ((G.mode !== "timed" && G.lives <= 0) || (G.mode === "timed" && G.clock <= 0)) G.endAfter = true;
  inp.placeholder = "Enter: next word"; renderSign(); syncBar();
}
function next(){
  if (state !== "play" || paused || !G || G.sub !== "result" || G.t < .45) return;
  R.unlock();
  if (G.endAfter) over(G.mode === "timed" ? "TIME UP!" : "GAME OVER"); else nextWord();
}
function over(label){
  if (G.sub === "end") return;
  G.end = label; G.sub = "end"; G.t = 0; AFX.musicStop(); AFX.duckMusic(1); R.session.off(); R.sfx(label === "ALL CLEAR!" ? "clear" : "lose");
  G.foe = null; signEl.innerHTML = ""; syncBar(); try { inp.blur(); } catch(e){}
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time’s up." : "All clear!");
}

/* ---------- one fixed step ---------- */
function step(dt){
  title.t += dt;
  if (state !== "play" || paused || !G) return;
  G.t += dt; if (G.shake > 0) G.shake -= dt; if (G.hop > 0) G.hop -= dt; if (G.cheer > 0) G.cheer -= dt; if (G.bonk > 0) G.bonk -= dt;
  for (var k = 0; k < PARTS.length; k++){ var q = PARTS[k]; if (q.life <= 0) continue; q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 120 * dt; }
  for (k = 0; k < POPS.length; k++){ var u = POPS[k]; if (u.life <= 0) continue; u.life -= dt * .9; u.y -= 14 * dt; }
  var c = G.foe; if (c) c.t += dt;
  var sub = G.sub;
  if (sub === "ready"){ var cd = countdown(); if (cd && cd !== G.cd){ G.cd = cd; R.sfx("tick"); say(String(cd)); } if (G.t > 3.4) nextWord(); return; }
  if (sub === "type"){
    G.el += dt;
    if (!G.hinted && G.el >= hintAt()){ G.hinted = true; renderSign(); }
    c.x = FOE_X0 - (FOE_X0 - FOE_X1) * Math.min(1, G.el / c.walk);
    if (c.kind === "crow") c.y = PATH - 20 - CROW_Y + (RM ? 0 : Math.round(Math.sin(c.t * 3) * 3));
    if (G.mode === "timed"){ var before = Math.ceil(G.clock); G.clock -= dt; if (G.clock <= 10 && Math.ceil(G.clock) < before && G.clock > 0) R.sfx("tick"); if (G.clock <= 0){ G.clock = 0; miss("slow"); return; } }
    if (G.el >= c.walk){ miss("slow"); return; }
    if (AUTO && G.el > .6){ if (G.botWrong == null) G.botWrong = AUTO === "wrong" || (AUTO === "mix" && Math.random() < .25); inp.value = G.botWrong ? "zzz" : G.cur.r; check(true); }   /* test bot */
    return;
  }
  if (sub === "fly"){ G.shot.t += dt; if (G.shot.t >= TUNE.flight) landed(); return; }
  if (sub === "result"){
    if (c){ if (c.st === "run"){ c.x += (c.kind === "crow" ? 90 : 110) * dt; if (c.kind === "crow") c.y -= 55 * dt; }
      else if (c.st === "steal"){ c.x = Math.max(FOE_X1 - 30, c.x - 140 * dt); if (c.kind === "crow") c.y = Math.min(PATH - 20, c.y + 90 * dt); } }
    if (AUTO && G.t > .6) next();
    return;
  }
  if (sub === "end"){ if (G.t > 1.8) results(); }
}

/* ---------- drawing: a farm sky, hills and the fence, the coop, the chick, Mugi, the fox and the crow ---------- */
var SKIES = [{top: "#8fd0f0", bot: "#e3f4fb", hill1: "#a9d68c", hill2: "#8cc477", stars: 0},
  {top: "#f29a6b", bot: "#ffe0b0", hill1: "#b8c77a", hill2: "#9aae63", stars: 0},
  {top: "#1c2547", bot: "#4a4f86", hill1: "#3f5a46", hill2: "#2f4838", stars: 1}];
function sky(){ if (!G || G.mode !== "endless") return SKIES[0]; return SKIES[G.k >= 40 ? 2 : G.k >= 20 ? 1 : 0]; }
function scene(t, full){
  var S = sky(), gr = g.createLinearGradient(0, 11, 0, FB);
  gr.addColorStop(0, S.top); gr.addColorStop(1, S.bot); g.fillStyle = gr; g.fillRect(0, 11, W, FB - 11);
  if (S.stars){ g.fillStyle = "#fff6d6"; for (var s = 0; s < 22; s++){ var sx = (s * 47 + 13) % W, sy = 80 + (s * 31) % (FB - 100); if (RM || Math.floor(t * 1.3 + s) % 4) g.fillRect(sx, sy, 1, 1); } }
  else clouds(t);
  g.fillStyle = S.hill2; hill(-10, FB, 90, 26); hill(70, FB, 120, 20);
  g.fillStyle = S.hill1; hill(30, FB + 2, 110, 18);
  fence(FB - 15);
  var gb = full ? H : H - IB;
  g.fillStyle = "#5e9a4c"; g.fillRect(0, FB, W, gb - FB);
  g.fillStyle = "#7fb069"; g.fillRect(0, FB, W, 3);
  g.fillStyle = "#a9d18e"; for (var gx = 2; gx < W; gx += 7){ g.fillRect(gx, FB - 1, 1, 2); g.fillRect(gx + 2, FB - 2, 1, 3); }
  /* the dirt path the foxes walk on */
  g.fillStyle = "#c9a874"; g.fillRect(0, PATH - 4, W, 6); g.fillStyle = "#b08d5c"; for (gx = 3; gx < W; gx += 9) g.fillRect(gx, PATH - 2 + (gx % 2), 2, 1);
  g.fillStyle = "#4c8640"; for (gx = 5; gx < W; gx += 11) g.fillRect(gx, FB + 5 + (gx % 3) * 2, 2, 1);
  if (!full){ g.fillStyle = "#1a0f0a"; g.fillRect(0, H - IB, W, IB); g.fillStyle = "#3b2419"; g.fillRect(0, H - IB, W, 1); }
}
function hill(x, y, w, h){ g.beginPath(); g.ellipse(x + w / 2, y, w / 2, h, 0, Math.PI, 0); g.fill(); }
function clouds(t){
  var cs = [[20, 92, 1], [96, 84, .7], [60, FB - 64, .5]];
  cs.forEach(function(c){ var x = ((c[0] + (RM ? 0 : t * 3 * c[2])) % (W + 40)) - 20, y = c[1];
    g.fillStyle = "rgba(255,255,255,.92)"; g.fillRect(x, y, 22, 5); g.fillRect(x + 4, y - 3, 10, 3); g.fillRect(x + 12, y - 5, 7, 5);
    g.fillStyle = "rgba(210,232,245,.9)"; g.fillRect(x + 2, y + 5, 18, 1); });
}
function fence(y){
  g.fillStyle = "#3b2419"; g.fillRect(0, y + 3, W, 3); g.fillRect(0, y + 9, W, 3);
  g.fillStyle = "#a87650"; g.fillRect(0, y + 3, W, 2); g.fillRect(0, y + 9, W, 2);
  for (var x = 4; x < W; x += 16){ g.fillStyle = "#3b2419"; g.fillRect(x - 1, y - 1, 5, 16); g.fillStyle = "#c08a5c"; g.fillRect(x, y, 3, 15); g.fillStyle = "#8c5c3e"; g.fillRect(x + 2, y, 1, 15); }
}
/* the coop: a red roof, plank walls, a dark round door; the eggs you still have sit on the straw by the door */
function coop(eggs){
  var x0 = 2, x1 = 36, top = PATH - 62, base = PATH + 2;
  g.fillStyle = "#3b2419"; g.fillRect(x0 + 1, top + 14, x1 - x0 - 2, base - top - 14);
  g.fillStyle = "#c08a5c"; g.fillRect(x0 + 2, top + 15, x1 - x0 - 4, base - top - 16);
  g.fillStyle = "#a87650"; for (var y = top + 20; y < base - 2; y += 6) g.fillRect(x0 + 2, y, x1 - x0 - 4, 1);
  /* roof */
  for (var r = 0; r < 16; r++){ var w = 6 + r * 2.6, cx = (x0 + x1) / 2; g.fillStyle = r === 0 ? "#3b2419" : r % 4 === 3 ? "#7a3f2c" : "#a24a28"; g.fillRect(Math.round(cx - w / 2), top + r, Math.round(w), 1); }
  g.fillStyle = "#3b2419"; g.fillRect(x0 - 2, top + 15, x1 - x0 + 4, 2);
  /* the round window, a hen peeking out */
  g.fillStyle = "#3b2419"; g.fillRect(9, top + 21, 9, 8); g.fillStyle = "#fffcf0"; g.fillRect(10, top + 23, 7, 6); g.fillStyle = "#d9644a"; g.fillRect(12, top + 22, 3, 2); g.fillStyle = "#2b1a12"; g.fillRect(14, top + 25, 1, 1); g.fillStyle = "#ffd65c"; g.fillRect(16, top + 26, 2, 1);
  /* the door */
  g.fillStyle = "#3b2419"; g.fillRect(22, base - 24, 11, 24); g.fillRect(23, base - 26, 9, 2);
  g.fillStyle = "#1a0f0a"; g.fillRect(24, base - 22, 7, 22);
  /* straw and eggs */
  g.fillStyle = "#e9c46a"; g.fillRect(3, base - 5, 18, 4); g.fillStyle = "#d6ad3c"; for (var sx = 4; sx < 21; sx += 3) g.fillRect(sx, base - 6, 1, 2);
  for (var i = 0; i < eggs; i++){ var ex = 4 + (i % 3) * 6, ey = base - 11 - Math.floor(i / 3) * 4; g.fillStyle = "#3b2419"; g.fillRect(ex, ey, 5, 7); g.fillStyle = "#fffcf0"; g.fillRect(ex + 1, ey + 1, 3, 5); g.fillStyle = "#e9d9c2"; g.fillRect(ex + 3, ey + 3, 1, 3); }
}
function draw(now){
  var t = now / 1000;
  g.fillStyle = "#22140e"; g.fillRect(0, 0, W, H);
  scene(t, state === "title");
  if (state === "title"){ drawTitle(t); return; }
  var shx = G && G.shake > 0 && !RM ? Math.round(Math.sin(t * 60) * 2) : 0;
  g.save(); g.translate(shx, 0);
  sign(); hud();
  if (G){ mugi(t); coop(G.mode === "timed" ? 3 : Math.max(0, G.lives)); foe(t); shotDraw(); chick(t); }
  g.restore();
  for (var k = 0; k < PARTS.length; k++){ var q = PARTS[k]; if (q.life <= 0) continue; g.fillStyle = q.c; g.fillRect(Math.round(q.x), Math.round(q.y), 2, 2); }
  for (k = 0; k < POPS.length; k++){ var u = POPS[k]; if (u.life <= 0) continue; txt(u.t, u.x, u.y, u.c, {align: "center", shadow: P.ink}); }
  if (G && G.sub === "ready"){ var cd = countdown(); big(cd ? String(cd) : "GET READY!", G.mode === "timed" ? "YOU HAVE 90 SECONDS." : G.mode === "endless" ? "HOW FAR CAN YOU GO?" : "20 WORDS. 3 EGGS.", 96); }
  if (G && G.sub === "end") big(G.end, "", 100);
  if (paused){ g.fillStyle = "rgba(20,10,6,.55)"; g.fillRect(0, 0, W, H); }
}
function pad6(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
function hud(){
  g.fillStyle = "#1a0f0a"; g.fillRect(0, 0, W, 11);
  txt(pad6(G ? G.score : 0), 3, 2, P.gold);
  if (!G) return;
  if (G.mode === "timed"){ var c = Math.max(0, Math.ceil(G.clock)); txt(Math.floor(c / 60) + ":" + (c % 60 < 10 ? "0" : "") + (c % 60), W / 2, 2, c <= 10 ? P.pink : P.cream, {align: "center"}); }
  else if (G.mode === "relaxed") txt("NO. " + Math.min(Math.max(G.k + 1, 1), TUNE.N) + "/" + TUNE.N, W / 2, 2, P.cream, {align: "center"});
  else txt("NO. " + Math.max(1, G.k + 1), W / 2, 2, P.cream, {align: "center"});
  if (G.mode !== "timed") for (var i = 0; i < Math.max(G.lives, 0); i++) egg(W - 8 - i * 8, 2);
  else if (G.streak > 1) txt("x" + G.streak, W - 3, 2, P.teal, {align: "right"});
}
function egg(x, y){ g.fillStyle = "#fffcf0"; g.fillRect(x + 1, y, 4, 1); g.fillRect(x, y + 1, 6, 5); g.fillRect(x + 1, y + 6, 4, 1); g.fillStyle = "#e9d9c2"; g.fillRect(x + 4, y + 3, 1, 3); }
/* the word's sign: warm parchment in a wooden frame, hung on two ropes (the words are HTML over it) */
function sign(){
  g.fillStyle = "#6b4a36"; g.fillRect(22, 11, 1, SY - 10); g.fillRect(W - 23, 11, 1, SY - 10);
  g.fillStyle = "#1a0f0a"; g.fillRect(3, SY + 2, W - 6, SH);
  g.fillStyle = "#3b2419"; g.fillRect(3, SY, W - 6, SH);
  g.fillStyle = "#a87650"; g.fillRect(4, SY + 1, W - 8, SH - 2);
  g.fillStyle = "#c08a5c"; g.fillRect(4, SY + 1, W - 8, 1);
  g.fillStyle = "#f6ead2"; g.fillRect(7, SY + 4, W - 14, SH - 8);
  g.fillStyle = "#e8d6b6"; g.fillRect(7, SY + SH - 5, W - 14, 1);
  g.fillStyle = "#3b2419"; [[5, SY + 2], [W - 7, SY + 2], [5, SY + SH - 4], [W - 7, SY + SH - 4]].forEach(function(n){ g.fillRect(n[0], n[1], 2, 2); });
  g.fillStyle = "#e9c46a"; g.fillRect(21, SY - 1, 3, 2); g.fillRect(W - 24, SY - 1, 3, 2);
}
/* Mugi watches from the fence, and hops when you get one */
function mugi(t){
  if (!SP.mugi) return;
  var hop = G && G.cheer > 0 && !RM ? Math.round(Math.abs(Math.sin(G.cheer * 9)) * 3) : 0;
  g.drawImage(SP.mugi, 128, FB - 30 - hop, 20, 32);
}
/* the fox trots left toward the coop (a crow flies); hit by a seed, it jumps and runs (or flies) away; on a miss it slips into the coop */
function foe(t){
  var c = G.foe; if (!c || !SP.fox) return;
  if (c.st === "steal" && c.x <= FOE_X1 - 24) return;   /* inside the coop */
  if (c.x > W + 4 || c.y < -22) return;
  var spr, y = Math.round(c.y);
  if (c.kind === "crow"){ var f = RM ? 0 : Math.floor(c.t * (c.st === "walk" ? 6 : 12)) % 2; spr = c.st === "run" ? SP.crow.right[f] : SP.crow.left[f]; }
  else { var f4 = RM ? 0 : Math.floor(c.t * (c.st === "walk" ? 6 : 14)) % 4; spr = c.st === "run" ? SP.fox.right[f4] : SP.fox.left[f4];
    if (c.st === "run" && c.t < .25 && !RM) y -= Math.round(Math.sin(c.t / .25 * Math.PI) * 6); }   /* a startled jump */
  g.drawImage(spr, Math.round(c.x), y);
  if (c.st === "run" && c.t < .7){ txt("!", Math.round(c.x) + 12, y - 9, P.pink, {align: "center", shadow: P.ink}); }
}
function shotDraw(){
  if (!G.shot || G.sub !== "fly") return; var s = G.shot, f = Math.min(1, s.t / TUNE.flight);
  var x = s.x0 + (s.x1 - s.x0) * f, y = s.y0 + (s.y1 - s.y0) * f - Math.sin(f * Math.PI) * 14;
  g.fillStyle = "rgba(255,214,92,.55)"; for (var k = 1; k <= 3; k++){ var ff = Math.max(0, f - k * .08); g.fillRect(Math.round(s.x0 + (s.x1 - s.x0) * ff), Math.round(s.y0 + (s.y1 - s.y0) * ff - Math.sin(ff * Math.PI) * 14), 2, 2); }
  g.fillStyle = "#f2cf6b"; g.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3); g.fillStyle = "#3b2419"; g.fillRect(Math.round(x), Math.round(y), 1, 1);
}
function chick(t){
  var spr = SP.chick;
  if (G.bonk > 0) spr = SP.bonk || SP.chick;
  else if (G.cheer > 0) spr = SP.happy || SP.chick;
  else if (G.sub === "fly") spr = SP.wings || SP.chick;
  else if (!RM && G.sub === "type" && Math.floor(t * 2) % 2) spr = SP.step || SP.chick;
  if (!spr) return;
  var hop = RM ? 0 : G.hop > 0 ? Math.sin((1 - G.hop / .22) * Math.PI) * 5 : G.cheer > 0 ? Math.abs(Math.sin(G.cheer * 10)) * 4 : 0;
  worn(spr, CX - 6, PATH - 20 - Math.round(hop));
}
function big(t, sub, y){ g.fillStyle = "rgba(34,20,14,.88)"; g.fillRect(0, y - 6, W, sub ? 34 : 24); R.text(g, t, W / 2, y, P.gold, {align: "center", scale: 2, shadow: P.ink}); if (sub) txt(sub, W / 2, y + 17, P.cream, {align: "center"}); }

/* the title: the name on a sign, the tagline, the coop; a fox trots in, the chick fires, the fox runs away */
function drawTitle(t){
  g.fillStyle = "#1a0f0a"; g.fillRect(0, 0, W, 11);
  g.fillStyle = "#3b2419"; g.fillRect(16, 16, W - 32, 52); g.fillStyle = "#a87650"; g.fillRect(17, 17, W - 34, 50); g.fillStyle = "#8c5c3e"; for (var y = 24; y < 66; y += 9) g.fillRect(18, y, W - 36, 1);
  g.fillStyle = "#6b4a36"; g.fillRect(30, 11, 1, 6); g.fillRect(W - 31, 11, 1, 6);
  R.text(g, "KANA", W / 2, 22, P.cream, {align: "center", scale: 2, shadow: P.ink});
  R.text(g, "KEYS!", W / 2, 40, P.gold, {align: "center", scale: 3, shadow: P.ink});
  /* the tagline: cream on a dark strip, two lines (legible first) */
  g.fillStyle = "rgba(34,20,14,.9)"; g.fillRect(8, 70, W - 16, 24);
  txt("Type the reading", W / 2, 73, P.cream, {align: "center"});
  txt("to save the eggs!", W / 2, 83, P.cream, {align: "center"});
  if (SP.mugi) g.drawImage(SP.mugi, 128, FB - 30 - (title.cheer ? 2 : 0), 20, 32);
  coop(3);
  /* the loop: a fox trots in (0-2.4 s), the chick fires (2.4), the fox jumps and runs away, then a pause */
  var cyc = RM ? 1 : t % 5, cx, st, ct;
  if (cyc < 2.4){ cx = FOE_X0 - (FOE_X0 - 96) * (cyc / 2.4); st = "walk"; ct = cyc; } else { cx = 96 + (cyc - 2.7) * 110 * (cyc > 2.7 ? 1 : 0); st = "run"; ct = cyc - 2.4; }
  title.cheer = cyc > 2.7 && cyc < 3.5;
  if (SP.fox && cx < W + 4){ var set = SP.fox, f = RM ? 0 : Math.floor(ct * (st === "walk" ? 6 : 14)) % 4, cy = PATH - 20;
    if (st === "run" && ct > .3 && ct < .55 && !RM) cy -= Math.round(Math.sin((ct - .3) / .25 * Math.PI) * 6);
    g.drawImage(st === "walk" ? set.left[f] : set.right[f], Math.round(cx), cy);
    if (st === "run" && ct > .3 && ct < 1) txt("!", Math.round(cx) + 12, cy - 9, P.pink, {align: "center", shadow: P.ink}); }
  title.word = cyc < 2.7 && !RM && cx + 34 <= W - 2 ? {x: cx, y: PATH - 34} : null;   /* the tag shows only once the fox is fully on the screen */
  if (!RM && cyc > 2.4 && cyc < 2.7){ var f2 = (cyc - 2.4) / .3; g.fillStyle = "#f2cf6b"; g.fillRect(Math.round(CX + 8 + (104 - CX - 8) * f2), Math.round(PATH - 12 - Math.sin(f2 * Math.PI) * 14), 3, 3); }
  if (!RM && cyc > 2.7 && cyc < 2.75 && !title.burst){ title.burst = 1; burst(106, PATH - 10, 14); } if (cyc < 1) title.burst = 0;
  for (var k = 0; k < PARTS.length; k++){ var q = PARTS[k]; if (q.life <= 0) continue; q.life -= 1 / 60; q.x += q.vx / 60; q.y += q.vy / 60; q.vy += 2; g.fillStyle = q.c; g.fillRect(Math.round(q.x), Math.round(q.y), 2, 2); }
  var spr = title.cheer ? (SP.happy || SP.chick) : cyc > 2.3 && cyc < 2.7 ? (SP.wings || SP.chick) : SP.chick, hop = !RM && cyc > 2.4 && cyc < 2.62 ? Math.sin((cyc - 2.4) / .22 * Math.PI) * 5 : 0;
  if (spr) worn(spr, CX - 6, PATH - 20 - Math.round(hop));
  titleLabels();
}
/* the title fox's word (HTML: a crisp Japanese font), on a little tag above its head */
function titleLabels(){
  var el = document.getElementById("tlab"); if (!el) return;
  var w = title.word; if (!w){ el.style.display = "none"; return; }
  var r = cv.getBoundingClientRect(), s = scr.getBoundingClientRect(), k = r.width / W;
  el.style.display = "grid"; el.style.left = Math.round(r.left - s.left + (w.x - 2) * k) + "px"; el.style.top = Math.round(r.top - s.top + w.y * k) + "px";
  el.style.width = Math.round(32 * k) + "px"; el.style.height = Math.round(12 * k) + "px"; el.style.fontSize = Math.round(8.5 * k) + "px";
}

/* ---------- the HTML layer: the word on the sign, the typing box and Next ---------- */
function place(el, x, y, w, h){
  var r = cv.getBoundingClientRect(), s = scr.getBoundingClientRect(), k = r.width / W;
  el.style.left = Math.round(r.left - s.left + x * k) + "px"; el.style.top = Math.round(r.top - s.top + y * k) + "px";
  if (w != null) el.style.width = Math.round(w * k) + "px"; if (h != null) el.style.height = Math.round(h * k) + "px";
  return k;
}
var HEAR_SVG = '<svg viewBox="0 0 20 20" width="1em" height="1em" aria-hidden="true" focusable="false"><path d="M3 7h3l4-3.5v13L6 13H3z" fill="currentColor"/><path d="M13 6.5c1.3 1 2 2.2 2 3.5s-.7 2.5-2 3.5M15.2 4c2 1.6 3 3.6 3 6s-1 4.4-3 6" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
function renderSign(){
  if (!G || !G.cur){ signEl.innerHTML = ""; return; }
  var w = G.cur, res = G.sub === "result" || G.sub === "fly", j = G.judge;
  var sz = w.w.length > 6 ? " l" : w.w.length > 4 ? " m" : "";
  var head = G.show === "hear" && !res ? '<button type="button" class="kk-hear big">' + HEAR_SVG + ' Hear it again</button>'
    : '<p class="kk-w' + sz + (w.kana ? " kana" : "") + '" lang="ja">' + esc(w.w) + '</p>';
  var sub;
  if (res && j){
    sub = '<p class="kk-r ' + (j.ok ? "ok" : "no") + '"><b>' + (j.ok ? "RIGHT! " : j.why === "slow" ? "TOO SLOW! " : j.why === "show" ? "" : "NOT QUITE! ") + '</b>' +
      (w.kana ? '<span lang="ja">' + esc(w.w) + '</span> is <b class="ro">' + esc(w.ro) + '</b>' : '<span lang="ja">' + esc(w.r) + '</span>' + (w.m ? ' · ' + esc(w.m) : '')) +
      ' <button type="button" class="kk-hear" aria-label="Hear it again">' + HEAR_SVG + '</button></p>';
  } else {
    sub = '<p class="kk-m">' + (w.m ? esc(w.m) : (w.kana ? "Type it in romaji." : "")) + '</p>' +
      '<p class="kk-h' + (G.hinted ? " on" : "") + '"><span class="kk-hint"' + (G.hinted ? ' aria-live="polite"' : '') + '>' + (G.hinted ? 'Hint: <span lang="ja">' + esc(w.kana ? w.ro : w.r) + '</span>' : '') + '</span>' +
      /* Show me: only before the hint (after it, the reading is already there), and it says what it costs */
      (G.hinted ? '' : '<button type="button" class="kk-show">Show me <span class="kk-cost">(' + (G.mode === "timed" ? "no points" : "the " + (G.foe && G.foe.kind === "crow" ? "crow" : "fox") + " takes an egg") + ')</span></button>') + '</p>';
  }
  signEl.innerHTML = head + sub;
}
function syncBar(){
  var on = state === "play" && G && (G.sub === "type" || G.sub === "fly" || G.sub === "result") && !paused;
  barEl.hidden = !on;
  if (!G) return;
  var res = G.sub === "result";
  okBtn.innerHTML = res ? 'Next<span aria-hidden="true"> ▶</span>' : 'OK<span aria-hidden="true"> ⏎</span>';
  okBtn.className = "kk-ok" + (res ? " next" : "");
  okBtn.setAttribute("aria-label", res ? "Next word" : "Check");
  inp.setAttribute("aria-label", res ? "Press Enter for the next word" : "Type the reading");
}
function layout(){
  if (!G) return;
  place(signEl, 8, SY + 4, W - 16, SH - 8);
  place(barEl, 4, H - IB + 3, W - 8, IB - 5);
}

/* ---------- the keyboard on a phone: while you play, the game fits the space above it ---------- */
function fitKeyboard(){
  var vv = root.visualViewport, h = document.documentElement;
  if (!vv || state !== "play"){ h.classList.remove("kk-vv"); return; }
  var shrunk = vv.height < root.innerHeight - 80;
  h.classList.toggle("kk-vv", shrunk);
  if (shrunk){ h.style.setProperty("--kk-vh", Math.round(vv.height) + "px"); h.style.setProperty("--kk-top", Math.round(vv.offsetTop) + "px"); }
  if (screen) screen.fit();
}

/* ---------- pages: title, play, pause, results ---------- */
var PAUSE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>';
function setPaused(b){
  if (state !== "play" || !G || G.sub === "end") b = false;
  if (paused === b) return; paused = b; var pz = document.getElementById("pz"), mn = document.getElementById("menu");
  if (pz){ pz.setAttribute("aria-pressed", String(b)); pz.setAttribute("aria-label", b ? "Resume" : "Pause"); pz.innerHTML = b ? PLAY_SVG : PAUSE_SVG; }
  if (mn){ mn.innerHTML = b ? menuHTML() : ""; mn.hidden = !b; }
  layer.hidden = b; syncBar();
  if (b){ R.sfx("pause"); AFX.musicStop(); R.session.off(); say("Paused."); try { inp.blur(); } catch(e){} var rb = document.getElementById("resume"); if (rb) rb.focus({preventScroll: true}); }
  else { R.session.on(); AFX.musicStart(song()); say("Game resumed."); focusInput(); }
}
function howHTML(){
  return '<p class="rg-keys">Type in romaji: <b>ka</b> → <span lang="ja">か</span>, <b>shi</b> → <span lang="ja">し</span>, <b>nn</b> → <span lang="ja">ん</span>, <b>-</b> → <span lang="ja">ー</span>. ' +
    'Double a consonant for <span lang="ja">っ</span> (<b>kitte</b> → <span lang="ja">きって</span>). <span lang="ja">を</span> is <b>wo</b>. A Japanese keyboard works too. ' +
    (R.coarse() ? 'After each word, tap <b>Next</b>.' : '<kbd>Enter</kbd> checks your answer, and goes on after it. <kbd>Esc</kbd> pauses.') + '</p>';
}
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume"><span aria-hidden="true">▶ </span>Resume</button>' + howHTML() +
    '<p class="rg-keys">The word clears the moment your reading is right. After a few seconds the reading shows as a hint, for fewer points. Your first wrong try is free; the second lets the fox in. <b>Show me</b> gives you the reading, but the fox gets in too (in Time Attack: 0 points, and no egg is lost).</p>' +
    '<div class="mrow"><button class="btn" id="quit">Game menu</button><a class="btn" href="index.html" id="back2" aria-label="Back to the Arcade"><span aria-hidden="true">‹ </span>Arcade</a></div></div>';
}
function start(){
  R.unlock();
  if (!KL || !root.ICA_AUDIO){ say("Loading the words…"); loadWords(function(){ if (state === "title") start(); }); return; }
  if (!deckOf(levelOf()).length){ say("The words didn’t load. Check your connection and try again."); return; }
  R.sfx("start"); state = "play"; paused = false; var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false;
  panelPlay(); lay(true); newGame(modeOf()); layer.hidden = false; R.play(true); AFX.musicStart(song()); R.session.on(); screen.fit(); sizeCrt(); window.scrollTo(0, 0);
  inp.value = ""; syncBar(); focusInput();   /* the tap on START opens the phone's keyboard now, during the countdown */
}
function toTitle(){ state = "title"; paused = false; G = null; AFX.musicStop(); R.play(false); lay(false); fitKeyboard(); layer.hidden = true; signEl.innerHTML = ""; syncBar(); var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  try { inp.blur(); } catch(e){}
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false; panelTitle(); screen.fit(); sizeCrt(); }
function sndBtns(){
  var on = AFX.soundOn(), mu = AFX.musicOn();
  return '<button class="iconbtn" id="snd" aria-pressed="' + on + '" aria-label="Sound effects" title="Sound ' + (on ? "on" : "off") + '"><span aria-hidden="true">' + (on ? "🔊" : "🔇") + '</span></button>' +
    '<button class="iconbtn' + (mu ? "" : " off") + '" id="mus" aria-pressed="' + mu + '" aria-label="Music" title="Music ' + (mu ? "on" : "off") + '"><span aria-hidden="true">♪</span></button>';
}
function syncSnd(){ var s = document.getElementById("sndw"); if (s) s.innerHTML = sndBtns(); }
function segs(id, label, list, cur, attr){
  return '<div><h2 id="' + id + '">' + label + '</h2></div><div class="segs" role="group" aria-labelledby="' + id + '">' + list.map(function(x){ return '<button type="button" ' + attr + '="' + x[0] + '" aria-pressed="' + (x[0] === cur) + '">' + x[1] + '</button>'; }).join("") + '</div>';
}
function panelTitle(){
  var m = modeOf(), row = MODES.filter(function(x){ return x[0] === m; })[0], best = AFX.top(store(), BOARD[m]);
  document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML =
    segs("lv-l", "Level", LEVELS, levelOf(), "data-plv") + segs("sh-l", "Play by", SHOWS, showOf(), "data-psh") + segs("md-l", "Mode", MODES, m, "data-pmode") +
    '<p class="rg-hint" aria-live="polite">' + esc(row[2]) + '</p>' +
    '<div class="rg-best"><span>MUGI’S BEST <b>' + AFX.num(AFX.mugiScore(store(), BOARD[m])) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    '<div class="rg-go"><button class="btn primary" id="start">START<span aria-hidden="true"> ▶</span></button></div>' +
    '<p class="intro">A word hangs on the sign, and a fox sneaks toward the coop. <b>Type the word’s reading</b> before the fox gets there: the chick fires a seed and the fox runs away. If the fox reaches the coop, it takes an egg. With <b>Hear it</b>, listen and type what you hear. After each word, the sign shows the reading and the meaning, and the game waits until you tap <b>Next</b>.</p>' +
    '<div class="rg-opts">' + R.crtOpt(crtOn()) + '</div>' + howHTML();
  if (startCard) startCard.refresh();
}
function panelPlay(){ document.getElementById("pz").hidden = false; document.getElementById("pz").innerHTML = PAUSE_SVG; document.getElementById("panel").innerHTML = ""; }
function sizeCrt(){ if (scr) scr.classList.toggle("crt-on", crtOn()); }
function results(){
  state = "res"; paused = false; AFX.musicStop(); R.session.off(); R.play(false); lay(false); fitKeyboard(); layer.hidden = true; syncBar(); try { inp.blur(); } catch(e){}
  var st = store(), key = BOARD[G.mode], prev = AFX.top(st, key), isBest = G.score > 0 && (prev == null || G.score > prev), first = prev == null && G.score > 0;
  var entry = G.score > 0 ? AFX.add(st, key, G.score) : null; ICA.save();
  var n = G.log.length, acc = n ? Math.round(100 * G.right / n) : 0, grade = AFX.grade(G.right, n, 10), base = "../";
  AFX.sfx(isBest ? "best" : G.right === n ? "clear" : "end");
  var mood = (isBest && !first) || grade === "S" || grade === "A" ? "yay" : grade === "B" ? "hello" : "think";
  var line = grade === "S" ? "Every word typed right. Your fingers know their kana!" + (isBest && !first ? " And a new best!" : "") : first ? "First score saved! Play again to beat it." : isBest ? "New best! Your typing is getting fast." :
    grade === "A" ? "So close! Listen to the word or two above." : grade === "B" ? "Nice work. Tap 🔊 to hear the tricky ones again." : "Good practice. Say each word out loud as you type it.";
  var rows = G.log.map(function(x, i){ var w = x.w;
    return '<li class="' + (x.ok ? "ok" : "no") + '"><span class="kk-rw" lang="ja">' + esc(w.w) + '</span><span class="kk-rr"><span lang="ja">' + esc(w.r) + '</span>' + (w.kana ? ' · ' + esc(w.ro) : '') + (w.m ? ' · ' + esc(w.m) : '') + '</span>' +
      '<button type="button" class="iconbtn kk-say" data-say="' + i + '" aria-label="Hear ' + esc(w.w) + '">🔊</button></li>'; }).join("");
  var label = G.mode === "endless" ? "ENDLESS · " + n + " WORDS" : G.mode === "timed" ? "TIME ATTACK" : "NORMAL";
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  results.log = G.log;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh" data-nosay><h2 class="rt" id="rh">KANA KEYS · ' + esc(nameOf(LEVELS, G.level).toUpperCase()) + ' · ' + esc(label) + '</h2>' +
    '<div class="endl' + (G.end === "ALL CLEAR!" ? '' : ' out') + '">' + esc(G.end) + '</div>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow"><div class="grade"><span class="sr-only">Grade </span>' + grade + '</div><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>' +
    G.right + ' of ' + n + ' right · accuracy ' + acc + '%' + (G.best > 1 ? '<br>best streak: ' + G.best + ' in a row' : '') + '</div></div>' +
    '<div class="rg-rules kk-list"><h3>YOUR WORDS</h3><ol>' + rows + '</ol></div>' +
    '<div class="rg-board" aria-label="Top five"><h3>KANA KEYS · ' + esc(nameOf(MODES, G.mode).toUpperCase()) + ' · TOP 5</h3>' + AFX.boardRows(st, key, entry, base) + '</div>' +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt=""><p><b>Mugi:</b> ' + esc(AFX.mugiSay(st, key, G.score, line)) + '</p></div>' +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. " + G.end + " Score " + G.score + ". " + G.right + " of " + n + " right.");
  var a = document.getElementById("again"); if (a) a.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
function confirmQuit(then){
  if (state !== "play" || !G || G.sub === "end"){ then(); return; }
  setPaused(true);
  var d = document.createElement("dialog"); d.className = "rg-dlg"; d.setAttribute("aria-labelledby", "qdt");
  d.innerHTML = '<h2 id="qdt">Quit Kana Keys?</h2><p>Your score for this game won’t be saved.</p><div class="row"><button class="btn" value="stay" autofocus>Keep playing</button><button class="btn primary" value="quit">Quit</button></div>';
  document.body.appendChild(d);
  d.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) d.close(b.value); });
  d.addEventListener("close", function(){ var v = d.returnValue; d.parentNode.removeChild(d); if (v === "quit"){ AFX.musicStop(); R.session.off(); then(); } });
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}

function mount(){
  app = document.getElementById("app");
  app.innerHTML = '<div class="rg-bar"><a class="btn small bk" href="index.html" id="back">‹ Arcade</a><span class="gt">KANA KEYS</span>' +
    '<button class="iconbtn" id="pz" aria-label="Pause" aria-pressed="false" hidden>' + PAUSE_SVG + '</button><span id="sndw" style="display:contents">' + sndBtns() + '</span></div>' + R.session.card("../") +
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="-1" role="img" aria-label="Kana Keys game screen. A fox walks toward the coop. The word is on the sign; type its reading in the box under the screen." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div>' +
    '<div class="kk-layer" id="layer" hidden data-nosay><div class="kk-sign" id="sign"></div>' +
    '<form class="kk-bar" id="kbar" hidden autocomplete="off" onsubmit="return false"><input id="ki" type="text" lang="ja" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="Type the reading">' +
    '<button type="button" class="kk-ok" id="kok">OK</button></form></div>' +
    '<div class="kk-tlab" id="tlab" aria-hidden="true" lang="ja">きつね</div>' +
    '<div class="rg-menu" id="menu" hidden data-nosay></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p>' +
    '<section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = document.getElementById("cv"); scr = document.getElementById("scr"); live = document.getElementById("live"); scr.classList.add("rg-top");   /* stays at the top while playing: the phone keyboard opens under it */
  layer = document.getElementById("layer"); signEl = document.getElementById("sign"); barEl = document.getElementById("kbar"); inp = document.getElementById("ki"); okBtn = document.getElementById("kok");
  var cab = document.getElementById("cab");
  screen = R.Screen(cv, W, H, {box: scr, thumb: 0, overlays: [scr.querySelector(".crt")],
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});
  g = screen.ctx; sprites();
  /* typing: romaji turns into kana as you type (a final "nn" shows ん at once; a vowel or y after it brings the n back) */
  var nnShown = false;
  inp.addEventListener("input", function(e){
    if (!G || G.sub !== "type"){ if (G && G.sub === "result") inp.value = ""; return; }
    if (!e.isComposing && /[a-zA-Z\-']/.test(inp.value)){ var raw = inp.value; if (nnShown && /ん[aiueoy][a-z]*$/i.test(raw)) raw = raw.replace(/ん([aiueoy][a-z]*)$/i, "nn$1"); nnShown = false; var c = RK.conv(raw, true); if (/nn$/i.test(c)){ c = c.slice(0, -2) + "ん"; nnShown = true; } if (c !== inp.value) inp.value = c; }
    if (!e.isComposing) check(false);
  });
  inp.addEventListener("compositionend", function(){ check(false); });
  inp.addEventListener("keydown", function(e){
    if (e.key === "Escape"){ e.preventDefault(); setPaused(true); return; }
    if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229){ e.preventDefault(); if (G && G.sub === "result") next(); else check(true); }
  });
  /* a tap on OK / Next must not close the phone's keyboard: keep the focus in the box */
  okBtn.addEventListener("pointerdown", function(e){ e.preventDefault(); });
  okBtn.addEventListener("click", function(){ if (G && G.sub === "result") next(); else check(true); focusInput(); });
  signEl.addEventListener("pointerdown", function(e){ if (e.target.closest("button")) e.preventDefault(); });
  signEl.addEventListener("click", function(e){
    if (e.target.closest(".kk-hear")){ play(); focusInput(); return; }
    if (e.target.closest(".kk-show") && G && G.sub === "type"){ miss("show"); focusInput(); }
  });
  /* tapping the game screen while playing brings the keyboard back */
  cv.addEventListener("click", function(){ if (state === "play") focusInput(); });
  document.addEventListener("keydown", function(e){
    if (e.altKey || e.ctrlKey || e.metaKey || e.target === inp || document.querySelector("dialog[open]") || document.getElementById("sheetbg")) return;
    var k = e.key, tg = e.target;
    if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.tagName === "SELECT")) return;
    if ((k === "p" || k === "P" || k === "Escape") && state === "play"){ setPaused(!paused); e.preventDefault(); return; }
    if (paused || state !== "play" || !G) return;
    if (k === "Enter" && G.sub === "result"){ var ae = document.activeElement; if (ae && (ae.tagName === "A" || ae.tagName === "BUTTON")) return; e.preventDefault(); next(); return; }
    if (k.length === 1 && G.sub === "type"){ focusInput(); }   /* typing anywhere goes into the box */
  });
  startCard = R.StartCard(scr, cv, {
    groups: function(){ return [
      {label: "Level", opts: LEVELS, cur: levelOf(), set: function(l){ setLevel(l); panelTitle(); }},
      {label: "Play by", opts: SHOWS, cur: showOf(), set: function(m){ setShow(m); panelTitle(); }},
      {label: "Mode", opts: MODES.map(function(x){ return [x[0], x[1]]; }), cur: modeOf(), set: function(m){ setMode(m); panelTitle(); }}]; },
    hint: function(){ return (showOf() === "hear" ? "Hear it: listen, then type what you hear. " : "See it: the word is on the sign; type how it’s read. ") + MODES.filter(function(x){ return x[0] === modeOf(); })[0][2]; },
    note: function(){ var b = AFX.top(store(), BOARD[modeOf()]); return b != null ? "Your best: " + AFX.num(b) : ""; },
    start: function(){ start(); }});
  loop = R.Loop(step, function(t){ draw(t); screen.present(); if (state === "play" && G && !paused) layout(); startCard.frame(state === "title"); var tl = document.getElementById("tlab"); if (tl && (state !== "title" || startCard.isOpen())) tl.style.display = "none"; }); loop.start();
  panelTitle(); sizeCrt(); loadWords();
  if (root.visualViewport){ root.visualViewport.addEventListener("resize", fitKeyboard); root.visualViewport.addEventListener("scroll", fitKeyboard); }
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ setPaused(true); loop.stop(); } else loop.start(); });
  root.addEventListener("blur", function(){ if (state === "play" && !AUTO) setPaused(true); });
  ICA.onSheet = function(open){ if (open && state === "play") setPaused(true); };
  ICA.onSettings = function(k){ if (k === "sound" || k === "vol"){ syncSnd(); AFX.applyVolume(); if (!AFX.soundOn()) AFX.musicStop(); } };
  app.addEventListener("click", function(e){
    var t;
    if ((t = e.target.closest("[data-pmode]"))){ setMode(t.getAttribute("data-pmode")); R.sfx("tick"); panelTitle(); return; }
    if ((t = e.target.closest("[data-plv]"))){ setLevel(t.getAttribute("data-plv")); R.sfx("tick"); panelTitle(); return; }
    if ((t = e.target.closest("[data-psh]"))){ setShow(t.getAttribute("data-psh")); R.sfx("tick"); panelTitle(); return; }
    if ((t = e.target.closest("[data-say]"))){ var x = (results.log || [])[+t.getAttribute("data-say")]; if (x) ICA.say("ja", x.w.key, t); return; }
    if (e.target.closest("#start") || e.target.closest("#again")){ start(); return; }
    if (e.target.closest("#quit")){ confirmQuit(toTitle); return; }
    if (e.target.closest("#pz")){ setPaused(!paused); return; }
    if (e.target.closest("#resume")){ setPaused(false); return; }
    if (e.target.closest("#snd")){ R.setSound(!AFX.soundOn()); syncSnd(); R.sfx("tick"); return; }
    if (e.target.closest("#mus")){ R.setMusic(!AFX.musicOn()); syncSnd(); if (AFX.musicOn() && state === "play" && !paused) AFX.musicStart(song()); return; }
    if ((t = e.target.closest("[data-brk]"))){ R.session.reset(); var bc = t.closest(".brk"); bc.parentNode.removeChild(bc); return; }
    if (e.target.closest("#back, #back2")){ if (state === "play" && G && G.sub !== "end"){ e.preventDefault(); confirmQuit(function(){ location.href = "index.html"; }); } }
  });
  app.addEventListener("change", function(e){ if (e.target.id === "optcrt"){ cfg().crt = e.target.checked; ICA.save(); sizeCrt(); } });
}
/* the song: the Arcade's own "keys" (the one Kana Keys always had) */
function song(){ return "keys"; }

root.KanaKeys = {mount: mount, TUNE: TUNE, RK: RK,
  _auto: function(b){ AUTO = b; }, _g: function(){ return G; }, _state: function(){ return state; }, _next: next, _deck: deckOf, _matches: function(v){ return matches(v); },
  _type: function(s){ inp.value = s; inp.dispatchEvent(new Event("input")); }, _enter: function(){ if (G && G.sub === "result") next(); else check(true); },
  _new: function(mode){ setMode(mode); start(); }, _ready: function(){ return !!KL && !!root.ICA_AUDIO; },
  _run: function(secs){ var n = Math.round(secs * 120); for (var k = 0; k < n && state === "play"; k++) step(1 / 120); return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);

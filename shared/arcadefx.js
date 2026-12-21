/* IT CHICK Academy · Arcade sound, music, effects and high-score boards.
   Chiptune sounds and the background tune are made with the Web Audio API (no sound files).
   Effects switch off when the device asks for reduced motion. Boards live in the store under arcade.boards. */
(function(root){
"use strict";
var AFX = {};
var RM = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
AFX.reduced = RM;

/* ---------- audio ---------- */
var AC = null, MASTER = null, NOISE = null, FXG = null, MUSG = null, talking = 0;
AFX.soundOn = function(){ return true; };       // the page replaces these with its settings
AFX.musicOn = function(){ return true; };
AFX.fxVol = function(){ return 1; };            // 0..1, from the volume sliders in Settings
AFX.musicVol = function(){ return 1; };
function ac(){
  if (!AC){
    try {
      AC = new (root.AudioContext || root.webkitAudioContext)();
      MASTER = AC.createGain(); MASTER.gain.value = 0.9;
      /* the compressor adds make-up gain, so a soft ceiling after it keeps every peak under -3 dBFS (linear below -6 dBFS, never a hard clip) */
      var comp = AC.createDynamicsCompressor(), ceil = AC.createWaveShaper(), cv = new Float32Array(2049), a = .5, c = .708;
      for (var k = 0; k < cv.length; k++){ var x = k / 1024 - 1, m = Math.abs(x); cv[k] = (m <= a ? m : a + (c - a) * Math.tanh((m - a) / (c - a))) * (x < 0 ? -1 : 1); }
      ceil.curve = cv; ceil.oversample = "2x"; MASTER.connect(comp); comp.connect(ceil); ceil.connect(AC.destination);
      FXG = AC.createGain(); FXG.connect(MASTER); MUSG = AC.createGain(); MUSG.connect(MASTER);
      NOISE = AC.createBuffer(1, AC.sampleRate * 0.5, AC.sampleRate);
      var d = NOISE.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1;
    } catch(e){ AC = null; }
  }
  if (AC && AC.state === "suspended" && AC.resume) AC.resume();
  return AC;
}
var duckF = 1;   /* a game can turn its music down under its own effects (Color Match while a ball is in play) */
function vols(){ if (FXG){ FXG.gain.value = AFX.fxVol(); MUSG.gain.value = AFX.musicVol() * (talking ? .2 : 1) * duckF; } }
AFX.applyVolume = vols;
AFX.duckMusic = function(f){ duckF = f == null ? 1 : Math.max(0, Math.min(1, +f || 0)); vols(); };
/* the effects bus for games that build their own sounds: null when sound is off or the effects volume is 0 */
AFX.fxOut = function(){ if (!AFX.soundOn() || !AFX.fxVol()) return null; try { var c = ac(); if (!c || !FXG) return null; vols(); return {ctx: c, out: FXG}; } catch(e){ return null; } };
var OUT = null;   // which bus the next tones go to: effects by default, music while the tune is scheduled
function tone(f, t0, d, type, vol, slide){
  var c = ac(); if (!c) return;
  var t = c.currentTime + t0, o = c.createOscillator(), g = c.createGain();
  o.type = type || "square"; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(OUT || FXG || MASTER); o.start(t); o.stop(t + d + 0.02);
}
function noise(t0, d, vol, freq){
  var c = ac(); if (!c) return;
  var t = c.currentTime + t0, n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  n.buffer = NOISE; f.type = "lowpass"; f.frequency.setValueAtTime(freq || 3000, t); f.frequency.exponentialRampToValueAtTime(80, t + d);
  g.gain.setValueAtTime(vol || 0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  n.connect(f); f.connect(g); g.connect(OUT || FXG || MASTER); n.start(t); n.stop(t + d);
}
var SFX = {
  tap:   function(){ tone(880, 0, .05, "square", .14); tone(1320, .04, .05, "square", .1); },
  flip:  function(){ tone(520, 0, .05, "square", .1); tone(780, .04, .06, "square", .1); },
  ok:    function(k){ var m = Math.pow(2, Math.min(k || 0, 12)/12); tone(988*m, 0, .06, "square", .2); tone(1319*m, .055, .2, "square", .2); },
  no:    function(){ tone(220, 0, .28, "sawtooth", .2, 70); tone(110, 0, .3, "square", .13, 55); noise(0, .18, .3, 1200); },
  boom:  function(){ noise(0, .7, .85, 4000); tone(120, 0, .6, "triangle", .45, 30); },
  combo: function(){ for (var i = 0; i < 10; i++) tone(330*Math.pow(2, i/5), i*.035, .06, "square", .15); tone(1319, .36, .3, "square", .17); tone(1760, .36, .3, "triangle", .17); },
  count: function(){ tone(523, 0, .12, "square", .2); },
  go:    function(){ tone(1046, 0, .4, "square", .22); noise(0, .2, .22, 6000); },
  tick:  function(){ tone(1397, 0, .05, "square", .12); },
  end:   function(){ [523,494,466,440,415].forEach(function(f, i){ tone(f, i*.15, .17, "square", .16); }); tone(392, .75, .6, "square", .18, 98); },
  clear: function(){ [659,784,988].forEach(function(f, i){ tone(f, i*.1, .12, "triangle", .2); }); tone(1319, .32, .35, "triangle", .2); tone(988, .32, .35, "square", .08); },   /* all right, no new best: bright, short, no fanfare */
  best:  function(){ [523,659,784,1046,784,1046].forEach(function(f, i){ tone(f, i*.08, .1, "square", .18); }); tone(1319, .5, .6, "square", .2); tone(659, .5, .6, "triangle", .28); noise(.5, .25, .18, 8000); }
};
/* raw notes for games that make their own sounds (arcade/retro.js): same switch, same effects bus and volume */
AFX.tone = function(f, t0, d, type, vol, slide){ if (!AFX.soundOn() || !AFX.fxVol()) return; try { ac(); vols(); OUT = FXG; tone(f, t0, d, type, vol, slide); } catch(e){} OUT = null; };
AFX.noise = function(t0, d, vol, freq){ if (!AFX.soundOn() || !AFX.fxVol()) return; try { ac(); vols(); OUT = FXG; noise(t0, d, vol, freq); } catch(e){} OUT = null; };
AFX.unlock = function(){ try { ac(); } catch(e){} };   /* call from a tap: browsers start audio only after the player touches the page */
AFX.sfx = function(kind, arg){ if (!AFX.soundOn() || !AFX.fxVol()) return; try { ac(); vols(); OUT = FXG; (SFX[kind] || SFX.tap)(arg); } catch(e){} OUT = null; };

/* ---------- music: one tune per game (shared/chipmusic.js) ----------
   "theme" (the academy's theme tune, shared/theme.js) can still be asked for, but the games use the quiz-tempo tunes. */
var bgm = null;
AFX.song = "drive";
AFX.songs = function(){ return root.ChipMusic ? root.ChipMusic.ids() : []; };
function themeOn(){ return !!(root.ICATheme && root.ICATheme.playing()); }   /* the theme resumes itself when the page comes back */
AFX.musicStart = function(id){
  if (id) AFX.song = id; id = AFX.song;
  if (bgm || !AFX.soundOn() || !AFX.musicOn() || !AFX.musicVol()) return;
  if (id === "theme" && root.ICATheme){ if (root.ICATheme.loop("chip")) bgm = "theme"; return; }
  var c = ac(); if (!c || !root.ChipMusic) return; vols();
  if (root.ChipMusic.start(c, MUSG, id) || root.ChipMusic.start(c, MUSG, "drive")) bgm = "chip";
};
AFX.musicStop = function(){ if (themeOn()) root.ICATheme.stop(); if (bgm === "chip" && root.ChipMusic) root.ChipMusic.stop(); bgm = null; };
AFX.musicPlaying = function(){ return !!bgm || themeOn(); };
/* fade the arcade music down while a voice clip plays (the theme does this itself) */
function duck(){ vols(); }
document.addEventListener("play", function(e){ if (e.target && e.target.tagName === "AUDIO" && !e.target.hasAttribute("data-bgm")){ talking++; duck(true); } }, true);
["pause", "ended"].forEach(function(k){ document.addEventListener(k, function(e){ if (e.target && e.target.tagName === "AUDIO" && !e.target.hasAttribute("data-bgm")){ talking = Math.max(0, talking - 1); if (!talking) duck(false); } }, true); });
document.addEventListener("visibilitychange", function(){ if (document.hidden) AFX.musicStop(); });

/* ---------- effects ---------- */
function restart(el, cls, ms){ if (!el || RM) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(function(){ el.classList.remove(cls); }, ms); }
AFX.shake = function(screen){ restart(screen, "fx-shake", 460); restart(screen, "fx-red", 360); };
AFX.jelly = function(el){ restart(el, "fx-jelly", 520); };
AFX.flash = function(screen){ restart(screen, "fx-white", 320); };
function at(screen, el){ var r = el.getBoundingClientRect(), g = screen.getBoundingClientRect(); return {x: r.left - g.left + r.width/2, y: r.top - g.top + r.height/2}; }
AFX.burst = function(screen, el, n){
  if (RM || !screen || !el) return; var p0 = at(screen, el), cols = ["#f2cf6b","#7cc4c2","#a3c79a","#f09a70","#ffffff"];
  for (var i = 0; i < (n || 18); i++){
    var p = document.createElement("span"); p.className = "fx-pix"; p.style.left = p0.x + "px"; p.style.top = p0.y + "px"; p.style.background = cols[i % 5];
    var a = Math.random()*Math.PI*2, v = 45 + Math.random()*75;
    p.style.setProperty("--dx", Math.cos(a)*v + "px"); p.style.setProperty("--dy", Math.sin(a)*v - 30 + "px");
    screen.appendChild(p); setTimeout(function(p){ return function(){ if (p.parentNode) p.parentNode.removeChild(p); }; }(p), 850);
  }
};
AFX.pop = function(screen, el, text){
  if (!screen || !el) return; var r = el.getBoundingClientRect(), g = screen.getBoundingClientRect(), s = document.createElement("span");
  s.className = "fx-pop"; s.textContent = text; s.style.left = (r.left - g.left + r.width/2) + "px"; s.style.top = Math.max(0, r.top - g.top - 24) + "px";
  screen.appendChild(s); setTimeout(function(){ if (s.parentNode) s.parentNode.removeChild(s); }, 1000);
};
AFX.slam = function(screen, text){
  if (RM || !screen) return; var e = document.createElement("div"); e.className = "fx-slam"; e.textContent = text;
  screen.appendChild(e); setTimeout(function(){ if (e.parentNode) e.parentNode.removeChild(e); }, 950);
};
/* 3 · 2 · 1 · GO! over the screen, then cb() */
AFX.countdown = function(screen, cb){
  var ov = document.createElement("div"); ov.className = "fx-cd"; ov.setAttribute("aria-hidden", "true"); screen.appendChild(ov);
  var seq = ["3","2","1","GO!"], i = 0, gap = RM ? 300 : 520;
  (function step(){
    if (!ov.parentNode) return;
    if (i >= seq.length){ ov.parentNode.removeChild(ov); cb(); return; }
    ov.innerHTML = '<b>' + seq[i] + '</b>'; AFX.sfx(i < 3 ? "count" : "go"); i++; setTimeout(step, i === 4 ? 380 : gap);
  })();
  return function cancel(){ if (ov.parentNode) ov.parentNode.removeChild(ov); };
};
/* a score that rolls up to its new value */
AFX.roll = function(el, to, fmt){
  if (!el) return; var from = +(el.getAttribute("data-v") || 0); el.setAttribute("data-v", to);
  if (RM || to <= from){ el.textContent = fmt(to); return; }
  el.classList.add("fx-roll"); var v = from;
  var iv = setInterval(function(){ v = Math.min(to, v + Math.ceil((to - v)/4)); el.textContent = fmt(v); if (v >= to){ clearInterval(iv); el.classList.remove("fx-roll"); } }, 30);
};

/* ---------- high-score boards (Mugi made every game, so her score tops each board).
   OWNER RULE (12 Dec 2026): Mugi's score is the HIGHEST SCORE A PLAYER CAN ACTUALLY REACH, PLUS 1, so it is always just
   out of reach (on the timed-low board "pairs", the fastest time a perfect player can reach: 1 s, never lower). Boards with no upper bound (Endless,
   Coop Corners Just for fun) keep 99,999. How each maximum was worked out: the comment by each value, and the table the
   owner has (mugi-scores.md). If a game's scoring or round length changes, work its maximum out again. ---------- */
AFX.MUGI = {
  practice: 11,        /* 10 questions × 1 */
  blitz: 6101,         /* Time Attack: 60 s at a strong human pace, 2.5 s a question = 24 right; 100 + 20 a streak step (max +200): 6,100 */
  survival: 2850101,   /* Endless ends when the pool runs out: every unit picked, 9,504 questions × up to 300 = 2,850,100 */
  today: 2601,         /* Today's Challenge: 10 × (100 + 25 a streak step, max +200, + 50 quick) = 2,600 */
  sprint: 971,         /* Word Sprint Time Attack: 60 s at a strong human pace, 1.5 s a word = 40 right; 15 + 2 a streak step (max +10): 970 */
  match: 99999,        /* Kanji Match Endless: no end */
  pairs: 1             /* Pair Up Time Attack (lower is better): the game has no wait between taps and counts whole seconds
                          (at least 1 s), so 1 s is the fastest time a perfect player can reach; Mugi has it (a time can't go lower) */
};
/* retro games (arcade/retro.js): one board per mode */
/* board keys keep their first names: "relaxed" is shown as Normal, "timed" as Time Attack (Dec 2026) */
/* Color Match / Dye Shed: 5 rounds, 24 targets (5, 5, 4, 5, 5): 3,550 for catches (combo resets each round) + 5 × 400 perfect = 5,550.
   Time Attack adds 5 a second left: a round takes at least 3.46-3.81 s on the clock (the seed up to the lowest row, then
   the yarn down to the basket), 18.2 s in all, so at most 182 s are left: + 910 */
AFX.MUGI["color.relaxed"] = 5551; AFX.MUGI["color.timed"] = 6461; AFX.MUGI["color.endless"] = 99999;
/* Bug Hunt (arcade/bug.html): 12 waves, each shot at once (simulated per puzzle, best puzzle set per stage) */
AFX.MUGI["bug.normal"] = 11227; AFX.MUGI["bug.timeattack"] = 12682; AFX.MUGI["bug.endless"] = 99999;
/* Which Came First? (arcade/timeline.html): 24 blocks at 200 + streak, 6 rows at 200 + 300 × combo = 15,375; Time Attack + 10 × 258 s */
AFX.MUGI["timeline.normal"] = 15376; AFX.MUGI["timeline.timeattack"] = 17956; AFX.MUGI["timeline.endless"] = 99999;
/* Coop Corners (arcade/coop.html): Normal has no clock, so every question can clear a full field (seeds, 4 yarn balls,
   every cat caught after each, + 500): 68,170 + 9,000 for the answers. Time Attack: an upper bound for 150 s of running */
AFX.MUGI["coop.normal"] = 77171; AFX.MUGI["coop.timeattack"] = 69671; AFX.MUGI["coop.endless"] = 99999;
/* Coop Corners, Just for fun (one mode, its own board): it never ends */
AFX.MUGI["coopplay.normal"] = 99999;
/* Color Match, Just for fun (same color only): its own boards, one per mode (same counts as above) */
AFX.MUGI["colorplay.relaxed"] = 5551; AFX.MUGI["colorplay.timed"] = 6461; AFX.MUGI["colorplay.endless"] = 99999;
/* Syllable Stomp (arcade/stress.html): 18 words. Normal: 18 × 100 + 25 a streak step (max +150) = 3,975. Time Attack: all perfect
   (300 each) = 7,575, + 10 a second left: each word uses at least (4 + stressed syllable) beats × 0.6 s - 0.09 s, and the
   fastest possible words (stress sum 7) leave at most 45 s: + 450 */
AFX.MUGI["stress.normal"] = 3976; AFX.MUGI["stress.timeattack"] = 8026; AFX.MUGI["stress.endless"] = 99999;
/* Particle Pop (Dec 2026 rebuild, arcade/pop.js): Normal 15 sentences × (100 + 20 a streak step, max +200) = 3,400;
   Time Attack: 60 s of aiming at a strong human pace, 2 s to read a sentence and pop = 30 sentences × up to 350
   (100 + 200 streak + 50 quick) = 10,500; Endless has no end. Board keys keep the hub's names (pop.relaxed, pop). */
AFX.MUGI["pop.relaxed"] = 3401; AFX.MUGI["pop"] = 10501; AFX.MUGI["pop.endless"] = 99999;
/* Kana Keys (Dec 2026 rebuild, arcade/kanakeys.js): Normal 20 words × (100 + up to 100 quick) + 20 a streak step (max +200):
   4,000 + 2,900 = 6,900. Time Attack: 90 s of typing at a strong human pace, 3 s a word = 30 words, each 100 + 50 quick
   (half the hint time left), + the streak (2,900 for the first 20 + 200 × 10): 4,500 + 4,900 = 9,400. Endless has no end.
   Board keys keep the hub's names (type, type.timed). */
AFX.MUGI["type"] = 6901; AFX.MUGI["type.timed"] = 9401; AFX.MUGI["type.endless"] = 99999;
/* Pair Up (Dec 2026 rebuild, arcade/pairup.js): Normal 3 boards × 6 pairs = 18 pairs × (100 + 20 a streak step, max +200):
   2,200 for the first 11 + 300 × 7 = 4,300. Time Attack: 90 s of play at a strong human pace, 1.5 s a pair (two taps and
   the egg's flight) = 60 pairs: 2,200 + 300 × 49 = 16,900. Endless has no end. The old Time Attack board "pairs" kept
   times; it stays as it was, and the new one is pairs.timed (points). */
AFX.MUGI["pairs.relaxed"] = 4301; AFX.MUGI["pairs.timed"] = 16901; AFX.MUGI["pairs.endless"] = 99999;
AFX.LOWER = {pairs:true};
AFX.num = function(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
/* Practice shows "7/10"; Mugi's 11 (one more than a round holds) shows as a plain number */
AFX.fmt = function(key, n){ return key === "pairs" ? n + " s" : key === "practice" ? (n > 10 ? AFX.num(n) : n + "/10") : AFX.num(n); };
/* the same score as HTML for a page: "7/10" on screen, "7 of 10" for screen readers; "12 s" is read as "12 seconds"
   (uses AFX.fmt as the page has it, so a page's own formats, like "n/15", get the same treatment) */
AFX.fmtHTML = function(key, n){
  var t = String(AFX.fmt(key, n)), m = /^(\d+)\/(\d+)$/.exec(t), s = /^(\d+) s$/.exec(t);
  var sr = m ? m[1] + " of " + m[2] : s ? s[1] + (s[1] === "1" ? " second" : " seconds") : null;
  return sr ? '<span aria-hidden="true">' + t + '</span><span class="sr-only">' + sr + '</span>' : t;
};
AFX.board = function(st, key){ var a = st.arcade; a.boards = a.boards || {}; return a.boards[key] = a.boards[key] || []; };
AFX.name = function(st){ return (st.arcade.name || "PLAYER 1").slice(0, 12); };
/* adds a score; returns the entry if it made the top 5, else null */
AFX.add = function(st, key, score){
  var b = AFX.board(st, key), low = AFX.LOWER[key], e = {n: AFX.name(st), s: score, t: Date.now()};
  var pb = !b.length || (low ? score < b[0].s : score > b[0].s);   /* Arcade prizes: a new personal best earns a little more */
  var mr = AFX.mugiRec(st, key), beat = AFX.mugiBeaten(st, key, score), paid = false;   /* Mugi's rung before this run counts */
  if (beat){ mr.b = AFX.day(); if (mr.p !== mr.r){ mr.p = mr.r; paid = true; } }       /* bonus tickets once per rung */
  b.push(e); b.sort(function(x, y){ return low ? x.s - y.s || x.t - y.t : y.s - x.s || x.t - y.t; });
  st.arcade.boards[key] = b.slice(0, 5);
  try { if (root.ICAPrizes) root.ICAPrizes.earn(key, score, {best: pb, mugi: paid}); } catch(err){}   /* tickets for the run (shared/prizes.js) */
  return st.arcade.boards[key].indexOf(e) > -1 ? e : null;
};
/* Arcade prizes: every page with the Arcade's effects also gets shared/prizes.js (tickets), from next to this file */
(function(){ try {
  var me = document.currentScript && document.currentScript.src; if (!me) return;
  var src = me.replace(/arcadefx\.js(\?.*)?$/, "prizes.js?v=7");
  var go = function(){ if (root.ICAPrizes || document.querySelector('script[src*="prizes.js"]')) return; var s = document.createElement("script"); s.src = src; document.head.appendChild(s); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
} catch(err){} })();
AFX.top = function(st, key){ var b = AFX.board(st, key); return b.length ? b[0].s : null; };

/* ---------- Mugi as a rival (owner design, 16 Dec 2026). Each board has a LADDER of Mugi scores (rungs). She starts on a
   low rung. When a player beats her rung, the player ranks #1 and Mugi #2 (a tie goes to Mugi) for the rest of that day.
   On the NEXT local calendar day she climbs to the lowest rung clearly above the player's best ("I practiced last night").
   Bounded boards: rungs from about 70% of the most a round can score up to AFX.MUGI (best possible + 1), which she never
   passes. Endless boards: from a solid run up to 9,999,999. A new player whose best is already above the first rung starts
   her on the rung above it. Saved in st.arcade.mugi[key] = {r: rung, d: day she last climbed, b: day she was beaten,
   t: the climb line was shown, p: the rung that paid Prize Counter tickets}. ---------- */
AFX.LADDER = {
  "coopplay.normal":   [39999, 99999, 149999, 249999, 499999, 999999, 2499999, 4999999, 9999999],
  "coop.endless":      [29999, 69999, 99999, 149999, 249999, 499999, 999999, 2499999, 4999999, 9999999],
  "color.endless":     [7999, 14999, 24999, 49999, 99999, 249999, 499999, 999999],
  "colorplay.endless": [7999, 14999, 24999, 49999, 99999, 249999, 499999, 999999],
  "bug.endless":       [9999, 19999, 49999, 99999, 249999, 499999, 999999],
  "timeline.endless":  [12499, 24999, 49999, 99999, 249999, 499999, 999999],
  "stress.endless":    [4999, 9999, 24999, 49999, 99999, 249999, 499999, 999999],
  "sprint.endless":    [799, 1499, 2999, 4999, 9999, 24999, 49999, 99999],
  match:               [749, 1499, 2999, 4999, 9999, 24999, 49999, 99999],
  rain:                [1999, 3999, 7499, 14999, 29999, 49999, 99999, 249999],
  survival:            [9999, 24999, 49999, 99999, 249999, 499999, 999999, 2850101],   /* Endless: the pool's end is the top */
  pairs:               [45, 30, 20, 15, 10, 6, 3, 1]                                    /* seconds, lower is better */
};
AFX.ladder = function(key){
  if (AFX.LADDER[key]) return AFX.LADDER[key];
  var top = AFX.MUGI[key] || 99999;
  if (top === 99999) return [9999, 24999, 49999, 99999, 249999, 499999, 999999];   /* an endless board without its own ladder */
  var max = top - 1, out = [];
  [.7, .8, .88, .94, .98].forEach(function(f){ var v = f * max, s;
    if (max < 100) v = Math.round(v); else { s = Math.pow(10, Math.floor(Math.log(v) / Math.LN10) - 1); v = Math.floor(v / s) * s - 1; }
    if (v > 0 && v < top && (!out.length || v > out[out.length - 1])) out.push(v); });
  out.push(top); return out;
};
/* the local calendar day (AFX.now can be set by tests) */
AFX.day = function(){ var d = new Date(AFX.now ? AFX.now() : Date.now()); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };
function better(key, a, b){ return AFX.LOWER[key] ? a < b : a > b; }
/* the lowest rung strictly better than the player's best (the last rung when none is) */
function rungAbove(key, best){ var L = AFX.ladder(key), i = 0; if (best == null) return 0; while (i < L.length - 1 && !better(key, L[i], best)) i++; return i; }
AFX.mugiRec = function(st, key){
  var a = st.arcade; a.mugi = a.mugi && typeof a.mugi === "object" ? a.mugi : {};
  var r = a.mugi[key], n = AFX.ladder(key).length;
  if (!r || typeof r.r !== "number") r = a.mugi[key] = {r: rungAbove(key, AFX.top(st, key)), d: null, b: null, t: 1, p: -1};
  if (r.r < 0 || r.r >= n) r.r = Math.max(0, Math.min(n - 1, r.r | 0));
  return r;
};
/* Mugi's score on a board today (she climbs here, the first time it is asked on a later day than the one she was beaten) */
AFX.mugiScore = function(st, key){
  var r = AFX.mugiRec(st, key), L = AFX.ladder(key), today = AFX.day();
  if (r.b != null && today > r.b){ r.r = Math.max(r.r, rungAbove(key, AFX.top(st, key))); r.d = today; r.b = null; r.t = 0; }
  return L[r.r];
};
AFX.mugiBeaten = function(st, key, score){ return score != null && score > 0 && better(key, score, AFX.mugiScore(st, key)); };
var BEAT_LINES = ["Well played. Enjoy it… for today.", "You beat me? Fine. Enjoy the top spot… for today.", "Good run. I’ll be back tomorrow.", "Okay, you’re number one. For now. I’m going to practice tonight."];   /* owner’s vibe check, 22 Dec: no “Hmph”, never “lucky” */
/* Mugi's results line: her reaction when the run beats her, her news the first time after she climbs, else the game's line */
AFX.mugiSay = function(st, key, score, line){
  var r = AFX.mugiRec(st, key), m = AFX.mugiScore(st, key);
  if (AFX.mugiBeaten(st, key, score)) return BEAT_LINES[Math.abs(Math.round(score)) % BEAT_LINES.length];
  if (score === m) return "A tie? Ties go to me! " + line;
  if (r.d === AFX.day() && !r.t){ r.t = 1; try { if (root.ICA && root.ICA.save) root.ICA.save(); } catch(e){}
    return "I practiced last night, and I set a new best. " + line; }   /* no number, so it can be voiced; the board shows it */
  return line;
};
function escH(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;"}[c]; }); }
/* the top 5 rows with Mugi ranked among the players (a tie goes to Mugi). o: {name: "MUGI", youId, empty: true for
   "– – –" rows up to 5} */
AFX.boardRows = function(st, key, entry, base, o){
  o = o || {}; var m = AFX.mugiScore(st, key), M = {mugi: true, s: m}, rows = [], put = false;
  AFX.board(st, key).slice(0, 5).forEach(function(e){ if (!put && !better(key, e.s, m)){ rows.push(M); put = true; } rows.push(e); });
  if (!put) rows.push(M);
  if (rows.indexOf(M) > 4) rows[4] = M;
  rows = rows.slice(0, 5);
  var beat = rows[0] !== M, h = rows.map(function(e, i){
    if (e === M) return '<div class="brow mugi"><span>' + (i + 1) + '</span><img src="' + base + 'shared/mascot/pixel/mugi-px-' + (beat ? "think" : "hello") + '.webp" alt=""><span class="n">' + (o.name || "MUGI") + '</span><span class="s">' + AFX.fmtHTML(key, m) + '</span></div>';
    return '<div class="brow' + (e === entry ? ' you' : '') + '"><span>' + (i + 1) + '</span><span></span><span class="n"' + (e === entry && o.youId ? ' id="' + o.youId + '"' : '') + '>' + escH(e.n) + '</span><span class="s">' + AFX.fmtHTML(key, e.s) + '</span></div>';
  }).join("");
  for (var i = rows.length; o.empty && i < 5; i++) h += '<div class="brow"><span>' + (i + 1) + '</span><span></span><span class="n"><span aria-hidden="true">– – –</span><span class="sr-only">empty</span></span><span class="s"></span></div>';
  return h;
};
/* letter grade from accuracy (lesson games) */
AFX.grade = function(right, seen, min){ if (!seen) return "D"; var a = right/seen; return a === 1 && seen >= (min || 1) ? "S" : a >= .9 ? "A" : a >= .75 ? "B" : a >= .5 ? "C" : "D"; };
AFX.gradeStars = function(stars, misses){ return stars >= 3 ? (misses ? "A" : "S") : stars === 2 ? "B" : stars === 1 ? "C" : "D"; };

root.ArcadeFX = AFX;
})(this);

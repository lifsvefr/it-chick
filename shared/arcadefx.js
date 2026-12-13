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
  blitz: 34901,        /* Time Attack: 60 s, 0.5 s between answers = 120 right; 100 + 20 a streak step (max +200): 34,900 */
  survival: 2850101,   /* Endless ends when the pool runs out: every unit picked, 9,504 questions × up to 300 = 2,850,100 */
  today: 2601,         /* Today's Challenge: 10 × (100 + 25 a streak step, max +200, + 50 quick) = 2,600 */
  sprint: 3546,        /* Word Sprint Time Attack: 60 s, 0.42 s between answers = 143 right; 15 + 2 a streak step (max +10): 3,545 */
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
/* Beat Hop (arcade/stress.html): 18 words. Normal: 18 × 100 + 25 a streak step (max +150) = 3,975. Time Attack: all perfect
   (300 each) = 7,575, + 10 a second left: each word uses at least (4 + stressed syllable) beats × 0.6 s - 0.09 s, and the
   fastest possible words (stress sum 7) leave at most 45 s: + 450 */
AFX.MUGI["stress.normal"] = 3976; AFX.MUGI["stress.timeattack"] = 8026; AFX.MUGI["stress.endless"] = 99999;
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
  b.push(e); b.sort(function(x, y){ return low ? x.s - y.s || x.t - y.t : y.s - x.s || x.t - y.t; });
  st.arcade.boards[key] = b.slice(0, 5);
  try { if (root.ICAPrizes) root.ICAPrizes.earn(key, score, {best: pb}); } catch(err){}   /* tickets for the run (shared/prizes.js) */
  return st.arcade.boards[key].indexOf(e) > -1 ? e : null;
};
/* Arcade prizes: every page with the Arcade's effects also gets shared/prizes.js (tickets), from next to this file */
(function(){ try {
  var me = document.currentScript && document.currentScript.src; if (!me) return;
  var src = me.replace(/arcadefx\.js(\?.*)?$/, "prizes.js?v=2");
  var go = function(){ if (root.ICAPrizes || document.querySelector('script[src*="prizes.js"]')) return; var s = document.createElement("script"); s.src = src; document.head.appendChild(s); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
} catch(err){} })();
AFX.top = function(st, key){ var b = AFX.board(st, key); return b.length ? b[0].s : null; };
/* letter grade from accuracy (lesson games) */
AFX.grade = function(right, seen, min){ if (!seen) return "D"; var a = right/seen; return a === 1 && seen >= (min || 1) ? "S" : a >= .9 ? "A" : a >= .75 ? "B" : a >= .5 ? "C" : "D"; };
AFX.gradeStars = function(stars, misses){ return stars >= 3 ? (misses ? "A" : "S") : stars === 2 ? "B" : stars === 1 ? "C" : "D"; };

root.ArcadeFX = AFX;
})(this);

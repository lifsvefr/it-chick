/* IT CHICK Academy · Dye Shed (Arcade, retro games; was "Color Match", ids and boards keep the color.* names).
   Breakout with a color rule for each round, drawn as a farm dye shed (Dec 2026): skeins of yarn are the bricks,
   yarn balls the capsules, a grain seed the ball, and the chick's basket the paddle.
   The rules come from Visual Design Unit 4, Color (data/d1u4.js), with its definitions:
     warm and cool (Lesson 4), tints, shades and tones (Lesson 2), complementary, analogous and triadic on the LIGHT wheel,
     the wheel that screens and the Color Studio use (Lesson 3), and WCAG 2.x contrast, AA = 4.5 : 1 for normal text (Lesson 7).
   The contrast math is copied from shared/designlab.js (WCAG 2.x relative luminance and contrast ratio).
   A standard game is 5 short rounds with rising variety (about 2–3 minutes). Modes, as in the Arcade (arcade.modes.color):
     Normal (default; stored id "relaxed"): no clock, 3 balls a round, a wrong brick only shows why ("not that one") and turns to stone.
     Time Attack (stored id "timed"): beat the clock, 200 seconds for the 5 rounds; a wrong brick or a lost ball costs 3 seconds.
     Endless: rounds keep coming, harder each time, until the hearts run out: 5 hearts, a wrong brick costs half a heart,
       a lost ball a whole one, and a cleared round gives one back (5 at most). Best scores: arcade.boards["color.<mode>"].
   "Shapes on bricks" (arcade.color.shapes) prints a letter for each color family on every brick: a cue that doesn't
   depend on seeing color, so the hue rules can be played with any kind of color vision.
   JUST FOR FUN (Dec 2026; color.html#play, arcade.color.kind "play"): no rule to learn. Each round shows one color; catch
   the capsules of that SAME color and let the others fall (the other colors are always far from it on the wheel). The
   same modes; its own boards arcade.boards["colorplay.<mode>"]. The title offers "Color rules" (the game above) and
   "Just for fun"; color.html#rules opens on Color rules.
   Tuning: see TUNE below (ball speed, paddle width, clock, brick counts, aim help). */
(function(root){
"use strict";

/* =====================================================================
   CORE: color math and rounds (no DOM; tools/check_arcade.py runs it in node)
   ===================================================================== */
var CORE = (function(){
  function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
  function hex2rgb(h){ h = String(h).replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgb2hex(c){ return "#" + c.map(function(x){ x = clamp(Math.round(x), 0, 255); return (x < 16 ? "0" : "") + x.toString(16); }).join(""); }
  function hsl2rgb(h, s, l){ s /= 100; l /= 100; var a = s * Math.min(l, 1 - l); function f(n){ var k = (n + h / 30) % 12; return (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255; } return [f(0), f(8), f(4)]; }
  /* WCAG 2.x relative luminance and contrast ratio, as in shared/designlab.js (https://www.w3.org/TR/WCAG22/#dfn-relative-luminance) */
  function lin(v){ v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function lum(c){ return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]); }
  function contrast(a, b){ if (typeof a === "string") a = hex2rgb(a); if (typeof b === "string") b = hex2rgb(b); var A = lum(a), B = lum(b); return (Math.max(A, B) + 0.05) / (Math.min(A, B) + 0.05); }
  /* shown like the Design Lab: rounded half up to 2 decimals (the test always uses the exact value) */
  function r2(r){ return (Math.round(r * 100 + 1e-9) / 100).toFixed(2); }
  function mix(hex, to, t){ var a = hex2rgb(hex), b = hex2rgb(to); return rgb2hex([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); }
  function wrap(h){ return ((h % 360) + 360) % 360; }
  function hsl(h, s, l){ return rgb2hex(hsl2rgb(wrap(h), s, l)); }
  function hd(a, b){ var d = Math.abs(wrap(a) - wrap(b)); return Math.min(d, 360 - d); }

  /* the light wheel in 30° steps, with a plain name and a one-letter mark for "Shapes on bricks".
     150° (spring green) is left out: it has no everyday name. */
  var HUES = {0:["red", "R"], 30:["orange", "O"], 60:["yellow", "Y"], 90:["lime", "L"], 120:["green", "G"], 180:["cyan", "C"],
    210:["sky blue", "S"], 240:["blue", "B"], 270:["violet", "V"], 300:["magenta", "M"], 330:["pink", "P"]};
  var ALL = [0, 30, 60, 90, 120, 180, 210, 240, 270, 300, 330];
  function nm(h){ return HUES[wrap(h)][0]; }
  function mk(h){ return HUES[wrap(h)][1]; }
  function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
  function pick(rng, a){ return a[Math.floor(rng() * a.length)]; }
  function shuffle(rng, a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function between(rng, a, b){ return a + rng() * (b - a); }
  /* a brick of a pure-ish hue: strong saturation, middle lightness, a little variety so a row doesn't look flat */
  /* yellow and lime stay light: a darker yellow reads as olive (that's a shade, not the pure hue) */
  function hueHex(rng, h){ var w = wrap(h), lo = w === 60 || w === 90 ? 52 : 46; return hsl(h, between(rng, 80, 94), between(rng, lo, lo + 6)); }
  function brick(hex, h, target, why){ return {hex: hex, mark: h == null ? "" : mk(h), hue: h, target: !!target, why: why || ""}; }
  function fill(rng, n, pool){ var out = []; for (var i = 0; i < n; i++) out.push(pool[i % pool.length]); return shuffle(rng, out); }

  /* every rule: {kind, group, title, text, intro, sw:{hex, mark, name} | null, icon, bg, targets:[...], decoys:[...]} */
  var GEN = {
    warm: function(rng, d, nT, nD){
      var T = fill(rng, nT, [0, 30, 60]), D = fill(rng, nD, [180, 210, 240, 270]);
      return {kind:"warm", group:"warm", title:"Warm colors", text:"Catch the warm colors.", intro:"Warm colors are reds, oranges and yellows.", icon:"sun",
        targets: T.map(function(h){ return brick(hueHex(rng, h), h, true); }),
        decoys: D.map(function(h){ return brick(hueHex(rng, h), h, false, cap(nm(h)) + " is cool. Warm means reds, oranges and yellows."); })};
    },
    cool: function(rng, d, nT, nD){
      var T = fill(rng, nT, [180, 210, 240, 270]), D = fill(rng, nD, [0, 30, 60]);
      return {kind:"cool", group:"warm", title:"Cool colors", text:"Catch the cool colors.", intro:"Cool colors are blues, blue-greens and violets.", icon:"snow",
        targets: T.map(function(h){ return brick(hueHex(rng, h), h, true); }),
        decoys: D.map(function(h){ return brick(hueHex(rng, h), h, false, cap(nm(h)) + " is warm. Cool means blues, blue-greens and violets."); })};
    },
    comp: function(rng, d, nT, nD){
      var b = pick(rng, [0, 30, 60, 90, 120, 180, 210, 240, 270, 300]), c = wrap(b + 180), near = d >= .5 ? 30 : 60;
      var pool = ALL.filter(function(h){ return h !== c && h !== b && hd(h, c) >= near; });
      var D = [b].concat(fill(rng, nD - 1, shuffle(rng, pool)));
      return {kind:"comp", group:"comp", title:"Complementary", text:"Catch the complementary color of " + nm(b) + ".", intro:"Complementary colors are opposite on the color wheel for screens (light).",
        sw:{hex: hsl(b, 88, 52), mark: mk(b), name: nm(b)},
        targets: fill(rng, nT, [c]).map(function(h){ return brick(hsl(h, between(rng, 78, 94), between(rng, 44, 58)), h, true); }),
        decoys: D.map(function(h){ return brick(hueHex(rng, h), h, false, h === b ? "That’s " + nm(b) + " itself. Its opposite is " + nm(c) + "." : cap(nm(h)) + " isn’t the opposite. On the color wheel for screens, " + nm(b) + "’s opposite is " + nm(c) + "."); })};
    },
    anal: function(rng, d, nT, nD){
      var b = pick(rng, [0, 30, 60, 90, 210, 240, 270, 300, 330]), far = d >= .5 ? 90 : 120, T3 = [wrap(b - 30), b, wrap(b + 30)];
      var pool = ALL.filter(function(h){ return hd(h, b) >= far; });
      return {kind:"anal", group:"anal", title:"Analogous", text:"Catch the analogous colors around " + nm(b) + ".", intro:"Analogous colors are neighbors on the wheel: " + nm(T3[0]) + ", " + nm(b) + " and " + nm(T3[2]) + ".",
        sw:{hex: hsl(b, 88, 52), mark: mk(b), name: nm(b)},
        targets: fill(rng, nT, T3).map(function(h){ return brick(hueHex(rng, h), h, true); }),
        decoys: fill(rng, nD, shuffle(rng, pool)).map(function(h){ return brick(hueHex(rng, h), h, false, cap(nm(h)) + " is too far from " + nm(b) + ". Analogous colors are neighbors."); })};
    },
    triad: function(rng, d, nT, nD){
      var b = pick(rng, [0, 60, 120, 180, 240, 300, 90, 210]), t1 = wrap(b + 120), t2 = wrap(b + 240), near = d >= .5 ? 30 : 60;
      var pool = ALL.filter(function(h){ return h !== b && hd(h, t1) >= near && hd(h, t2) >= near; });
      var D = [b].concat(fill(rng, nD - 1, shuffle(rng, pool)));
      return {kind:"triad", group:"triad", title:"Triadic", text:"Catch the two triadic partners of " + nm(b) + ".", intro:"Triadic colors are evenly spaced: a third of the wheel (120°) apart.",
        sw:{hex: hsl(b, 88, 52), mark: mk(b), name: nm(b)},
        targets: fill(rng, nT, [t1, t2]).map(function(h){ return brick(hueHex(rng, h), h, true); }),
        decoys: D.map(function(h){ return brick(hueHex(rng, h), h, false, h === b ? "That’s " + nm(b) + " itself. Its partners are " + nm(t1) + " and " + nm(t2) + "." : "Not triadic. " + cap(nm(b)) + "’s partners are " + nm(t1) + " and " + nm(t2) + "."); })};
    }
  };
  /* Just for fun: the SAME color only. Targets are exactly the color in the square; the others are at least 90° away on
     the wheel (60° from round 3 on), so no rule is needed to tell them apart */
  GEN.same = function(rng, d, nT, nD){
    var b = pick(rng, ALL), hex = hueHex(function(){ return .5; }, b), far = d >= .3 ? 60 : 90;
    var pool = ALL.filter(function(h){ return hd(h, b) >= far; });
    return {kind:"same", group:"same", title:"Same color", text:"Catch the " + nm(b) + " yarn.", intro:"Catch the yarn that matches the dye pot. Let the others fall.",
      sw:{hex: hex, mark: mk(b), name: nm(b)},
      targets: fill(rng, nT, [b]).map(function(h){ return brick(hex, h, true); }),
      decoys: fill(rng, nD, shuffle(rng, pool)).map(function(h){ return brick(hueHex(rng, h), h, false, "That one is " + nm(h) + ", not " + nm(b) + "."); })};
  };
  /* tints, shades and tones of one hue (Lesson 2): white makes a tint, black a shade, gray a tone */
  var TST = {
    tint: {t:"Tints", w:"lighter versions (tints)", def:"A tint is a hue mixed with white: lighter and softer.", make: function(rng, h){ return hsl(h, between(rng, 70, 92), between(rng, 74, 87)); }},
    shade:{t:"Shades", w:"darker versions (shades)", def:"A shade is a hue mixed with black: darker and heavier.", make: function(rng, h){ return hsl(h, between(rng, 70, 92), between(rng, 16, 28)); }},
    tone: {t:"Tones", w:"grayer versions (tones)", def:"A tone is a hue mixed with gray: duller and calmer.", make: function(rng, h){ return hsl(h, between(rng, 14, 28), between(rng, 42, 58)); }},
    pure: {make: function(rng, h){ return hsl(h, between(rng, 82, 94), between(rng, 47, 54)); }}
  };
  var WHY = {tint: function(n){ return "That’s a tint: " + n + " + white, so lighter."; }, shade: function(n){ return "That’s a shade: " + n + " + black, so darker."; },
    tone: function(n){ return "That’s a tone: " + n + " + gray, so duller."; }, pure: function(n){ return "That’s pure " + n + ", with nothing mixed in."; }};
  ["tint", "shade", "tone"].forEach(function(k){
    GEN[k] = function(rng, d, nT, nD){
      var h = pick(rng, [0, 30, 60, 120, 180, 210, 240, 270, 300]), others = ["tint", "shade", "tone", "pure"].filter(function(x){ return x !== k && !(k === "tint" && x === "tone" && d < .3); });
      var D = fill(rng, nD, others), other = pick(rng, ALL.filter(function(x){ return hd(x, h) >= 90; }));
      return {kind:k, group:"tint", title:TST[k].t, text:"Catch the " + TST[k].w + " of " + nm(h) + ".", intro:TST[k].def, sw:{hex: hsl(h, 88, 50), mark: mk(h), name: nm(h)},
        targets: fill(rng, nT, [h]).map(function(){ return brick(TST[k].make(rng, h), h, true); }),
        decoys: D.map(function(x, i){
          /* harder rounds: one decoy is the right kind of color, but of another hue */
          if (d >= .5 && i === 0) return brick(TST[k].make(rng, other), other, false, "That’s one of the " + TST[k].t.toLowerCase() + ", but of " + nm(other) + ", not " + nm(h) + ".");
          return brick(TST[x].make(rng, h), h, false, WHY[x](nm(h))); })};
    };
  });
  /* contrast (Lesson 7): text needs at least 4.5:1 against its background for AA. Bricks are kept clear of the line
     (easy rounds: 7:1 and up against 2.7:1 and down), and move closer to 4.5 as rounds get harder. Ratios are written
     "4.5:1" on screen; say() and ratioHTML() give the screen reader "4.5 to 1". */
  var BGS = [["cream", "#fffcf0"], ["white", "#ffffff"], ["pale blue", "#e6f0f7"], ["brown", "#5a3420"], ["navy", "#1b2440"], ["black", "#000000"]];
  GEN.contrast = function(rng, d, nT, nD){
    var bg = pick(rng, BGS), hiMin = 4.5 + Math.max(.15, 2.5 * (1 - d)), loMax = 4.5 - Math.max(.3, 1.8 * (1 - d)), T = [], D = [], tries = 0;
    while ((T.length < nT || D.length < nD) && tries++ < 5000){
      var hex = hsl(rng() * 360, between(rng, 25, 95), between(rng, 4, 96)), r = contrast(hex, bg[1]);
      if (r >= hiMin && T.length < nT) T.push({hex: hex, mark: "", hue: null, target: true, ratio: r, why: ""});
      else if (r <= loMax && r >= 1.6 && D.length < nD) D.push({hex: hex, mark: "", hue: null, target: false, ratio: r, why: "Only " + r2(r) + ":1 here. AA needs 4.5:1."});
    }
    return {kind:"contrast", group:"contrast", title:"Contrast (AA)", text:"Catch colors with enough contrast (at least 4.5:1) on " + bg[0] + ".", intro:"AA asks for at least 4.5:1 between normal text and its background.",
      sw:{hex: bg[1], mark: "", name: bg[0]}, bg: bg[1], hiMin: hiMin, loMax: loMax, targets: T, decoys: D};
  };

  /* the standard game: 5 rounds with rising variety; Endless draws from every kind */
  var STANDARD = [["warm", "cool"], ["tint", "shade"], ["comp"], ["anal"], ["contrast"]];
  /* topics (groups) for Endless: never the same topic twice in a row */
  var GROUPS = {warm: ["warm", "cool"], tint: ["tint", "shade", "tone"], comp: ["comp"], anal: ["anal"], triad: ["triad"], contrast: ["contrast"]};
  var GROUP_OF = {warm: "warm", cool: "warm", tint: "tint", shade: "tint", tone: "tint", comp: "comp", anal: "anal", triad: "triad", contrast: "contrast"};
  var KINDS = ["warm", "cool", "tint", "shade", "tone", "comp", "anal", "triad", "contrast"];
  var COUNTS = [[5, 5], [5, 5], [4, 6], [5, 5], [5, 5]];
  /* prevKind: the kind of the round before (Endless never repeats its topic). Endless starts with the five standard
     topics in order, easiest first, then picks a different topic each round. */
  function round(n, mode, rng, prevKind, play){
    var kind, d, nT, nD, last = prevKind ? GROUP_OF[prevKind] : null;
    if (play) kind = "same";
    else if (n < STANDARD.length){ kind = pick(rng, STANDARD[n]); }
    else { var gs = Object.keys(GROUPS).filter(function(k){ return k !== last; }); kind = pick(rng, GROUPS[pick(rng, gs)]); }
    if (mode !== "endless" && n < STANDARD.length){ d = n * .15; nT = COUNTS[n][0]; nD = COUNTS[n][1]; }
    else { d = Math.min(1, n * .08); nT = 5 + Math.min(4, Math.floor(n / 3)); nD = 4 + Math.min(8, Math.floor(n / 2)); }
    if ((nT + nD) % 2) nD++;   /* layouts are mirror images, so an even number of bricks */
    var r = GEN[kind](rng, d, nT, nD); r.n = n; r.d = d; return r;
  }
  /* a symmetric layout: pairs of slots mirrored left to right, on an 8-column grid */
  function layout(N, rng){
    var rows = N <= 12 ? 3 : N <= 18 ? 4 : 5, pairs = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < 4; c++) pairs.push([c, r]);
    shuffle(rng, pairs); var out = [];
    pairs.slice(0, N / 2).forEach(function(p){ out.push([p[0], p[1]], [7 - p[0], p[1]]); });
    out.sort(function(a, b){ return a[1] - b[1] || a[0] - b[0]; });
    return out;
  }
  /* "what you learned" notes, one per group, with the lesson that teaches it */
  var LEARN = {
    warm: {t:"Warm colors are reds, oranges and yellows; cool colors are blues, blue-greens and violets. Many people link warm with lively and cool with calm, but that’s an association, not a fixed effect.", l:"d1u4-l4", lt:"Lesson 4: Color and mood"},
    tint: {t:"A tint is a hue mixed with white (lighter), a shade is mixed with black (darker), and a tone is mixed with gray (duller).", l:"d1u4-l2", lt:"Lesson 2: Hue, value and saturation"},
    comp: {t:"Complementary colors are opposite on the wheel. On the color wheel for screens (light), the pairs are red and cyan, green and magenta, and blue and yellow.", l:"d1u4-l3", lt:"Lesson 3: The color wheel and harmonies"},
    anal: {t:"Analogous colors are neighbors on the wheel, like a sunset or a forest: calm and unified. Add a dark or light color for contrast.", l:"d1u4-l3", lt:"Lesson 3: The color wheel and harmonies"},
    triad:{t:"Triadic colors are evenly spaced, 120° apart. They’re lively but busy, so let one color lead.", l:"d1u4-l3", lt:"Lesson 3: The color wheel and harmonies"},
    contrast:{t:"WCAG AA asks for a contrast ratio of at least 4.5:1 between normal text and its background (3:1 for large text). Ratios run from 1:1 to 21:1 (black on white).", l:"d1u4-l7", lt:"Lesson 7: Contrast and WCAG"},
    cvd: {t:"The letters on the yarn are a cue that doesn’t depend on color. Labels, patterns and icons give people with color vision deficiency the same information.", l:"d1u4-l8", lt:"Lesson 8: Designing for color vision deficiency"}
  };
  return {hex2rgb: hex2rgb, rgb2hex: rgb2hex, hsl: hsl, mix: mix, contrast: contrast, r2: r2, hd: hd, HUES: HUES, GEN: GEN, KINDS: KINDS, STANDARD: STANDARD,
    round: round, layout: layout, LEARN: LEARN, GROUP_OF: GROUP_OF, nm: nm, mk: mk};
})();
if (typeof module !== "undefined" && module.exports) module.exports = CORE;
if (!root || !root.document) return;

/* =====================================================================
   GAME
   ===================================================================== */
var R = root.Retro, AFX = root.ArcadeFX, P = R.PAL, ICA = root.ICA;
/* everything to tune in one place (screen pixels and seconds) */
var TUNE = {
  speed:   {relaxed: [116, 3], timed: [126, 4], endless: [122, 4]},   /* ball speed: base + per round (px/s); Endless caps at maxSpeed */
  maxSpeed: 160,
  paddle:  {relaxed: 38, timed: 32, endless: 32},                   /* paddle width: Relaxed is visibly wider (Dec 2026: +2 for thumbs) */
  catchGrace: 2,                                                    /* a capsule counts as caught when its middle is this close past the paddle's ends */
  drop:    {relaxed: [40, 0], timed: [44, 1], endless: [42, 1.5]},  /* capsule fall speed: base + per round (px/s), at most dropMax */
  dropMax: 60,
  keySpeed: 140, keyMax: 230, keyAccel: 500,                        /* arrow keys: start speed, top speed, acceleration (px/s, px/s²) */
  clock: 200,                                                       /* Timed: seconds for the 5 rounds */
  balls: 3,                                                         /* Relaxed: balls a round */
  hearts: 5, maxHearts: 5,                                          /* Timed and Endless: a wrong capsule costs a heart (Endless: a lost ball too) */
  wrongPts: 100,                                                    /* points off for catching a wrong capsule (every mode) */
  penalty: 3,                                                       /* Timed: a lost ball costs this many seconds */
  notePause: 1.4,                                                   /* Relaxed: the ball and capsules wait this long while Mugi's note shows */
  serveWait: {relaxed: 4, timed: 3, endless: 3},                    /* the ball launches by itself after this many seconds (a countdown shows) */
  introWait: {relaxed: 6, timed: 1.5, endless: 1.5},                /* extra seconds on a round's rule card before that, to read it */
  bannerWait: 2                                                     /* Just for fun, rounds 2 on: a short "ROUND 2: BLUE YARN" banner instead of the card, then the usual serve */
};
/* Dye Shed (Dec 2026): the view is 16 px taller than the field (VH) so the chick can stand on the straw under its
   basket; the ball (a seed) is still lost at H, the same place as before */
var W = 160, H = 240, VH = 256, FY = 247, TOP = 42, PY = 222, BS = 6, BW = 17, BH = 8, BX0 = 5, BY0 = 66, CW = 15, CH = 11;
/* stored ids stay "relaxed" / "timed" (saved choices and boards); the player sees Normal / Time Attack (Dec 2026) */
var MODES = [["relaxed", "Normal", "No time limit. Wider basket and slower seed. You have 3 seeds each round; you lose one when a seed falls. A wrong catch doesn’t cost a seed."],
  ["timed", "Time Attack", "You have 200 seconds for 5 rounds. You have 5 eggs. A wrong catch costs an egg, and losing the seed costs 3 seconds. Any time left gives bonus points."],
  ["endless", "Endless", "Rounds keep coming, faster and harder. You have 5 eggs: a wrong catch or a lost seed costs one. Clear a round to win an egg back."]];
/* Color rules, Normal (3 seeds a round, owner Dec 2026: "seeds", so they never clash with the eggs that are lives): a wrong catch costs no seed either, but the game stops for a moment to say why it breaks the rule */
var RULES_NORMAL = "No time limit. Wider basket and slower seed. You have 3 seeds each round; you lose one when a seed falls. A wrong catch doesn’t cost a seed, and Mugi shows you why it breaks the rule.";
function modeName(m){ return MODES.filter(function(x){ return x[0] === m; })[0][1]; }
var BOARD = {relaxed: "color.relaxed", timed: "color.timed", endless: "color.endless"};
var PLAY_BOARD = {relaxed: "colorplay.relaxed", timed: "colorplay.timed", endless: "colorplay.endless"};   /* Just for fun: its own boards */
var KEY = [["R", "red", 0], ["O", "orange", 30], ["Y", "yellow", 60], ["L", "lime", 90], ["G", "green", 120], ["C", "cyan", 180], ["S", "sky blue", 210], ["B", "blue", 240], ["V", "violet", 270], ["M", "magenta", 300], ["P", "pink", 330]];
var RM = R.reduced();
/* a touch device (the same check as Coop Corners): the title says TAP TO START there, PRESS ENTER elsewhere */
function touchy(){ return R.coarse() || (navigator.maxTouchPoints > 0 && !!(root.matchMedia && root.matchMedia("(hover: none)").matches)); }

var app, cv, scr, screen, g, inp, loop, live, thumb, SP = {};
var G = null, title = {t: 0, bx: 40, by: 160, vx: 38, vy: -46, px: 60}, paused = false, state = "title";

function store(){ return ICA.load(); }
function cfg(){ var a = store().arcade; a.color = a.color || {}; return a.color; }
/* Color rules and Just for fun keep their own mode (arcade.modes.color / .colorplay); Just for fun starts on Endless
   (owner, Dec 17 2026: it has no ceiling, so Mugi's ladder means something; Normal and Time Attack stay a choice) */
function modeKey(){ return kindOf() === "play" ? "colorplay" : "color"; }
function modeOf(){ var m = (store().arcade.modes || {})[modeKey()]; return BOARD[m] ? m : kindOf() === "play" ? "endless" : "relaxed"; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes[modeKey()] = m; ICA.save(); }
function kindOf(){ return cfg().kind === "play" ? "play" : "rules"; }   /* Color rules or Just for fun */
function setKind(k){ cfg().kind = k === "play" ? "play" : "rules"; ICA.save(); }
function boardOf(m, play){ return (play ? PLAY_BOARD : BOARD)[m]; }
function shapesOn(){ return !!cfg().shapes; }
function crtOn(){ var c = cfg(); return c.crt == null ? !RM : !!c.crt; }
function esc(s){ return ICA.esc ? ICA.esc(s) : String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
/* the screen reader hears ratios as "4.5 to 1" (not "4.5 colon 1") and the minus sign as a word */
function sayText(t){ return String(t).replace(/(\d+(?:\.\d+)?) ?: ?(\d+)/g, "$1 to $2").replace(/−(\d)/g, "minus $1"); }
function say(t){ if (!live) return; t = sayText(t); live.textContent = ""; setTimeout(function(){ live.textContent = t; }, 30); }
/* page text with ratios: "4.5:1" on screen, "4.5 to 1" for the screen reader */
function ratioHTML(s){ return esc(s).replace(/(\d+(?:\.\d+)?):(\d+)/g, '<span aria-hidden="true">$1:$2</span><span class="sr-only">$1 to $2</span>'); }
/* canvas text: the pixel font has no minus sign (−), so it is drawn as its hyphen, which looks the same there */
function px1(s){ return String(s).replace(/−/g, "-"); }
function inkOn(hex){ return CORE.contrast(hex, "#000000") >= CORE.contrast(hex, "#ffffff") ? "#000000" : "#ffffff"; }

/* ---------- sprites: the Dye Shed (Dec 2026, the owner's farm look) ----------
   A barn wall of planks over a straw floor; skeins of yarn hang from rack beams (the bricks), yarn balls fall (the
   capsules), a grain seed bounces (the ball), and the IT Chick holds a woven basket over her head (the paddle). */
var SEED = ["..KK..", ".KYYK.", "KYWYYK", "KYYYyK", ".KyyK.", "..KK.."];
var SUN = ["....K..K..K...", "...KYK.K.KYK..", "....K.KYK.K...", "......KYK.....", "..KK.KOOOK.KK.", ".KYYKOYYYOKYYK", "..KK.OYYYO.KK.", "....KOYYYOK...", "......KOK.....", "....K.KYK.K...", "...KYK.K.KYK..", "....K.....K...", ".............."];
var SNOW = ["......B.......", "....B.B.B.....", ".....BBB......", ".B....B....B..", "..B...B...B...", "...B..B..B....", "BBBBBBBBBBBBB.", "...B..B..B....", "..B...B...B...", ".B....B....B..", ".....BBB......", "....B.B.B.....", "......B.......", ".............."];
/* a yarn ball (10 x 10): ChickPix.yarn (wound strands, a thread end); this plain one only without ChickPix. A the color, D its darker strand, K the outline */
var YARN = ["...KKKK...", "..KAAAAK..", ".KADAAAAK.", "KAADAADAAK", "KADAADAAAK", "KAAADADAAK", "KAADAAADAK", ".KADAAAAK.", "..KAADAK..", "...KKKK..."];
var EGG = ["..##..", ".####.", ".####.", "######", "######", "######", ".####."];
var PLANK = ["#8a5636", "#7d4c2f", "#93603d", "#835232"], NAIL = "#5a341f", BEAM = ["#a8744a", "#6b3f25"], STRAW = "#e7c76a";
function grid(rows, pal){ var c = document.createElement("canvas"); c.width = rows[0].length; c.height = rows.length; var q = c.getContext("2d");
  rows.forEach(function(r, j){ for (var i = 0; i < r.length; i++){ var col = pal[r[i]]; if (!col) continue; q.fillStyle = col; q.fillRect(i, j, 1, 1); } }); return c; }
/* the strand color: a little darker, so yellow stays yellow (not olive); flat in contrast rounds, where the color is judged as it is */
function strand(hex, flat){ return flat ? hex : CORE.mix(hex, "#000000", .16); }
var YC = {};
function yarnSprite(hex, flat){ var CP = root.ChickPix; if (CP && CP.yarn) return CP.yarn(hex, 10, flat, CP.C.K);   /* the wound yarn ball (shared/chickpix.js, Dec 2026) */
  var k = hex + (flat ? "f" : ""); if (!YC[k]){ YC[k] = grid(YARN, {K: P.ink, A: hex, D: strand(hex, flat)}); if (!flat){ var q = YC[k].getContext("2d"); q.fillStyle = "#fffcf0"; q.fillRect(3, 2, 1, 1); q.fillStyle = "rgba(255,252,240,.55)"; q.fillRect(4, 2, 1, 1); q.fillRect(3, 3, 1, 1); } } return YC[k]; }
/* a twisted hank of yarn (Dec 2026): 17 x 8 over the brick's hit box, plus 2 rows on top for the loop over the rack beam
   (drawn at the brick's y - 2). Two lobes with diagonal twist stripes that run opposite ways, a wrapped tie at the
   pinched waist (where the letter sits), the dark outline round it all */
var HANK = (function(){ var rows = [], i, j, r;
  for (j = 0; j < 10; j++){ r = ""; for (i = 0; i < 17; i++){ var y = j - 2, end = i === 0 || i === 16, waist = i >= 7 && i <= 9, top = end || waist ? 1 : 0, bot = end || waist ? 6 : 7, c = ".";
    if (y < 0 || (y === 0 && waist)) c = i === 8 ? "A" : i === 7 || i === 9 ? "K" : ".";          /* the loop over the beam */
    else if (end) c = y >= 1 && y <= 6 ? "K" : ".";
    else if (y === top || y === bot) c = "K";
    else if (y > top && y < bot) c = waist ? (y % 2 ? "A" : "D") : (i < 8 ? (i + y) % 3 : (i - y + 30) % 3) === 0 ? "D" : "A";
    r += c; } rows.push(r); } return rows; })();
function skeinSprite(hex, flat){ return grid(HANK, {K: P.ink, A: hex, D: flat ? hex : CORE.mix(hex, "#000000", .3)}); }
/* the barn wall and the straw, drawn once */
function wallTo(q, w, h, fy){
  for (var x = 0, i = 0; x < w; x += 15, i++){ q.fillStyle = PLANK[i % 4]; q.fillRect(x, 0, 15, fy); q.fillStyle = NAIL; q.fillRect(x, 0, 1, fy);
    for (var y = (i * 37) % 40 + 10; y < fy - 6; y += 53){ q.fillStyle = NAIL; q.fillRect(x + 4, y, 2, 2); q.fillStyle = "#6b3f25"; q.fillRect(x + 10, y + 19, 1, 3); } }
  strawTo(q, w, h, fy);
}
function strawTo(q, w, h, fy){ q.fillStyle = STRAW; q.fillRect(0, fy, w, h - fy); q.fillStyle = P.ink; q.fillRect(0, fy, w, 1);
  for (var i = 0; i < 40; i++){ q.fillStyle = i % 2 ? "#c9a446" : "#f3dc8e"; q.fillRect((i * 53) % w, fy + 2 + (i * 17) % Math.max(1, h - fy - 3), 4, 1); } }
function sprites(){
  var pal = {K: P.ink, Y: P.gold, y: P.gold2, O: P.orange, B: "#2f6fb8", W: P.cream};
  SP.ball = grid(SEED, {K: P.ink, Y: "#e9b949", y: "#c99a32", W: P.cream}); SP.sun = R.sprite(SUN, pal); SP.snow = R.sprite(SNOW, pal);
  var cp = R.sprites(); SP.mugi = cp.mugi; SP.chick = cp.chick; SP.step = cp.step; SP.happy = cp.wings || cp.happy; SP.bonk = cp.bonk || cp.chick;
  var c = document.createElement("canvas"); c.width = W; c.height = VH; wallTo(c.getContext("2d"), W, VH, FY); SP.floor = c;
  var st = document.createElement("canvas"); st.width = W; st.height = VH - FY; strawTo(st.getContext("2d"), W, VH - FY, 0); SP.straw = st;
}

/* ---------- pools (made once, reused every frame) ---------- */
var PARTS = [], POPS = [], CAPS = [];
for (var i = 0; i < 80; i++) PARTS.push({life: 0, x: 0, y: 0, vx: 0, vy: 0, c: "#fff"});
for (var j = 0; j < 10; j++) POPS.push({life: 0, x: 0, y: 0, t: "", c: "#fff"});
for (var k0 = 0; k0 < 30; k0++) CAPS.push({on: false, x: 0, y: 0, hex: "", lit: "", mark: "", ink: "", target: false, why: "", ratio: 0});
function burst(x, y, col, n){ if (RM) return; for (var k = 0, m = 0; k < PARTS.length && m < n; k++){ var p = PARTS[k]; if (p.life > 0) continue; m++;
  var a = Math.random() * Math.PI * 2, v = 20 + Math.random() * 45; p.life = .45 + Math.random() * .3; p.x = x; p.y = y; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - 20; p.c = col; } }
function popup(x, y, t, col){ for (var k = 0; k < POPS.length; k++){ var p = POPS[k]; if (p.life > 0) continue; p.life = 1; p.x = x; p.y = y; p.t = t; p.c = col || P.gold; return; } }
function capsLive(targetOnly){ var n = 0; for (var k = 0; k < CAPS.length; k++) if (CAPS[k].on && (!targetOnly || CAPS[k].target)) n++; return n; }

/* ---------- sound (owner, Dec 2026: "make the sound effects way more prominent over the bgm") ----------
   The game's own chiptune effects, built on ArcadeFX's effects bus (same sound switch and effects volume as the Arcade).
   While a ball is in play the music is ducked to 35% of the music volume (AFX.duckMusic); pause, results and the title
   put it back. Every effect is short, softened by a low-pass (no harsh highs), and nudged by a few cents at random so
   repeats don't tire the ear. A brick's pop follows its hue around the wheel on a pentatonic scale, so a run of pops
   plays a little tune. ArcadeFX's master has a soft ceiling, so everything at once stays under -3 dBFS.
   The music is the owner's mix of the game's tune ("prism-mix", 11 Dec 2026: no melody, arpeggio or hats; harmony, bass, sub,
   kick, snare and the crash/riser). While the ball is moving it is also subdued (as Chick Code's quiet tune): muffled by a
   1800 Hz low-pass and the harmony a little softer; between serves and on the cards it opens up again. */
var DUCK = .35, SND = null;
function bus(){
  var o = AFX.fxOut && AFX.fxOut(); if (!o) return null;
  if (!SND || SND.out !== o.out){
    var c = o.ctx, inG = c.createGain(), lp = c.createBiquadFilter(), n = 32, re = new Float32Array(n), im = new Float32Array(n), nb = c.createBuffer(1, c.sampleRate * .3, c.sampleRate), d = nb.getChannelData(0);
    lp.type = "lowpass"; lp.frequency.value = 6000; lp.Q.value = .4; inG.gain.value = 1.5; inG.connect(lp); lp.connect(o.out);
    for (var k = 1; k < n; k++) re[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * .25) * Math.exp(-k / 14);   /* a 25% pulse, its top harmonics rolled off */
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    SND = {ctx: c, out: o.out, in: inG, pw: c.createPeriodicWave(re, im), nb: nb};
  }
  return SND;
}
function midi(n){ return 440 * Math.pow(2, (n - 69) / 12); }
function jit(cents){ return Math.pow(2, (Math.random() - .5) * 2 * (cents == null ? 18 : cents) / 1200); }
/* one voice: f Hz at t0 s from now for d s; w "pulse" | "square" | "triangle" | "sine"; slide = end pitch */
function vo(s, f, t0, d, w, vol, slide, slideT){
  var c = s.ctx, t = c.currentTime + .005 + t0, o = c.createOscillator(), g = c.createGain();
  if (w === "pulse") o.setPeriodicWave(s.pw); else o.type = w;
  o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + (slideT || d));
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .004); g.gain.setValueAtTime(vol, t + Math.min(.02, d * .3)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g); g.connect(s.in); o.start(t); o.stop(t + d + .03);
}
function nz(s, t0, d, vol, type, f1, f2){
  var c = s.ctx, t = c.currentTime + .005 + t0, n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  n.buffer = s.nb; f.type = type; f.frequency.setValueAtTime(f1, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  n.connect(f); f.connect(g); g.connect(s.in); n.start(t, Math.random() * .15); n.stop(t + d + .02);
}
function hueOf(hex){ var n = parseInt(String(hex).replace("#", ""), 16), r = (n >> 16 & 255) / 255, g2 = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g2, b), mn = Math.min(r, g2, b), dd = mx - mn;
  if (!dd) return {h: 0, s: 0, l: mx}; var h = mx === r ? (g2 - b) / dd % 6 : mx === g2 ? (b - r) / dd + 2 : (r - g2) / dd + 4; return {h: (h * 60 + 360) % 360, s: dd, l: (mx + mn) / 2}; }
var PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];   /* C major pentatonic over two octaves: the color wheel, red at the bottom */
var CSFX = {
  /* paddle: a solid bop, a little higher with each hit of the rally */
  paddle: function(s, k){ var f = midi(55 + Math.min(k || 0, 10) * .6) * jit(); vo(s, f * 1.5, 0, .11, "triangle", .55, f, .03); vo(s, f, 0, .07, "pulse", .2, f * .9); nz(s, 0, .03, .22, "lowpass", 2400, 400); },
  /* walls and ceiling: a short soft tick */
  wall: function(s){ var f = 1050 * jit(30); vo(s, f, 0, .035, "triangle", .2, f * .8); },
  /* a brick: a bright pop at its hue's note (grays: the middle of the scale; tints up an octave, shades down one) */
  brick: function(s, hex){ var c = hueOf(hex), i = c.s < .12 ? 4 : Math.round(c.h / 36) % 10, n = 72 + PENTA[i] + (c.l > .78 ? 12 : c.l < .3 ? -12 : 0), f = midi(n) * jit(6);
    vo(s, f * .75, 0, .09, "pulse", .3, f, .012); vo(s, f * 2, .012, .12, "triangle", .2); nz(s, 0, .035, .18, "bandpass", 3200); },
  /* a right capsule: a rising two-note chime; on a streak an arpeggio climbs after it */
  right: function(s, k){ var j = jit(8), b = 76 + Math.min(k || 0, 7);
    vo(s, midi(b) * j, 0, .09, "pulse", .26); vo(s, midi(b + 5) * j, .07, .22, "pulse", .26); vo(s, midi(b + 12) * j, .07, .26, "triangle", .3);
    for (var a = 0, A = [0, 4, 7, 12, 16]; a < Math.min(A.length, (k || 0)); a++) vo(s, midi(b + 12 + A[a]) * j, .17 + a * .045, .08, "triangle", .2); },
  /* a wrong capsule: a short low bonk, round, not harsh */
  wrong: function(s){ var f = 165 * jit(); vo(s, f, 0, .2, "triangle", .6, f * .55, .16); vo(s, f / 2, 0, .16, "pulse", .14, f * .3); nz(s, 0, .06, .2, "lowpass", 900, 200); },
  /* a right capsule that got away: a soft falling blip */
  missed: function(s){ var f = midi(76) * jit(); vo(s, f, 0, .2, "triangle", .3, f * .6, .18); vo(s, f * .5, .02, .16, "pulse", .08, f * .3); },
  launch: function(s){ vo(s, midi(67), 0, .1, "pulse", .2, midi(79), .08); },
  lost: function(s){ [67, 64, 60].forEach(function(n, i){ vo(s, midi(n), i * .09, .1, "pulse", .26); }); vo(s, midi(55), .27, .32, "triangle", .45, midi(43), .3); },
  clear: function(s){ [72, 76, 79, 84].forEach(function(n, i){ vo(s, midi(n), i * .075, .09, "pulse", .26); vo(s, midi(n - 12), i * .075, .09, "triangle", .3); });
    [84, 88, 91].forEach(function(n){ vo(s, midi(n), .32, .45, n === 88 ? "pulse" : "triangle", .2); }); vo(s, midi(48), .32, .4, "triangle", .45); },
  win: function(s){ [72, 72, 72, 76, 79, 76, 79].forEach(function(n, i){ vo(s, midi(n), [0, .1, .2, .3, .45, .6, .7][i], .1, "pulse", .26); vo(s, midi(n - 12), [0, .1, .2, .3, .45, .6, .7][i], .1, "triangle", .28); });
    [84, 88, 91].forEach(function(n){ vo(s, midi(n), .82, .6, "triangle", .22); }); vo(s, midi(84), .82, .5, "pulse", .16); vo(s, midi(48), .82, .55, "triangle", .45); },
  over: function(s){ [67, 66, 65].forEach(function(n, i){ vo(s, midi(n), i * .2, .17, "pulse", .26); vo(s, midi(n - 12), i * .2, .17, "triangle", .3); });
    vo(s, midi(64), .6, .55, "pulse", .22, midi(60), .5); vo(s, midi(48), .6, .6, "triangle", .45, midi(40), .55); },
  best: function(s){ [72, 76, 79, 84, 88, 91].forEach(function(n, i){ vo(s, midi(n), i * .065, .09, "pulse", .24); });
    for (var t = 0; t < 6; t++) vo(s, midi(t % 2 ? 96 : 91), .42 + t * .05, .06, "triangle", .16);
    [84, 88, 91, 96].forEach(function(n){ vo(s, midi(n), .72, .7, "triangle", .2); }); vo(s, midi(88), .72, .6, "pulse", .14); vo(s, midi(48), .72, .7, "triangle", .45); }
};
/* the old ArcadeFX effects stand in if an older cached arcadefx.js has no effects bus for the game */
var OLD = {paddle: "paddle", wall: "wall", brick: "stone", right: "pop", wrong: "wrong", missed: "wall", launch: "launch", lost: "lose", clear: "clear", win: "clear", over: "lose"};
function sfx(kind, arg){
  if (!AFX.fxOut){ if (kind === "best") AFX.sfx("best"); else if (OLD[kind]) R.sfx(OLD[kind], arg); return; }
  var s = bus(); if (!s) return; try { CSFX[kind](s, arg); } catch(e){}
}
/* the music sits under the effects only while a game is being played */
function duck(on){ if (AFX.duckMusic) AFX.duckMusic(on ? DUCK : 1); if (!on) hush(false); }
function music(){ duck(true); AFX.musicStart(song()); }
function song(){ var CM = root.ChipMusic; return CM && CM.has && CM.has("prism-mix") ? "prism-mix" : "prism"; }
var HUSH = {lp: 1800, gain: {harm: .7}}, hushed = false;
function hush(on){ on = !!on; if (on === hushed) return; hushed = on; var CM = root.ChipMusic; if (CM && CM.subdue) CM.subdue(on ? HUSH : null); }

/* ---------- a new game ---------- */
function newGame(){
  var m = modeOf(), seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
  G = {mode: m, play: kindOf() === "play", rng: R.rng(seed), n: 0, score: 0, hearts: TUNE.hearts, balls: TUNE.balls, clock: TUNE.clock, log: [], caught: 0, wrong: 0, missed: 0, targets: 0,
    padW: TUNE.paddle[m], padX: (W - TUNE.paddle[m]) / 2, bx: 0, by: 0, vx: 0, vy: 0, speed: 0, drop: 0, combo: 0, t: 0, toast: null, toastT: 0, hold: 0, shake: 0, keyT: 0,
    bricks: [], caps: CAPS, left: 0, rule: null, sub: "serve", banner: null, end: ""};
  startRound();
}
function startRound(){
  var prev = G.rule ? G.rule.kind : null, r = CORE.round(G.n, G.mode, G.rng, prev, G.play), list = shuffle2(r.targets.concat(r.decoys)), slots = CORE.layout(list.length, G.rng);
  G.rule = r; G.left = r.targets.length; G.targets += r.targets.length; G.rc = 0; G.rw = 0; G.rm = 0; G.balls = TUNE.balls; G.combo = 0; G.toast = null; G.toastT = 0; G.hold = 0;
  for (var k = 0; k < CAPS.length; k++) CAPS[k].on = false;
  var sp = TUNE.speed[G.mode], dr = TUNE.drop[G.mode]; G.speed = Math.min(TUNE.maxSpeed, sp[0] + sp[1] * G.n); G.drop = Math.min(TUNE.dropMax, dr[0] + dr[1] * G.n);
  G.bricks = list.map(function(b, k){ var s = slots[k], flat = r.kind === "contrast";
    return {x: BX0 + s[0] * (BW + 2), y: BY0 + s[1] * (BH + 2), hex: b.hex, lit: flat ? b.hex : CORE.mix(b.hex, "#ffffff", .32), dk: flat ? b.hex : CORE.mix(b.hex, "#000000", .3),
      mark: b.mark, ink: inkOn(b.hex), target: b.target, why: b.why, ratio: b.ratio || 0, st: 0, flat: flat, spr: skeinSprite(b.hex, flat)}; });
  G.rows = {}; G.bricks.forEach(function(b){ G.rows[b.y] = 1; }); G.pile = [];
  G.banner = null; G.short = G.play && G.n > 0; serve(true); sizeCrt(); note("");
  var total = G.mode === "endless" ? "" : " of 5";
  say("Round " + (G.n + 1) + total + ". " + r.text + " " + r.intro + (G.play ? "" : " Catch the yarn that fits the rule and let the others fall."));
}
function shuffle2(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(G.rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function serve(fresh){ G.sub = fresh ? "intro" : "serve"; G.t = 0; G.rally = 0; G.vx = G.vy = 0; G.bx = G.padX + G.padW / 2 - BS / 2; G.by = PY - BS; }
/* seconds from the start of a serve (or a round's rule card) until the ball goes by itself */
function serveIn(){ return TUNE.serveWait[G.mode] + (G.sub === "intro" ? TUNE.introWait[G.mode] : 0); }
function launch(){
  if (G.sub !== "intro" && G.sub !== "serve") return;
  var a = (G.rng() - .5) * .7; G.vx = Math.sin(a) * G.speed; G.vy = -Math.cos(a) * G.speed; G.sub = "play"; G.t = 0; sfx("launch");
}
/* Mugi's note shows in the rule card at the top (never over the field) and in the panel under the screen */
function toast(t, secs, sr){ G.toast = t; G.toastT = secs || 3.2; say(sr || t); note(t); }
function note(t){ var n = document.getElementById("note"); if (n) n.textContent = t || ""; }

/* ---------- the rules of play ---------- */
/* every brick breaks when the ball hits it, and drops a capsule of its color */
function hit(b){
  b.st = 2; if (b.target) G.left--;
  sfx("brick", b.hex); burst(b.x + BW / 2, b.y + BH / 2, b.hex, 6);
  for (var k = 0; k < CAPS.length; k++){ var c = CAPS[k]; if (c.on) continue;
    c.on = true; c.x = b.x + (BW - CW) / 2; c.y = b.y; c.hex = b.hex; c.lit = b.lit; c.mark = b.mark; c.ink = b.ink; c.target = b.target; c.why = b.why; c.ratio = b.ratio; c.spr = yarnSprite(b.hex, b.flat); break; }
}
/* catching: a right capsule scores, a wrong one costs a heart (Timed, Endless) or just shows why (Relaxed) */
function caught(c){
  c.on = false;
  if (c.target){
    G.caught++; G.rc++; G.combo++; var pts = 100 + 25 * Math.min(8, G.combo - 1); G.score += pts;
    sfx("right", G.combo - 1); burst(c.x + CW / 2, PY, c.hex, 8); toPile(c); G.joy = .5; spark(c.x + CW / 2, PY - 4, 8);
    popup(c.x + CW / 2, PY - 12, c.ratio ? (Math.floor(c.ratio * 10) / 10).toFixed(1) + ":1" : "+" + pts, P.gold);
  } else {
    toPile(c); G.sad = .6; G.joy = 0; G.wrong++; G.rw++; G.combo = 0; G.score = Math.max(0, G.score - TUNE.wrongPts); sfx("wrong"); popup(c.x + CW / 2, PY - 12, "−" + TUNE.wrongPts, P.pink);
    if (G.mode === "relaxed"){ toast("Not that one. " + c.why); G.hold = TUNE.notePause; }
    else { G.hearts--; if (!RM) G.shake = .25; toast("−1 egg. " + c.why, 0, "You lose an egg. " + c.why); if (G.hearts <= 0) return over("GAME OVER"); }
  }
  checkEnd();
}
/* a caught yarn ball rests in the basket for a moment (3 at most; only for the look) */
function toPile(c){ if (G.pile.length >= 3) G.pile.shift(); G.pile.push({spr: c.spr, dx: R.clamp(c.x + CW / 2 - G.padX, 6, G.padW - 6), t: 1.3}); }
/* a right capsule that falls past is a soft miss: no heart, but the streak ends */
function fell(c){
  c.on = false;
  if (c.target){ G.missed++; G.rm++; G.combo = 0; sfx("missed"); popup(c.x + CW / 2, PY - 6, "MISSED ONE", P.stone3); }
  checkEnd();
}
function checkEnd(){ if (G.sub !== "end" && G.left <= 0 && !capsLive(true) && G.sub !== "clear" && G.sub !== "skip") clearRound(); }
function logRound(cleared){ var r = G.rule; G.log.push({title: r.title, text: r.text, group: r.group, kind: r.kind, sw: r.sw ? r.sw.hex : null, mark: r.sw ? r.sw.mark : "", icon: r.icon || null, targets: r.targets.length, caught: G.rc, wrong: G.rw, missed: G.rm, cleared: cleared}); }
function clearRound(){
  var perfect = G.rc === G.rule.targets.length && !G.rw, bonus = 200 + (perfect ? 200 : 0) + (G.mode === "endless" ? 25 * G.n : 0); G.score += bonus;
  if (G.mode !== "relaxed") G.hearts = Math.min(TUNE.maxHearts, G.hearts + 1);
  logRound(true); sfx("clear"); G.sub = "clear"; G.t = 0; G.vx = G.vy = 0;
  popup(W / 2, 150, (perfect ? "PERFECT +" : "CLEAR +") + bonus, P.gold);
  say("Round clear. You caught " + G.rc + " of " + G.rule.targets.length + " right yarn balls" + (G.rw ? " and " + G.rw + (G.rw === 1 ? " wrong one." : " wrong ones.") : ".") + " Score " + G.score + ".");
}
function nextRound(){ G.n++; if (G.mode !== "endless" && G.n >= 5) return over("STAGE CLEAR!"); if (G.mode === "timed" && G.clock <= 0) return over("TIME UP!"); startRound(); }
function lost(){
  sfx("lost");
  if (G.mode === "relaxed"){ G.balls--; if (G.balls <= 0){ logRound(false); G.sub = "skip"; G.t = 0; toast(G.play ? "Out of seeds! Next color!" : "Out of seeds! Next rule!", 2.4); return; } }
  else if (G.mode === "timed"){ G.clock = Math.max(0, G.clock - TUNE.penalty); toast("Lost the seed: −" + TUNE.penalty + " seconds.", 1.6, "You lost the seed. That costs " + TUNE.penalty + " seconds."); }
  else { G.hearts = Math.max(0, G.hearts - 1); if (!RM) G.shake = .25; if (G.hearts <= 0) return over("GAME OVER"); say("Seed lost. You lose an egg."); }
  if (G.mode === "relaxed") say("Seed lost. " + G.balls + (G.balls === 1 ? " seed" : " seeds") + " left this round.");
  G.sub = "miss"; G.t = 0;
}
function over(label){
  if (G.sub === "end") return;
  if (G.log.length < G.n + 1 && G.rule && G.sub !== "skip" && G.sub !== "clear") logRound(false);
  if (G.mode === "timed" && label === "STAGE CLEAR!" && G.clock > 0){ var tb = 5 * Math.ceil(G.clock); G.score += tb; popup(W / 2, 160, "TIME BONUS +" + tb, P.teal); }
  G.end = label; G.sub = "end"; G.t = 0; G.vx = G.vy = 0; AFX.musicStop(); duck(false); R.session.off(); sfx(label === "STAGE CLEAR!" ? "win" : "over");
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time’s up." : "Stage clear! All five rounds done.");
}

/* ---------- one fixed step (1/120 s) ---------- */
function step(dt){
  if (state === "title"){ if (!RM) attract(dt); return; }
  if (state !== "play" || paused) return;
  hush(G.sub === "play");
  var g0 = G, k; g0.t += dt; if (g0.shake > 0) g0.shake -= dt; if (g0.toastT > 0){ g0.toastT -= dt; if (g0.toastT <= 0) note(""); }
  for (k = 0; k < PARTS.length; k++){ var p = PARTS[k]; if (p.life <= 0) continue; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; }
  for (k = 0; k < POPS.length; k++){ var q = POPS[k]; if (q.life <= 0) continue; q.life -= dt * .9; q.y -= 14 * dt; }
  for (k = g0.pile.length - 1; k >= 0; k--){ g0.pile[k].t -= dt; if (g0.pile[k].t <= 0) g0.pile.splice(k, 1); }
  if (g0.joy > 0) g0.joy -= dt; if (g0.sad > 0) g0.sad -= dt;
  g0.walk = Math.abs(g0.padX - (g0.lastX == null ? g0.padX : g0.lastX)) > .05 ? .12 : Math.max(0, (g0.walk || 0) - dt); g0.lastX = g0.padX;
  /* paddle: arrow keys (they speed up while held), a finger slide (relative), or the mouse (absolute) */
  var mv = (inp.right ? 1 : 0) - (inp.left ? 1 : 0), d = inp.take();
  if (mv){ g0.keyT += dt; g0.padX += mv * Math.min(TUNE.keyMax, TUNE.keySpeed + TUNE.keyAccel * g0.keyT) * dt; }
  else { g0.keyT = 0; if (d) g0.padX += d; else if (inp.aimX != null) g0.padX += R.clamp(inp.aimX - g0.padW / 2 - g0.padX, -6, 6); }
  g0.padX = R.clamp(g0.padX, 4, W - 4 - g0.padW);
  var sub = g0.sub;
  if (sub === "intro" || sub === "serve"){ g0.bx = g0.padX + g0.padW / 2 - BS / 2; g0.by = PY - BS; if (sub === "intro" && g0.short && g0.t > TUNE.bannerWait) serve(false); else if (g0.t > serveIn()) launch(); }
  if (sub === "clear"){ if (g0.t > 1.7) nextRound(); return; }
  if (sub === "skip"){ if (g0.t > 2.4) nextRound(); return; }
  if (sub === "end"){ if (g0.t > 1.7) results(); return; }
  if (sub === "intro") return;
  /* Relaxed: everything waits a moment while Mugi explains a wrong capsule */
  if (g0.hold > 0){ g0.hold -= dt; return; }
  if (sub === "miss" && g0.t > .9) serve(false);
  capsules(dt); if (g0.sub === "end" || g0.sub === "clear") return;
  if (g0.sub !== "play") return;
  if (g0.mode === "timed"){ var before = Math.ceil(g0.clock); g0.clock -= dt; if (g0.clock <= 10 && Math.ceil(g0.clock) < before && g0.clock > 0) R.sfx("tick"); if (g0.clock <= 0){ g0.clock = 0; return over("TIME UP!"); } }
  physics(dt);
}
function capsules(dt){
  for (var k = 0; k < CAPS.length; k++){ var c = CAPS[k]; if (!c.on) continue;
    c.y += G.drop * dt;
    /* caught when its middle is over the paddle, so a capsule that only grazes the edge falls past */
    if (c.y + CH >= PY && c.y <= PY + 4 && c.x + CW / 2 >= G.padX - TUNE.catchGrace && c.x + CW / 2 <= G.padX + G.padW + TUNE.catchGrace){ caught(c); if (G.sub === "end") return; continue; }
    if (c.y > PY + 6) fell(c);
  }
}
function overlap(b){ return g0x < b.x + BW && g0x + BS > b.x && g0y < b.y + BH && g0y + BS > b.y; }
var g0x = 0, g0y = 0;
function physics(dt){
  var g1 = G, i, b;
  /* x */
  g1.bx += g1.vx * dt;
  if (g1.bx < 4){ g1.bx = 4; g1.vx = Math.abs(g1.vx); sfx("wall"); } else if (g1.bx + BS > W - 4){ g1.bx = W - 4 - BS; g1.vx = -Math.abs(g1.vx); sfx("wall"); }
  g0x = g1.bx; g0y = g1.by;
  for (i = 0; i < g1.bricks.length; i++){ b = g1.bricks[i]; if (b.st === 2 || !overlap(b)) continue;
    if (g1.vx > 0) g1.bx = b.x - BS; else g1.bx = b.x + BW; g1.vx = -g1.vx; hit(b); break; }
  /* y */
  g1.by += g1.vy * dt;
  if (g1.by < TOP){ g1.by = TOP; g1.vy = Math.abs(g1.vy); sfx("wall"); }
  g0x = g1.bx; g0y = g1.by;
  for (i = 0; i < g1.bricks.length; i++){ b = g1.bricks[i]; if (b.st === 2 || !overlap(b)) continue;
    if (g1.vy > 0) g1.by = b.y - BS; else g1.by = b.y + BH; g1.vy = -g1.vy; hit(b); break; }
  /* paddle: where the ball lands sets the angle (up to 60° from straight up). No hidden aiming help. */
  if (g1.vy > 0 && g1.by + BS >= PY && g1.by + BS <= PY + 5 && g1.bx + BS > g1.padX - 1 && g1.bx < g1.padX + g1.padW + 1){
    var a = R.clamp((g1.bx + BS / 2 - (g1.padX + g1.padW / 2)) / (g1.padW / 2), -1, 1) * 1.05;
    if (Math.abs(a) < .14) a = (a < 0 || (a === 0 && G.rng() < .5) ? -1 : 1) * (.14 + G.rng() * .1);   /* never straight up: no endless vertical loops */
    g1.vx = Math.sin(a) * g1.speed; g1.vy = -Math.cos(a) * g1.speed; g1.by = PY - BS; sfx("paddle", g1.rally++);
  }
  /* keep the ball from sliding along flat (a minimum climb) */
  if (Math.abs(g1.vy) < g1.speed * .3){ g1.vy = (g1.vy < 0 ? -1 : 1) * g1.speed * .3; g1.vx = (g1.vx < 0 ? -1 : 1) * Math.sqrt(g1.speed * g1.speed - g1.vy * g1.vy); }
  if (g1.by > H) lost();
}

/* ---------- title screen: the logo, a rack of yarn, Mugi, and a demo seed over the chick's basket ---------- */
var LOGO = [["D", 0], ["Y", 60], ["E", 120]], LOGO2 = [["S", 210], ["H", 270], ["E", 330], ["D", 30]], TSK = {};
function attract(dt){
  var t = title; t.t += dt; t.bx += t.vx * dt; t.by += t.vy * dt;
  if (t.bx < 6 || t.bx > W - 12){ t.vx = -t.vx; t.bx = R.clamp(t.bx, 6, W - 12); }
  if (t.by < 140){ t.vy = Math.abs(t.vy); t.by = 140; } if (t.by > PY - BS){ t.vy = -Math.abs(t.vy); t.by = PY - BS; }
  t.px += R.clamp(t.bx - 14 - t.px, -50 * dt, 50 * dt);
}
function logoRow(L, y){ var w = (L.length - 1) * 22 + 15, x0 = Math.round(W / 2 - w / 2);
  L.forEach(function(l, i){ R.text(g, l[0], x0 + i * 22, y, CORE.hsl(l[1], 88, 60), {scale: 3, shadow: P.ink}); }); }
function drawTitle(now){
  g.drawImage(SP.floor, 0, 0);
  wood();
  logoRow(LOGO, 12); logoRow(LOGO2, 38);
  /* a rack of yarn round the light wheel */
  var hs = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  beam(72);
  for (var i = 0; i < 8; i++){ var hx = CORE.hsl(hs[(i + Math.floor(RM ? 0 : now / 900)) % 12], 86, 56); if (!TSK[hx]) TSK[hx] = skeinSprite(hx, false); g.drawImage(TSK[hx], BX0 + i * (BW + 2), 70); }
  var jp = kindOf() === "play";
  g.fillStyle = "rgba(43,26,18,.82)"; g.fillRect(4, 88, W - 8, 24);
  R.text(g, jp ? "Hit the yarn, then catch yarn" : "Hit the yarn, then catch", W / 2, 90, P.cream, {align: "center"});   /* each line fits the 152 px box */
  R.text(g, jp ? "that matches the dye pot!" : "the colors that fit the rule!", W / 2, 100, P.cream, {align: "center"});
  /* the start card (Retro.StartCard) on the bottom of the screen: game type, mode, your best and Start */
  /* Mugi on the straw, the demo seed and the chick with its basket */
  if (SP.mugi){ ChickPix.shadow(18, FY + 2, 9, 2); g.drawImage(SP.mugi, 8, FY - SP.mugi.height + 1); }
  var t = title, px = Math.round(R.clamp(t.px, 30, W - 32));
  chickBasket(px, 28, RM || Math.floor(now / 400) % 2 ? SP.chick : (SP.step || SP.chick), null);
  g.drawImage(SP.ball, Math.round(t.bx), Math.round(t.by));
}
function bestNow(){ return AFX.top(store(), boardOf(modeOf(), kindOf() === "play")); }

/* ---------- drawing the game ---------- */
/* the barn posts at the sides (the walls the seed bounces off) */
function wood(){ g.fillStyle = P.woodDk; g.fillRect(0, 0, 4, FY); g.fillRect(W - 4, 0, 4, FY); g.fillStyle = P.ink; g.fillRect(3, 0, 1, FY); g.fillRect(W - 4, 0, 1, FY); g.fillStyle = P.wood; g.fillRect(1, 0, 1, FY); g.fillRect(W - 2, 0, 1, FY); }
/* one rack beam for a row of skeins (in the 2 px gap over the row) */
function beam(y){ g.fillStyle = BEAM[0]; g.fillRect(4, y - 2, W - 8, 1); g.fillStyle = BEAM[1]; g.fillRect(4, y - 1, W - 8, 1); }
/* the paddle: a woven basket held over the chick's head; caught yarn rests in it for a moment */
function basket(x, y, w){
  g.fillStyle = "#b0773f"; g.fillRect(x, y, w, 8);
  g.fillStyle = "#d49a5a"; g.fillRect(x + 1, y + 1, w - 2, 1);
  g.fillStyle = "#8a5636"; for (var i = 2; i < w - 1; i += 3) g.fillRect(x + i, y + 2, 1, 5); g.fillRect(x + 1, y + 4, w - 2, 1);
  g.fillStyle = P.ink; g.fillRect(x, y, w, 1); g.fillRect(x, y + 7, w, 1); g.fillRect(x, y, 1, 8); g.fillRect(x + w - 1, y, 1, 8);
}
/* the chick wearing its Prize Counter hat (shared/prizes.js) stands lower in the straw, so the hat shows under the basket,
   and reaches up with longer wings: down = how much lower */
/* peck sparkles from the Prize Counter (shared/prizes.js): a burst at the basket on a right catch */
function spark(x, y, n){ var PZ = root.ICAPrizes; if (PZ && PZ.sparkle) try { PZ.sparkle(g, x, y, {n: n}); } catch(e){} }
function sparks(){ var PZ = root.ICAPrizes; if (PZ && PZ.sparkles) try { PZ.sparkles(g); } catch(e){} }
function chickBasket(x, w, spr, pile){
  var PZ = root.ICAPrizes, hat = PZ && PZ.hat && PZ.hat(), dr = hat && PZ.dress ? PZ.dress(spr) : null, down = dr ? Math.max(0, hat.rows.length - 3) : 0;
  var body = PZ && PZ.chickColor ? PZ.chickColor().Y : P.gold;   /* the wings in the chick's color (Prize Counter) */
  if (!dr && PZ && PZ.tint) spr = PZ.tint(spr);
  var cx = Math.round(x + w / 2 - 10), cy = FY - 19 + down;
  ChickPix.shadow(cx + 10, FY + 2 + down, 10, 2);
  if (dr) g.drawImage(dr, cx, cy - PZ.dress.PAD); else g.drawImage(spr, cx, cy);
  /* little wings up at the basket's sides: short stubs at the chick's own shoulders, in its color. A chick standing lower
     (with a hat) grips two short woven handles that hang from the basket's underside down to its wing tips. */
  var hy = PY + 8, hl = cy + 2 - hy;
  if (hl > 0) [cx - 1, cx + 19].forEach(function(hx){
    g.fillStyle = P.ink; g.fillRect(hx - 1, hy, 4, hl);
    for (var k = 0; k < hl; k++){ g.fillStyle = k % 2 ? "#8a5636" : "#b0773f"; g.fillRect(hx, hy + k, 2, 1); }
  });
  g.fillStyle = body; g.fillRect(cx - 1, cy + 3, 2, 4); g.fillRect(cx + 19, cy + 3, 2, 4); g.fillStyle = P.ink; g.fillRect(cx - 2, cy + 3, 1, 4); g.fillRect(cx + 21, cy + 3, 1, 4); g.fillRect(cx - 1, cy + 2, 2, 1); g.fillRect(cx + 19, cy + 2, 2, 1);
  if (pile) for (var i = 0; i < pile.length; i++) g.drawImage(pile[i].spr, Math.round(x + pile[i].dx - 5), PY - 6 - (i === 1 && pile.length > 2 ? 3 : 0));
  basket(x, PY, w);
}
/* a falling yarn ball in the skein's color (its letter on top when "Letters on yarn" is on) */
function capsule(c){
  var x = Math.round(c.x), y = Math.round(c.y);
  g.drawImage(c.spr, x + (c.spr.width === 10 && root.ChickPix && root.ChickPix.yarn ? 3 : 2), y + 1);
  if (shapesOn() && c.mark) R.text(g, c.mark, x + CW / 2 + 1, y + 3, c.ink, {align: "center"});
}
/* an egg for each life (as in Coop Corners) */
function eggIcon(x, y, on){ for (var r = 0; r < EGG.length; r++) for (var c = 0; c < 6; c++) if (EGG[r][c] === "#"){ g.fillStyle = !on ? P.dot : (c === 4 && r > 2) || r === 6 ? "#e2cfae" : c === 1 && r < 3 ? "#ffffff" : "#fff6e0"; g.fillRect(x + c, y + r, 1, 1); } }
function eggs(n, max){ for (var i = 0; i < max; i++) eggIcon(W - 10 - (max - 1 - i) * 8, 2, i < n); }
/* Normal: the seeds left this round (the ball is a seed), a used one dimmed */
function seedsHud(n, max){ for (var i = 0; i < max; i++){ g.globalAlpha = i < n ? 1 : .3; g.drawImage(SP.ball, W - 10 - (max - 1 - i) * 8, 3); } g.globalAlpha = 1; }
/* a dye pot (18 x 17) filled with the color */
function potCanvas(hex, mark){
  var c = document.createElement("canvas"); c.width = 18; c.height = 17; var q = c.getContext("2d"), dk = "#2a2a30";
  function f(x, y, w, h, col){ q.fillStyle = col; q.fillRect(x, y, w, h); }
  f(7, 0, 2, 2, hex); f(6, 1, 1, 1, dk); f(9, 1, 1, 1, dk); f(7, 0, 2, 1, dk); f(7, 1, 2, 1, hex);
  f(1, 4, 16, 13, dk); f(2, 5, 14, 11, "#77707a"); f(3, 12, 12, 1, "#8d8790");
  f(0, 3, 18, 3, dk); f(1, 4, 16, 1, "#9a96a0");
  f(2, 5, 14, 4, hex); f(3, 5, 4, 1, CORE.mix(hex, "#ffffff", .45));
  f(11, 9, 2, 3, hex); f(11, 12, 1, 1, hex); f(4, 9, 1, 2, hex);
  if (mark) R.text(q, mark, 9, 9, P.cream, {align: "center"});
  return c;
}
function bannerCanvas(){
  /* the target card: cream, drawn once per round, with the dye pot (or the sun or snowflake) on the right */
  var c = document.createElement("canvas"); c.width = W; c.height = TOP; var q = c.getContext("2d"), r = G.rule;
  q.fillStyle = P.ink; q.fillRect(4, 11, W - 8, 31); q.fillStyle = P.cream; q.fillRect(5, 12, W - 10, 28); q.fillStyle = P.paper2; q.fillRect(5, 39, W - 10, 1);
  var lines = R.wrap(r.text, 124);
  if (lines.length > 3) lines = R.wrap(r.text, 128);
  var y0 = lines.length >= 3 ? 13 : lines.length === 2 ? 17 : 22;
  lines.slice(0, 3).forEach(function(l, k){ R.text(q, l, 8, y0 + k * 9, P.ink); });
  if (r.icon){ q.drawImage(r.icon === "sun" ? SP.sun : SP.snow, 140, 14); }
  else if (r.sw) q.drawImage(potCanvas(r.sw.hex, shapesOn() ? r.sw.mark : ""), 137, 13);
  return c;
}
/* Mugi's note takes the target card's place for a moment: the field stays clear */
function noteCard(t){
  var lines = R.wrap(px1(t), 122);
  g.fillStyle = P.ink; g.fillRect(4, 11, W - 8, 31); g.fillStyle = P.night; g.fillRect(5, 12, W - 10, 28);
  if (SP.mugi) g.drawImage(SP.mugi, 0, 0, 20, 15, 7, 14, 20, 15);
  var y0 = lines.length >= 3 ? 13 : lines.length === 2 ? 17 : 22;
  lines.slice(0, 3).forEach(function(l, k){ R.text(g, px1(l), 30, y0 + k * 9, P.cream); });
}
function draw(now){
  if (state === "title"){ drawTitle(now); return; }
  if (!G) return;
  var r = G.rule, sx = 0, sy = 0, i;
  if (G.shake > 0){ sx = (Math.random() < .5 ? -1 : 1); sy = (Math.random() < .5 ? -1 : 0); }
  g.save(); g.translate(sx, sy);
  /* contrast rounds: the wall is the background color itself, so the yarn is judged against it */
  if (r.bg){ g.fillStyle = r.bg; g.fillRect(-1, -1, W + 2, FY + 1); g.drawImage(SP.straw, 0, FY); } else g.drawImage(SP.floor, 0, 0);
  wood();
  /* HUD */
  g.fillStyle = P.ink; g.fillRect(-1, -1, W + 2, 12);
  R.text(g, pad(G.score), 5, 2, P.gold);
  if (G.mode === "timed"){ var s = Math.max(0, Math.ceil(G.clock)); R.text(g, Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + s % 60, W / 2 + 2, 2, s <= 10 ? P.red : P.cream, {align: "center"}); }
  else R.text(g, G.mode === "endless" ? "R" + (G.n + 1) : "R" + (G.n + 1) + "/5", W / 2 + 2, 2, P.cream, {align: "center"});
  if (G.mode === "relaxed") seedsHud(G.balls, TUNE.balls); else eggs(G.hearts, Math.max(TUNE.hearts, G.hearts));
  /* the target card (or Mugi's note) and the right yarn still to come */
  if (G.toast && G.toastT > 0) noteCard(G.toast);
  else { if (!G.banner) G.banner = bannerCanvas(); g.drawImage(G.banner, 0, 0);
    var togo = G.left + capsLive(true); if (togo > 0) R.text(g, "×" + togo, 147, 31, P.ink, {align: "center"}); }
  /* the racks, then the skeins hanging from them */
  for (var ry in G.rows) beam(+ry);
  var sh = shapesOn(), b;
  for (i = 0; i < G.bricks.length; i++){ b = G.bricks[i]; if (b.st === 2) continue;
    g.drawImage(b.spr, b.x, b.y - 2);
    if (sh && b.mark){ g.fillStyle = b.hex; g.fillRect(b.x + 6, b.y + 1, 7, 6); R.text(g, b.mark, b.x + BW / 2 + 1, b.y + 1, b.ink, {align: "center"}); }   /* a plain label over the twist, so the letter reads */
  }
  /* yarn balls, the chick and its basket, the seed, particles, popups */
  for (i = 0; i < CAPS.length; i++) if (CAPS[i].on) capsule(CAPS[i]);
  var pose = G.sad > 0 ? SP.bonk : G.joy > 0 ? SP.happy : G.walk > 0 && !RM && Math.floor(now / 140) % 2 ? SP.step : SP.chick;
  chickBasket(Math.round(G.padX), G.padW, pose, G.pile);
  for (i = 0; i < PARTS.length; i++){ var p = PARTS[i]; if (p.life <= 0) continue; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); }
  sparks();
  if (G.sub !== "skip" && G.sub !== "miss" && G.sub !== "end" && G.sub !== "clear") g.drawImage(SP.ball, Math.round(G.bx), Math.round(G.by));
  for (i = 0; i < POPS.length; i++){ var q = POPS[i]; if (q.life <= 0) continue; R.text(g, px1(q.t), q.x, Math.round(q.y), q.c, {align: "center", shadow: P.ink}); }
  /* overlays */
  if (G.sub === "intro") (G.short ? roundBanner() : introCard(now));
  else if (G.sub === "serve"){
    if (RM || Math.floor(now / 500) % 2 === 0) R.text(g, R.coarse() ? "TAP BELOW TO LAUNCH" : "CLICK OR PRESS SPACE", W / 2, 150, P.gold, {align: "center", shadow: P.ink});
    var cd = Math.ceil(serveIn() - G.t); if (cd <= 3 && cd > 0) R.text(g, String(cd), W / 2, 164, P.cream, {align: "center", scale: 2, shadow: P.ink}); }
  else if (G.sub === "clear") big(G.rc === r.targets.length && !G.rw ? "PERFECT!" : "ROUND CLEAR!", P.gold, "Caught " + G.rc + " of " + r.targets.length);
  else if (G.sub === "miss") big("SEED LOST", P.pink);
  else if (G.sub === "end") big(G.end, G.end === "GAME OVER" || G.end === "TIME UP!" ? P.pink : P.gold);
  if (paused) pauseCard();
  g.restore();
}
function pad(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
function big(t, col, sub){ var w = R.measure(t, 2); var sc = w > W - 12 ? 1 : 2; R.text(g, t, W / 2, 130, col, {align: "center", scale: sc, shadow: P.ink}); if (sub) R.text(g, sub, W / 2, 150, P.cream, {align: "center", shadow: P.ink}); }
function panel(x, y, w, h){ g.fillStyle = P.ink; g.fillRect(x + 2, y + 2, w, h); g.fillRect(x - 1, y - 1, w + 2, h + 2); g.fillStyle = P.cream; g.fillRect(x, y, w, h); }
function introCard(now){
  var r = G.rule, lines = R.wrap(r.intro, 120), h = 58 + lines.length * 9 + (G.play && r.sw ? 4 : 0);
  var y = 100; panel(14, y, W - 28, h);
  R.text(g, (G.mode === "endless" ? "ROUND " + (G.n + 1) : "ROUND " + (G.n + 1) + " OF 5"), W / 2, y + 4, P.wood, {align: "center"});
  g.fillStyle = P.ink; g.fillRect(14, y + 13, W - 28, 11); R.text(g, r.title.toUpperCase(), W / 2, y + 15, P.gold, {align: "center"});
  lines.forEach(function(l, k){ R.text(g, l, W / 2, y + 28 + k * 9, P.ink, {align: "center"}); });
  var yy = y + 30 + lines.length * 9;
  if (G.play && r.sw){ if (!G.bigPot || G.bigPot.r !== r){ G.bigPot = {r: r, c: potCanvas(r.sw.hex, shapesOn() ? r.sw.mark : "")}; } g.drawImage(G.bigPot.c, W / 2 - 9, yy - 1); }
  else { R.text(g, "Catch the right yarn.", W / 2, yy, P.woodDk, {align: "center"});
    R.text(g, "Let the wrong ones fall.", W / 2, yy + 9, P.woodDk, {align: "center"}); }
  var cd = Math.max(1, Math.ceil(serveIn() - G.t));
  if (RM || Math.floor(now / 500) % 2 === 0) R.text(g, (R.coarse() ? "TAP BELOW TO GO" : "CLICK OR PRESS SPACE") + " (" + cd + ")", W / 2, y + h - 9, P.red, {align: "center"});
}
/* Just for fun, rounds 2 on: the color is all that changes, so a short banner (2 s), then the usual serve and countdown */
function roundBanner(){
  var r = G.rule, t = "ROUND " + (G.n + 1) + ": " + (r.sw ? r.sw.name.toUpperCase() + " YARN" : r.title.toUpperCase()), y = 124;
  panel(10, y, W - 20, 15); g.fillStyle = P.ink; g.fillRect(10, y, W - 20, 15); R.text(g, t, W / 2, y + 4, P.gold, {align: "center"});
}
/* pause: the game waits under the pause menu (a page element over the stage: Resume, help, the letter key, Quit) */
function pauseCard(){ g.fillStyle = "rgba(34,20,14,.85)"; g.fillRect(-1, -1, W + 2, VH + 2); }

/* ---------- page ---------- */
var PAUSE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 3 L17 10 L5 17 Z" fill="currentColor"/></svg>';
function setPaused(b){
  if (state !== "play" || !G || G.sub === "end") b = false;
  if (paused === b) return; paused = b; var pz = document.getElementById("pz"), mn = document.getElementById("menu");
  if (pz){ pz.setAttribute("aria-pressed", String(b)); pz.setAttribute("aria-label", b ? "Resume" : "Pause"); pz.innerHTML = b ? PLAY_SVG : PAUSE_SVG; }
  if (mn){ mn.innerHTML = b ? menuHTML() : ""; mn.hidden = !b; }
  if (b){ R.sfx("pause"); AFX.musicStop(); duck(false); R.session.off(); inp.left = inp.right = false; say("Paused."); var rb = document.getElementById("resume"); if (rb) rb.focus({preventScroll: true}); }
  else { inp.take(); R.session.on(); music(); say("Game resumed."); if (state === "play") cv.focus({preventScroll: true}); }
}
/* the pause menu: everything that used to sit around the screen */
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume"><span aria-hidden="true">▶</span> Resume</button>' +
    '<p class="rg-keys">' + (R.coarse() ? 'Slide your thumb anywhere in the <b>lower part</b> of the screen to steer; the chick and her basket follow it from above. Tap there to launch, or wait for the countdown. Taps higher up do nothing.' :
      'Move the mouse, or use the arrow keys or <kbd>A</kbd> <kbd>D</kbd>, to steer. Click or press <kbd>Space</kbd> to launch, or wait for the countdown.') + ' Press <kbd>P</kbd> to pause.</p>' +
    '<p class="rg-keys">' + (G && G.play ? 'Catch the yarn that matches the dye pot at the top; let the others fall.' : 'Catch the yarn that fits the rule at the top; let the others fall.') + '</p>' +
    '<div class="rg-opts"><label><input type="checkbox" id="optsh"' + (shapesOn() ? " checked" : "") + '> Letters on yarn</label></div>' + keyHTML() +
    '<div class="mrow"><button class="btn" id="quit">Game menu</button><a class="btn" href="index.html" id="back2" aria-label="Back to the Arcade"><span aria-hidden="true">‹ </span>Arcade</a></div></div>';
}
/* taps: on the title screen anywhere starts; in a game only the control zone (or Space) launches, never pauses or quits */
function tapAt(i){
  R.unlock();
  if (state === "title") return;   /* the start card's Start button starts a game */
  if (state !== "play" || paused || !G) return;
  if (!i.zone && !i.mouse && !i.key) return;
  if (G.sub === "intro" || G.sub === "serve") launch();
}
/* lifting the thumb after steering also launches a waiting ball (not the round's rule card, which needs a real tap) */
function releaseAt(i){ if (state === "play" && !paused && G && G.sub === "serve" && i.zone && G.t > .35) launch(); }
function tap(){ tapAt({tap: true, zone: true, key: true}); }
/* play tokens (Dec 2026, shared/prizes.js): a Just for fun run costs 1 token, charged here as the run starts (and again on
   Play again); Color rules is free. With no token left, the out-of-tokens screen. Without prizes.js nothing is charged. */
function PZ(){ var Z = root.ICAPrizes; return Z && Z.useToken ? Z : null; }
function tokLine(){ var Z = PZ(); return Z ? Z.tokenLine() : ""; }
function charge(){ var Z = PZ(); if (!Z || Z.useToken("colorplay")) return true; outOfTokens(); return false; }
function outOfTokens(){
  var Z = PZ(); state = "title"; paused = false; G = null; AFX.musicStop(); duck(false); R.play(false); R.session.off();
  var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("cab").hidden = true; document.getElementById("panel").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("res").innerHTML = Z.outHTML({game: "Dye Shed: Just for fun", base: "../", learn: [{id: "tk-learn", label: "Play Color rules (free)"}]});
  R.sfx("tick"); window.scrollTo(0, 0); var h = document.getElementById("tk-out-h"); if (h) h.focus({preventScroll: true});
}
function start(){
  R.unlock();
  if (kindOf() === "play" && !charge()) return;
  R.sfx("start"); state = "play"; paused = false; inp.active = true; var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false;
  panelPlay(); newGame(); R.play(true); music(); R.session.on(); cv.focus({preventScroll: true}); screen.fit(); sizeCrt(); window.scrollTo(0, 0);
}
function toTitle(){ state = "title"; paused = false; G = null; AFX.musicStop(); duck(false); R.play(false); var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; } document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false; panelTitle(); screen.fit(); sizeCrt(); }
function sndBtns(){
  var on = AFX.soundOn(), mu = AFX.musicOn();
  return '<button class="iconbtn" id="snd" aria-pressed="' + on + '" aria-label="Sound effects" title="Sound ' + (on ? "on" : "off") + '"><span aria-hidden="true">' + (on ? "🔊" : "🔇") + '</span></button>' +
    '<button class="iconbtn' + (mu ? "" : " off") + '" id="mus" aria-pressed="' + mu + '" aria-label="Music" title="Music ' + (mu ? "on" : "off") + '"><span aria-hidden="true">♪</span></button>';
}
function syncSnd(){ var s = document.getElementById("sndw"); if (s) s.innerHTML = sndBtns(); }
/* the letter key, with a small swatch of each color next to its letter (S, B and C look alike in small type) */
function keyHTML(){ return '<p class="rg-key" aria-label="Letter key">' + KEY.map(function(k){ return '<span><i aria-hidden="true" style="display:inline-block;width:.75em;height:.75em;margin-right:.25em;vertical-align:-.05em;border:1px solid currentColor;background:' + CORE.hsl(k[2], 88, 52) + '"></i><b>' + k[0] + '</b> ' + k[1] + '</span>'; }).join("") + '</p>'; }
var KINDS = [["rules", "Color rules", "Each round has a color rule from Visual Design, like “Catch the warm colors.”"], ["play", "Just for fun", "No rules to learn: catch the yarn that matches the dye pot."]];
var startCard = null;
function panelTitle(){
  var m = modeOf(), row = MODES.filter(function(x){ return x[0] === m; })[0], best = bestNow(), kd = kindOf(), play = kd === "play";
  document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML =
    '<div><h2 id="kd-l">Game type</h2></div><div class="segs" role="group" aria-labelledby="kd-l">' + KINDS.map(function(x){ return '<button type="button" data-ckind="' + x[0] + '" aria-pressed="' + (x[0] === kd) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" id="kdh" aria-live="polite">' + esc(KINDS[play ? 1 : 0][2]) + '</p>' +
    '<div><h2 id="md-l">Mode</h2></div><div class="segs" role="group" aria-labelledby="md-l">' + MODES.map(function(x){ return '<button type="button" data-cmode="' + x[0] + '" aria-pressed="' + (x[0] === m) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" id="mdh" aria-live="polite">' + esc(m === "relaxed" && !play ? RULES_NORMAL : row[2]) + '</p>' +
    '<div class="rg-best" id="best"><span>MUGI’S BEST <b>' + AFX.num(AFX.mugiScore(store(), boardOf(m, play))) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    (play ? tokLine() : '') + '<div class="rg-go"><button class="btn primary" id="start">START <span aria-hidden="true">▶</span></button></div>' +
    (play ? '<p class="intro">Each round shows one color in the dye pot at the top. Bounce the seed (your ball) into the yarn on the racks. Each one it hits drops a yarn ball. <b>Catch</b> the yarn of the <b>same color</b> in the chick’s basket and <b>let the others fall</b>.</p>' :
    '<p class="intro">Each round has a rule, like <b>“Catch the warm colors.”</b> Bounce the seed (your ball) into the yarn on the racks. Each one it hits drops a yarn ball. <b>Catch</b> the yarn that fits the rule and <b>let the others fall</b>. Catch a wrong one and Mugi tells you why.</p>') +
    '<div class="rg-opts"><label><input type="checkbox" id="optsh"' + (shapesOn() ? " checked" : "") + '> Letters on yarn (a letter for each color family)</label>' +
    R.crtOpt(crtOn()) + '</div>' + keyHTML() +
    '<p class="rg-keys"><b>Phone:</b> Slide your thumb in the <b>lower part</b> of the screen to steer (the chick stays above your thumb). Tap there to launch. Taps higher up do nothing.</p>' +
    '<p class="rg-keys"><b>Mouse:</b> Move to steer, and click to launch.</p>' +
    '<p class="rg-keys"><b>Keys:</b> Use the arrow keys or <kbd>A</kbd> <kbd>D</kbd> to steer, <kbd>Space</kbd> to launch and <kbd>P</kbd> to pause. The seed also launches by itself after a countdown.</p>';
  if (startCard) startCard.refresh();
}
function panelPlay(){
  document.getElementById("pz").hidden = false; document.getElementById("pz").innerHTML = PAUSE_SVG;
  /* while playing the panel is folded away (retro.css, play mode); help and Quit live in the pause menu */
  document.getElementById("panel").innerHTML = '<p class="rg-note" id="note" aria-hidden="true"></p>';
}
/* scanlines are off in contrast rounds, so the background is judged as it really is */
function sizeCrt(){ var c = scr && scr.querySelector(".crt"); if (!c) return;
  scr.classList.toggle("crt-on", crtOn() && !(state === "play" && G && G.rule && G.rule.kind === "contrast")); }

/* ---------- results: score, what you caught for each rule, what you learned ---------- */
function results(){
  state = "res"; paused = false; AFX.musicStop(); duck(false); R.session.off(); R.play(false);
  var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  var st = store(), key = boardOf(G.mode, G.play), prev = AFX.top(st, key), isBest = G.score > 0 && (prev == null || G.score > prev), first = prev == null && G.score > 0;
  var entry = G.score > 0 ? AFX.add(st, key, G.score) : null; ICA.save();
  /* the grade: right capsules caught, against every right capsule plus every wrong one caught */
  var grade = AFX.grade(G.caught, G.targets + G.wrong, 10), cleared = G.log.filter(function(x){ return x.cleared; }).length;
  if (isBest) sfx("best");   /* the game-over or stage-clear jingle has just played */
  var mood = (isBest && !first) || grade === "S" || grade === "A" ? "yay" : grade === "B" ? "hello" : "think";
  var line = first ? "First score saved! Play again to beat it." : isBest ? "New best! Your eye for color keeps getting better." : grade === "S" ? "Every yarn ball right. You know your colors!" : grade === "A" ? "Great eye for color!" : grade === "B" ? (G.play ? "Solid run! Watch the dye pot at the top." : "Solid run! The notes above can help you score higher.") : (G.play ? "Not bad! Go again and beat it." : "Not bad! Check the notes above, then go again.");
  /* notes: topics with slips first, then the rest in the order played; one note per lesson, at most four */
  var order = [], seenG = {};
  G.log.filter(function(x){ return x.wrong || x.missed || !x.cleared; }).concat(G.log).forEach(function(x){ if (!seenG[x.group]){ seenG[x.group] = 1; order.push(x.group); } });
  if (shapesOn()) order.push("cvd");
  var byLesson = [], idx = {};
  order.forEach(function(k){ var L = CORE.LEARN[k]; if (!L) return; if (idx[L.l] == null){ idx[L.l] = byLesson.length; byLesson.push({l: L.l, lt: L.lt, t: [L.t]}); } else byLesson[idx[L.l]].t.push(L.t); });
  var notes = byLesson.slice(0, 4).map(function(L){ return '<li>' + ratioHTML(L.t.join(" ")) + ' <a href="../quests/index.html#' + L.l + '">' + esc(L.lt) + '</a></li>'; }).join("");
  var rules = G.log.map(function(x){
    var sw = x.icon ? '<span class="sw" style="background:' + (x.icon === "sun" ? "#ffd65c" : "#8fc1ea") + '" aria-hidden="true"></span>' : '<span class="sw" style="background:' + x.sw + ';color:' + inkOn(x.sw || "#fff") + '" aria-hidden="true">' + (shapesOn() ? esc(x.mark) : "") + '</span>';
    var res = '<span class="' + (x.cleared ? "ok" : "no") + '">' + (x.caught === x.targets && !x.wrong ? '<span aria-hidden="true">✓ </span>' : "") + 'caught ' + x.caught + ' of ' + x.targets + (x.wrong ? ' · ' + x.wrong + ' wrong' : '') + '</span>';
    return '<div class="rg-rule">' + sw + '<span>' + ratioHTML(x.text) + '</span>' + res + '</div>'; }).join("");
  var rows = AFX.board(st, key).slice(0, 4), base = "../";
  var board = '<div class="rg-board" aria-label="Top five"><h3>DYE SHED · ' + (G.play ? 'JUST FOR FUN · ' : '') + modeName(G.mode).toUpperCase() + ' · TOP 5</h3>' +
    AFX.boardRows(st, key, entry, base) + '</div>';
  var label = (G.play ? "JUST FOR FUN · " : "") + (G.mode === "endless" ? "ENDLESS · " + cleared + " ROUNDS" : modeName(G.mode).toUpperCase());
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh"><h2 class="rt" id="rh">DYE SHED · ' + esc(label) + '</h2><div class="endl' + (G.end === "STAGE CLEAR!" ? '' : ' out') + '">' + esc(G.end) + '</div>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow"><div class="grade"><span class="sr-only">Grade </span>' + grade + (grade === "S" ? '<span class="sr-only">, the top grade</span>' : '') + '</div><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>caught ' + G.caught + ' of ' + G.targets + ' right ones · ' + G.wrong + (G.wrong === 1 ? ' wrong catch' : ' wrong catches') + '</div></div>' +
    '<div class="rg-rules"><h3>' + (G.play ? 'YOUR ROUNDS' : 'YOUR RULES') + '</h3>' + rules + '</div>' +
    (G.play ? '' : '<div class="rg-learn"><h3>WHAT YOU LEARNED</h3><ul>' + notes + '</ul></div>') +
    board +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt=""><p><b>Mugi:</b> ' + esc(AFX.mugiSay(st, key, G.score, line)) + '</p></div>' +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. " + (G.end === "GAME OVER" ? "Game over." : G.end === "TIME UP!" ? "Time’s up." : "Stage clear!") + " Score " + G.score + ". You caught " + G.caught + " of " + G.targets + " right yarn balls and " + G.wrong + (G.wrong === 1 ? " wrong one." : " wrong ones."));
  var a = document.getElementById("again"); if (a) a.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
/* a quit dialog, as in the Arcade: only when a game is in progress */
function confirmQuit(then){
  if (state !== "play" || !G || G.sub === "end"){ then(); return; }
  setPaused(true);
  var d = document.createElement("dialog"); d.className = "rg-dlg"; d.setAttribute("aria-labelledby", "qdt");
  d.innerHTML = '<h2 id="qdt">Quit Dye Shed?</h2><p>Your score for this game won’t be saved.</p><div class="row"><button class="btn" value="stay" autofocus>Keep playing</button><button class="btn primary" value="quit">Quit</button></div>';
  document.body.appendChild(d);
  d.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) d.close(b.value); });
  d.addEventListener("close", function(){ var v = d.returnValue; d.parentNode.removeChild(d); if (v === "quit"){ AFX.musicStop(); duck(false); R.session.off(); then(); } else { cv.focus({preventScroll: true}); } });
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}

function mount(){
  app = document.getElementById("app");
  app.innerHTML = '<div class="rg-bar"><a class="btn small bk" href="index.html" id="back"><span aria-hidden="true">‹ </span>Arcade</a><span class="gt">DYE SHED</span>' +
    '<button class="iconbtn" id="pz" aria-label="Pause" aria-pressed="false" hidden>' + PAUSE_SVG + '</button><span id="sndw" style="display:contents">' + sndBtns() + '</span></div>' + R.session.card("../") +
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="0" role="img" aria-label="Dye Shed game screen. The target for each round is read out. Bounce the seed into the yarn, catch the yarn balls that fit and let the others fall. Use the arrow keys to move and Space to launch." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div><div class="rg-menu" id="menu" hidden></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p>' +
    '<section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = document.getElementById("cv"); scr = document.getElementById("scr"); live = document.getElementById("live");
  var cab = document.getElementById("cab");
  thumb = R.Pad(scr, cv, "Slide here to steer");
  screen = R.Screen(cv, W, VH, {box: scr, thumb: 120, overlays: [scr.querySelector(".crt")], onFit: function(){ thumb.fit(); },
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});
  g = screen.ctx; sprites(); if (root.ChickPix) ChickPix.use(g);
  /* the control zone starts a little above the basket's row of play (screen y 144 of the 256-pixel view): the yarn and the field above never take a touch */
  inp = R.Input(scr, screen, {zone: 144 / VH, onTap: tapAt, onRelease: releaseAt, onKey: function(k){
    var ae = document.activeElement, own = !ae || ae === document.body || ae === cv || (state === "title" && !/^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY|DIALOG)$/.test(ae.tagName));
    if (k === " " || k === "Spacebar" || (k === "Enter" && own)){ if (document.activeElement && document.activeElement.tagName === "BUTTON" && document.activeElement !== cv) return false; tap(); return true; }
    if ((k === "p" || k === "P" || k === "Escape") && state === "play"){ setPaused(!paused); return true; }
    return false; }});
  startCard = R.StartCard(scr, cv, {
    groups: function(){ return [
      {label: "Game type", opts: KINDS.map(function(x){ return [x[0], x[1]]; }), cur: kindOf(), set: function(k){ setKind(k); panelTitle(); }},
      {label: "Mode", opts: MODES.map(function(x){ return [x[0], x[1]]; }), cur: modeOf(), set: function(m){ setMode(m); panelTitle(); }}]; },
    hint: function(){ var m = modeOf(), play = kindOf() === "play"; return m === "relaxed" && !play ? RULES_NORMAL : MODES.filter(function(x){ return x[0] === m; })[0][2]; },
    note: function(){ var b = bestNow(); return b != null ? "Your best: " + AFX.num(b) : ""; },
    start: function(){ start(); }});
  loop = R.Loop(step, function(t){ draw(t); screen.present(); startCard.frame(state === "title"); if (state === "play" && G) thumb.set((G.padX + G.padW / 2) / W); }); loop.start();
  /* color.html#play (or ?play) opens on Just for fun, #rules on Color rules; with neither, Just for fun (the hub's "Just for fun" cards link #play, its "Play and learn" cards #rules; the
     link always wins over the last choice) */
  function fromHash(){ var h = location.hash + "&" + location.search.replace(/^\?/, "&"); if (/(^#|[?&])play\b/.test(h)) setKind("play"); else if (/(^#|[?&])rules\b/.test(h)) setKind("rules"); else setKind("play"); }
  fromHash(); root.addEventListener("hashchange", function(){ if (state === "title"){ fromHash(); panelTitle(); } });
  panelTitle(); sizeCrt();
  root.addEventListener("resize", sizeCrt); if (root.ResizeObserver) new ResizeObserver(sizeCrt).observe(scr);
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ setPaused(true); loop.stop(); } else loop.start(); });
  root.addEventListener("blur", function(){ if (state === "play") setPaused(true); });
  ICA.onSheet = function(open){ if (open && state === "play") setPaused(true); };
  ICA.onSettings = function(k){ if (k === "sound" || k === "vol"){ syncSnd(); AFX.applyVolume(); if (!AFX.soundOn()) AFX.musicStop(); } };
  app.addEventListener("click", function(e){
    var t;
    if ((t = e.target.closest("[data-ckind]"))){ setKind(t.getAttribute("data-ckind")); R.sfx("tick"); panelTitle(); var kb = app.querySelector('[data-ckind="' + kindOf() + '"]'); if (kb) kb.focus(); return; }
    if ((t = e.target.closest("[data-cmode]"))){ setMode(t.getAttribute("data-cmode")); R.sfx("tick");
      ICA.$$("[data-cmode]").forEach(function(x){ x.setAttribute("aria-pressed", String(x === t)); }); panelTitle(); var nb = app.querySelector('[data-cmode="' + modeOf() + '"]'); if (nb) nb.focus(); return; }
    if (e.target.closest("#start")){ start(); return; }
    if (e.target.closest("#again")){ start(); return; }
    if (e.target.closest("#tk-learn")){ setKind("rules"); R.sfx("tick"); toTitle(); var sb = document.getElementById("start"); if (sb) sb.focus({preventScroll: true}); return; }
    if (e.target.closest("[data-tk-buy]")){ var Z = PZ(); if (Z && Z.buyTokens()){ R.sfx("start"); toTitle(); var sb2 = document.getElementById("start"); if (sb2) sb2.focus({preventScroll: true}); } return; }
    if (e.target.closest("#quit")){ confirmQuit(toTitle); return; }
    if (e.target.closest("#pz")){ setPaused(!paused); return; }
    if (e.target.closest("#resume")){ setPaused(false); return; }
    if (e.target.closest("#snd")){ R.setSound(!AFX.soundOn()); syncSnd(); R.sfx("tick"); if (AFX.soundOn() && state === "play" && !paused) music(); return; }
    if (e.target.closest("#mus")){ R.setMusic(!AFX.musicOn()); syncSnd(); if (AFX.musicOn() && state === "play" && !paused) music(); return; }
    if ((t = e.target.closest("[data-brk]"))){ R.session.reset(); var bc = t.closest(".brk"); bc.parentNode.removeChild(bc); return; }
    if ((t = e.target.closest("#back, #back2"))){ if (state === "play" && G && G.sub !== "end"){ e.preventDefault(); confirmQuit(function(){ location.href = "index.html"; }); } }
  });
  app.addEventListener("change", function(e){
    if (e.target.id === "optsh"){ cfg().shapes = e.target.checked; ICA.save(); if (G) G.banner = null; }
    if (e.target.id === "optcrt"){ cfg().crt = e.target.checked; ICA.save(); sizeCrt(); }
  });
}

/* the game's own tune: C major, 140 bpm, bouncy (an original melody, made with ChipMusic like the other Arcade tunes) */
if (root.ChipMusic && root.ChipMusic.add) root.ChipMusic.add("prism", {bpm: 140, prog: ["C", "Am", "F", "G", "C", "Am", "Dm", "G"], blip: true, leadLen: .7,
  lead: [[72,1],[76,1],[79,1],[84,1],[83,2],[79,2], [81,1],[0,1],[76,1],[81,1],[84,2],[81,2], [77,1],[81,1],[84,1],[81,1],[79,2],[77,2], [79,2],[74,1],[71,1],[74,4],
         [76,1],[79,1],[84,1],[88,1],[86,2],[84,2], [81,1],[84,1],[88,1],[84,1],[81,2],[76,2], [77,1],[81,1],[86,1],[81,1],[77,2],[74,2], [79,2],[83,2],[86,4]],
  bass: [[0,0],[3,12],[4,0],[6,7],[8,0],[11,12],[12,0],[14,7]], k: [0,8,10], s: [4,12]});
/* the owner's mix of it (dev/music/bgm-mixer.html, 11 Dec 2026): tempo 100%, melody, arpeggio and hats off, the rest at full */
if (root.ChipMusic && root.ChipMusic.add && root.ChipMusic.subdue) root.ChipMusic.add("prism-mix", {from: "prism", tempoMul: 1,
  mix: {lead: 0, harm: 1, arp: 0, bass: 1, sub: 1, kick: 1, snare: 1, hats: 0, fx: 1}});

root.ColorMatch = {mount: mount, CORE: CORE, TUNE: TUNE,
  /* for tests (tools/check_arcade.py): the live game state */
  _g: function(){ return G; }, _sfx: sfx, _kind: function(k){ setKind(k); if (state === "title") panelTitle(); }, _state: function(){ return state; }, _tap: function(){ tap(); },
  /* runs the game without drawing, as fast as it goes, with bot(G) called every step (the play-test in tools/) */
  _spawn: function(target){ var b = G.bricks.filter(function(x){ return x.st !== 2 && x.target === target; })[0] || G.bricks[0]; hit(b); var c = CAPS.filter(function(x){ return x.on; }).pop(); c.x = G.padX + G.padW / 2 - CW / 2; c.y = PY - CH - 4; return c; },
  _run: function(secs, bot){ var n = Math.round(secs * 120); for (var k = 0; k < n && state === "play"; k++){ if (bot) bot(G, 1 / 120); step(1 / 120); } return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);

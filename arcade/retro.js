/* IT CHICK Academy · Retro arcade shell (Dec 2026). Shared by the retro games in the Arcade (Color Match first).
   What it gives a game:
     Retro.Screen   a low-res canvas (e.g. 160 x 240) scaled up by whole device pixels, so every pixel stays crisp
     Retro.text     a small bitmap font drawn in code (5 x 7 capitals, lowercase with descenders), cached per string
     Retro.sprite   pixel sprites from strings, one character per pixel; Retro.mugi() and Retro.chick() reuse ChickPix
     Retro.sfx      chiptune effects made with the Web Audio API through ArcadeFX (same switch and volume as the Arcade)
     Retro.Input    drag or slide (touch), mouse, and keys (arrows or A/D, Space, P); a tap is a launch
     Retro.Loop     one requestAnimationFrame loop with a fixed time step; it stops when the tab is hidden
     Retro.session  the Arcade's play timer for the "take a break?" card (same sessionStorage key as arcade/index.html)
   Nothing here allocates per frame except the text cache, which only grows when a new string appears. */
(function(root){
"use strict";
var R = {};
var MQ = root.matchMedia ? root.matchMedia("(prefers-reduced-motion: reduce)") : null;
R.reduced = function(){ return !!(MQ && MQ.matches); };

/* ---------- palette: Chick Code's colors (shared/chickpix.js), plus a few for the arcade screen ---------- */
R.PAL = {ink:"#3b2419", night:"#2b1a12", night2:"#22140e", dot:"#3f2a1f", wood:"#8c5c3e", wood2:"#a8744f", woodDk:"#6e4630",
  gold:"#ffd65c", gold2:"#ecaa3e", orange:"#f28434", pink:"#f6968c", cream:"#fffcf0", paper:"#f6ead2", paper2:"#e2cfae",
  stone:"#8d8079", stone2:"#6f635d", stone3:"#a99d95", teal:"#7cc4c2", sage:"#a3c79a", red:"#e0583a"};

/* ---------- bitmap font ----------
   Capitals and digits are 7 rows tall; lowercase has a 5-row x-height and 2-row descenders (9 rows in all).
   Each glyph is rows joined by "/", "#" = ink. Widths vary (i is 1 pixel, m is 5), with 1 pixel between letters. */
var F = {
A:".###./#...#/#...#/#####/#...#/#...#/#...#", B:"####./#...#/#...#/####./#...#/#...#/####.", C:".###./#...#/#..../#..../#..../#...#/.###.",
D:"####./#...#/#...#/#...#/#...#/#...#/####.", E:"#####/#..../#..../####./#..../#..../#####", F:"#####/#..../#..../####./#..../#..../#....",
G:".###./#...#/#..../#.###/#...#/#...#/.####", H:"#...#/#...#/#...#/#####/#...#/#...#/#...#", I:"###/.#./.#./.#./.#./.#./###",
J:"..###/...#./...#./...#./#..#./#..#./.##..", K:"#...#/#..#./#.#../##.../#.#../#..#./#...#", L:"#..../#..../#..../#..../#..../#..../#####",
M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#", N:"#...#/#...#/##..#/#.#.#/#..##/#...#/#...#", O:".###./#...#/#...#/#...#/#...#/#...#/.###.",
P:"####./#...#/#...#/####./#..../#..../#....", Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#", R:"####./#...#/#...#/####./#.#../#..#./#...#",
S:".####/#..../#..../.###./....#/....#/####.", T:"#####/..#../..#../..#../..#../..#../..#..", U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",
V:"#...#/#...#/#...#/#...#/#...#/.#.#./..#..", W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.", X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",
Y:"#...#/#...#/.#.#./..#../..#../..#../..#..", Z:"#####/....#/...#./..#../.#.../#..../#####",
"0":".###./#...#/#..##/#.#.#/##..#/#...#/.###.", "1":"..#../.##../..#../..#../..#../..#../.###.", "2":".###./#...#/....#/...#./..#../.#.../#####",
"3":"####./....#/....#/.###./....#/....#/####.", "4":"...#./..##./.#.#./#..#./#####/...#./...#.", "5":"#####/#..../####./....#/....#/#...#/.###.",
"6":".###./#..../#..../####./#...#/#...#/.###.", "7":"#####/....#/...#./..#../.#.../.#.../.#...", "8":".###./#...#/#...#/.###./#...#/#...#/.###.",
"9":".###./#...#/#...#/.####/....#/....#/.###.",
a:"...../...../.###./....#/.####/#...#/.####", b:"#..../#..../####./#...#/#...#/#...#/####.", c:"...../...../.###./#..../#..../#..../.###.",
d:"....#/....#/.####/#...#/#...#/#...#/.####", e:"...../...../.###./#...#/#####/#..../.###.", f:"..##/.#../####/.#../.#../.#../.#..",
g:"...../...../.####/#...#/#...#/#...#/.####/....#/.###.", h:"#..../#..../####./#...#/#...#/#...#/#...#", i:"#/./#/#/#/#/#",
j:"..#/.../..#/..#/..#/..#/..#/..#/##.", k:"#.../#.../#..#/#.#./##../#.#./#..#", l:"#./#./#./#./#./#./.#",
m:"...../...../##.#./#.#.#/#.#.#/#.#.#/#.#.#", n:"...../...../####./#...#/#...#/#...#/#...#", o:"...../...../.###./#...#/#...#/#...#/.###.",
p:"...../...../####./#...#/#...#/#...#/####./#..../#....", q:"...../...../.####/#...#/#...#/#...#/.####/....#/....#",
r:"..../..../#.##/##../#.../#.../#...", s:"...../...../.####/#..../.###./....#/####.", t:".#../.#../####/.#../.#../.#../..##",
u:"...../...../#...#/#...#/#...#/#...#/.####", v:"...../...../#...#/#...#/#...#/.#.#./..#..", w:"...../...../#...#/#...#/#.#.#/#.#.#/.#.#.",
x:"...../...../#...#/.#.#./..#../.#.#./#...#", y:"...../...../#...#/#...#/#...#/#...#/.####/....#/.###.", z:"...../...../#####/...#./..#../.#.../#####",
" ":"../../../../../../..", ".":"././././././#", ",":"../../../../../.#/.#/#.", ":":"./#/./././#/.", ";":"../.#/../../../.#/#.",
"!":"#/#/#/#/#/./#", "?":".###./#...#/....#/...#./..#../...../..#..", "-":".../.../.../###/.../.../...", "+":"...../..#../..#../#####/..#../..#../.....",
"/":"....#/...#./...#./..#../.#.../.#.../#....", "(":".#/#./#./#./#./#./.#", ")":"#./.#/.#/.#/.#/.#/#.", "'":"#/#/./././././", "\"":"#.#/#.#/.../.../.../.../...",
"<":"...#/..#./.#../#.../.#../..#./...#", ">":"#.../.#../..#./...#/..#./.#../#...", "=":"..../..../####/..../####/..../....",
"*":"...../#.#.#/.###./#####/.###./#.#.#/.....", "%":"##..#/##.#./...#./..#../.#.../.#.##/#..##", "#":".#.#./#####/.#.#./.#.#./#####/.#.#./.....",
"×":"...../...../#...#/.#.#./..#../.#.#./#...#", "°":".#./#.#/.#./.../.../.../...",
/* icons, picked with characters nobody types: ♥ heart, ● ball, ✓ tick, ✗ cross, ★ star, ▶ play, ◀ back, ⏸ pause */
"♥":".#.#./#####/#####/.###./..#../...../.....", "●":"...../.###./#####/#####/#####/.###./.....", "✓":"...../....#/...##/#.##./###../.#.../.....",
"✗":"...../#...#/.#.#./..#../.#.#./#...#/.....", "★":"..#../..#../#####/.###./.#.#./#...#/.....", "▶":"#..../##.../###../####./###../##.../#....",
"◀":"....#/...##/..###/.####/..###/...##/....#", "⏸":"...../##.##/##.##/##.##/##.##/##.##/....."
};
var ALIAS = {"’":"'", "‘":"'", "“":"\"", "”":"\"", "–":"-", "—":"-", "…":"...", "·":".", "→":">", "←":"<", " ":" "};
var GL = {};
(function(){ for (var ch in F){ var rows = F[ch].split("/"), px = [];
  for (var y = 0; y < rows.length; y++) for (var x = 0; x < rows[y].length; x++) if (rows[y][x] === "#") px.push(x, y);
  GL[ch] = {w: rows[0].length, px: px}; } })();
R.LINE = 10;   /* line height at scale 1: 7 rows, 2 for descenders, 1 gap */
function glyph(ch){ return GL[ch] || GL[ch.toUpperCase()] || GL["?"]; }
function norm(s){ s = String(s); var o = ""; for (var i = 0; i < s.length; i++){ var c = s[i]; o += ALIAS[c] != null ? ALIAS[c] : c; } return o; }
R.measure = function(s, scale){ s = norm(s); var w = 0; for (var i = 0; i < s.length; i++) w += glyph(s[i]).w + 1; return Math.max(0, w - 1) * (scale || 1); };
/* each (string, color, scale, shadow) is drawn once to a small canvas, then copied; the cache is cleared when it grows large */
var TC = {}, TCn = 0;
function textCanvas(s, color, scale, shadow){
  var k = s + "\u0001" + color + "\u0001" + scale + "\u0001" + (shadow || ""), c = TC[k]; if (c) return c;
  if (TCn > 400){ TC = {}; TCn = 0; }
  var t = norm(s), sh = shadow ? 1 : 0, w = R.measure(t, 1) + sh, h = 9 + sh;
  c = document.createElement("canvas"); c.width = Math.max(1, w * scale); c.height = h * scale; var g = c.getContext("2d");
  function ink(col, ox, oy){ g.fillStyle = col; var x = 0; for (var i = 0; i < t.length; i++){ var G = glyph(t[i]); for (var j = 0; j < G.px.length; j += 2) g.fillRect((x + G.px[j] + ox) * scale, (G.px[j + 1] + oy) * scale, scale, scale); x += G.w + 1; } }
  if (shadow) ink(shadow, 1, 1); ink(color, 0, 0);
  TC[k] = c; TCn++; return c;
}
/* Retro.text(ctx, "Hello", x, y, color, {align:"left"|"center"|"right", scale:1, shadow:"#000"}); y is the top of the capitals */
R.text = function(g, s, x, y, color, o){
  if (s == null || s === "") return 0; o = o || {}; var sc = o.scale || 1, c = textCanvas(String(s), color || "#fff", sc, o.shadow);
  var w = c.width; x = Math.round(o.align === "center" ? x - (w - (o.shadow ? sc : 0)) / 2 : o.align === "right" ? x - w : x);
  g.drawImage(c, x, Math.round(y)); return w;
};
R.textCanvas = function(s, color, scale, shadow){ return textCanvas(String(s), color, scale || 1, shadow); };
/* splits text into lines that fit maxW pixels (memoized) */
var WC = {};
R.wrap = function(s, maxW, scale){
  var k = s + "\u0001" + maxW + "\u0001" + (scale || 1); if (WC[k]) return WC[k];
  var words = String(s).split(/\s+/), lines = [], cur = "";
  words.forEach(function(w){ var t = cur ? cur + " " + w : w; if (cur && R.measure(t, scale) > maxW){ lines.push(cur); cur = w; } else cur = t; });
  if (cur) lines.push(cur); return (WC[k] = lines);
};

/* ---------- sprites ---------- */
R.sprite = function(rows, pal){
  var c = document.createElement("canvas"); c.width = rows[0].length; c.height = rows.length; var g = c.getContext("2d");
  rows.forEach(function(r, y){ for (var x = 0; x < r.length; x++){ var col = pal[r[x]]; if (!col) continue; g.fillStyle = col; g.fillRect(x, y, 1, 1); } });
  return c;
};
/* Mugi and the IT Chick, exactly as Chick Code draws them (shared/chickpix.js) */
R.sprites = function(){ return root.ChickPix ? root.ChickPix.sprites() : {}; };

/* ---------- the screen: a low-res canvas, scaled by a whole number of device pixels ---------- */
R.Screen = function(canvas, w, h, opt){
  opt = opt || {}; var S = {canvas: canvas, w: w, h: h, scale: 1};
  canvas.width = w; canvas.height = h; var g = canvas.getContext("2d", {alpha: false}); g.imageSmoothingEnabled = false; S.ctx = g;
  S.fit = function(){
    var box = opt.box || canvas.parentNode, dpr = root.devicePixelRatio || 1;
    var aw = box.clientWidth, ah = Math.max(200, (opt.maxH ? opt.maxH() : root.innerHeight));
    var s = Math.max(1, Math.floor(Math.min(aw * dpr / w, ah * dpr / h)));
    if (s * w / dpr > aw + .5) s = Math.max(1, s - 1);
    S.scale = s / dpr; canvas.style.width = (w * s / dpr) + "px"; canvas.style.height = (h * s / dpr) + "px";
  };
  /* client (CSS px) point to screen pixels */
  S.toScreen = function(cx, cy){ var r = canvas.getBoundingClientRect(); return {x: (cx - r.left) * w / r.width, y: (cy - r.top) * h / r.height}; };
  var ro = root.ResizeObserver ? new ResizeObserver(function(){ S.fit(); }) : null;
  if (ro) ro.observe(opt.box || canvas.parentNode); root.addEventListener("resize", S.fit);
  S.fit(); return S;
};

/* ---------- input ---------- */
/* el: the element that takes drags (usually the stage around the canvas). Keys work while no dialog or text field has focus.
   state: left / right (held), dx (relative drag since the last read, in screen pixels), aimX (mouse position, screen px or null).
   o.onTap(), o.onKey(key) -> return true to swallow the key. */
R.Input = function(el, screen, o){
  var I = {left: false, right: false, dx: 0, aimX: null, active: true}, down = null;
  var SENS = 1.25;   /* a finger slide moves the paddle a little further than the finger, so a thumb never runs out of room */
  function sx(e){ return screen.toScreen(e.clientX, e.clientY).x; }
  el.addEventListener("pointerdown", function(e){
    if (!I.active) return; if (e.button > 0) return;
    down = {id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), last: e.clientX, moved: 0, mouse: e.pointerType === "mouse"};
    try { el.setPointerCapture(e.pointerId); } catch(x){}
    if (down.mouse) I.aimX = sx(e);
  });
  el.addEventListener("pointermove", function(e){
    if (!I.active) return;
    if (e.pointerType === "mouse"){ I.aimX = sx(e); if (down) down.moved += Math.abs(e.clientX - down.last); if (down) down.last = e.clientX; return; }
    if (!down || down.id !== e.pointerId) return;
    var r = screen.canvas.getBoundingClientRect(), d = e.clientX - down.last; down.last = e.clientX; down.moved += Math.abs(d);
    I.dx += d * screen.w / r.width * SENS; e.preventDefault();
  }, {passive: false});
  function up(e){ if (!down || down.id !== e.pointerId) return; var dn = down; down = null;
    var dist = Math.abs(e.clientX - dn.x) + Math.abs(e.clientY - dn.y);
    if (I.active && dist < 12 && performance.now() - dn.t < 450 && o.onTap) o.onTap(); }
  el.addEventListener("pointerup", up); el.addEventListener("pointercancel", function(){ down = null; });
  el.addEventListener("pointerleave", function(e){ if (e.pointerType === "mouse") I.aimX = null; });
  function typing(t){ return t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable); }
  function blocked(){ return !I.active || document.querySelector("dialog[open]") || document.getElementById("sheetbg"); }
  document.addEventListener("keydown", function(e){
    if (e.altKey || e.ctrlKey || e.metaKey || typing(e.target) || blocked()) return;
    var k = e.key;
    if (k === "ArrowLeft" || k === "a" || k === "A"){ I.left = true; I.aimX = null; e.preventDefault(); return; }
    if (k === "ArrowRight" || k === "d" || k === "D"){ I.right = true; I.aimX = null; e.preventDefault(); return; }
    if (o.onKey && o.onKey(k, e)) e.preventDefault();
  });
  document.addEventListener("keyup", function(e){
    var k = e.key;
    if (k === "ArrowLeft" || k === "a" || k === "A") I.left = false;
    if (k === "ArrowRight" || k === "d" || k === "D") I.right = false;
  });
  root.addEventListener("blur", function(){ I.left = I.right = false; down = null; });
  I.take = function(){ var d = I.dx; I.dx = 0; return d; };
  return I;
};

/* ---------- loop: one requestAnimationFrame, fixed 120 Hz steps, at most 0.1 s caught up after a stall ---------- */
R.Loop = function(step, draw){
  var L = {running: false}, raf = 0, last = 0, acc = 0, DT = 1 / 120;
  function frame(t){
    if (!L.running) return; raf = root.requestAnimationFrame(frame);
    var d = Math.min(.1, Math.max(0, (t - last) / 1000)); last = t; acc += d;
    while (acc >= DT){ step(DT); acc -= DT; }
    draw(t);
  }
  L.start = function(){ if (L.running) return; L.running = true; last = performance.now(); acc = 0; raf = root.requestAnimationFrame(frame); };
  L.stop = function(){ L.running = false; if (raf) root.cancelAnimationFrame(raf); raf = 0; };
  L.DT = DT; return L;
};

/* ---------- sound: ArcadeFX notes on the effects bus (Settings: sound switch, effects volume) ---------- */
var AFX = root.ArcadeFX;
function mf(n){ return 440 * Math.pow(2, (n - 69) / 12); }
R.mf = mf;
/* a major pentatonic run for good hits: each hit in a row climbs one step, so a streak plays a little tune */
var PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
var SFX = {
  launch: function(){ AFX.tone(mf(72), 0, .06, "square", .12, mf(84)); },
  paddle: function(){ AFX.tone(mf(60), 0, .05, "square", .1); },
  wall:   function(){ AFX.tone(mf(55), 0, .03, "triangle", .12); },
  pop:    function(k){ var n = 72 + PENTA[Math.min(PENTA.length - 1, k || 0)]; AFX.tone(mf(n), 0, .07, "square", .15); AFX.tone(mf(n + 12), .05, .12, "triangle", .14); AFX.noise(0, .05, .12, 5000); },
  stone:  function(){ AFX.tone(mf(48), 0, .06, "triangle", .14); AFX.noise(0, .07, .18, 900); },
  wrong:  function(){ AFX.tone(mf(58), 0, .12, "square", .12, mf(53)); AFX.tone(mf(52), .1, .2, "square", .1, mf(46)); },
  lose:   function(){ [67, 64, 60, 55].forEach(function(n, i){ AFX.tone(mf(n), i * .09, .1, "square", .13); }); },
  clear:  function(){ [72, 76, 79, 84].forEach(function(n, i){ AFX.tone(mf(n), i * .08, .1, "square", .15); }); AFX.tone(mf(88), .34, .35, "triangle", .2); AFX.tone(mf(91), .34, .35, "square", .06); },
  start:  function(){ AFX.tone(mf(84), 0, .08, "square", .14); AFX.tone(mf(91), .08, .16, "square", .14); },
  pause:  function(){ AFX.tone(mf(79), 0, .05, "square", .1); AFX.tone(mf(72), .06, .08, "square", .1); },
  tick:   function(){ AFX.tone(mf(96), 0, .03, "square", .08); }
};
R.sfx = function(kind, arg){ if (!AFX || !SFX[kind]) return; SFX[kind](arg); };
R.unlock = function(){ if (AFX && AFX.unlock) AFX.unlock(); };
/* the Arcade's sound settings: settings.sound (effects on/off), arcade.music (music on/off), volume sliders in Settings */
R.bindSettings = function(){
  if (!AFX || !root.ICA) return;
  AFX.soundOn = function(){ var s = ICA.load().settings.sound; return s ? s !== "off" : !(ICA.load().arcade.jp && ICA.load().arcade.jp.snd === false); };
  AFX.musicOn = function(){ return ICA.load().arcade.music !== false; };
  AFX.fxVol = function(){ return ICA.vol ? ICA.vol("fx") : 1; };
  AFX.musicVol = function(){ return ICA.vol ? ICA.vol("music") : 1; };
};
/* a zeroed slider comes back up when the player switches the sound on here (as in the Arcade) */
R.setSound = function(on){ var st = ICA.load().settings; st.vol = st.vol || {}; if (on && !+((st.vol.fx == null) ? 100 : st.vol.fx)) st.vol.fx = 100; st.sound = on ? "on" : "off"; if (st && ICA.load().arcade.jp) ICA.load().arcade.jp.snd = on; ICA.save(); if (!on && AFX) AFX.musicStop(); };
R.setMusic = function(on){ var st = ICA.load().settings; st.vol = st.vol || {}; if (on && !+((st.vol.music == null) ? 100 : st.vol.music)) st.vol.music = 100; ICA.load().arcade.music = on; ICA.save(); if (!on && AFX) AFX.musicStop(); };

/* ---------- the Arcade's play timer and "take a break?" card (same key and rules as arcade/index.html) ---------- */
var BRK = "itchick-arcade-session", brkMem = {t: 0, last: 0}, playFrom = 0;
function sessGet(){ try { var v = JSON.parse(sessionStorage.getItem(BRK) || "null"); if (v && typeof v.t === "number") return v; } catch(e){} return brkMem; }
function sessPut(v){ brkMem = v; try { sessionStorage.setItem(BRK, JSON.stringify(v)); } catch(e){} }
R.session = {
  on: function(){ if (!playFrom) playFrom = Date.now(); },
  off: function(){ if (!playFrom) return; var now = Date.now(), s = sessGet(); if (s.last && playFrom - s.last > 5 * 60000) s.t = 0; s.t += now - playFrom; s.last = now; playFrom = 0; sessPut(s); },
  card: function(base){ var s = sessGet(); if (s.t < 10 * 60000 || Date.now() - s.last > 5 * 60000) return "";
    return '<div class="brk" role="status"><img src="' + base + 'shared/mascot/pixel/mugi-px-hello.webp" alt=""><p><b>Nice session!</b> You’ve played for about ' + Math.round(s.t / 60000) + ' minutes. Take a break? Stretch, drink some water, rest your eyes.</p><button type="button" class="btn small" data-brk>Keep playing</button></div>'; },
  reset: function(){ var s = sessGet(); s.t = 0; sessPut(s); }
};

/* ---------- small helpers ---------- */
R.store = function(fn){ try { return fn(); } catch(e){ return null; } };
R.local = {get: function(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set: function(k, v){ try { localStorage.setItem(k, v); } catch(e){} }};
R.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
/* a seeded random number generator, so a round can be rebuilt (tests) */
R.rng = function(seed){ var s = (seed >>> 0) || 1; return function(){ s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

root.Retro = R;
})(window);

/* IT CHICK Academy · Retro arcade shell (Dec 2026). Shared by the retro games in the Arcade (Color Match first).
   What it gives a game:
     Retro.Screen   a low-res canvas (e.g. 160 x 240) shown as large as the space allows, every pixel kept crisp
     Retro.play     play mode: the page chrome folds away and the stage fills the phone (html.rg-playing in retro.css)
     Retro.Pad      the thumb strip under the screen on phones
     Retro.text     a small bitmap font drawn in code (5 x 7 capitals, lowercase with descenders), cached per string
     Retro.sprite   pixel sprites from strings, one character per pixel; Retro.mugi() and Retro.chick() reuse ChickPix
     Retro.sfx      chiptune effects made with the Web Audio API through ArcadeFX (same switch and volume as the Arcade)
     Retro.Input    a thumb sliding in the lower control zone (relative), mouse, and keys (arrows or A/D, Space, P);
                    touches in the field above do nothing, so a stray tap can't launch, pause or quit
     Retro.Loop     one requestAnimationFrame loop with a fixed time step; it stops when the tab is hidden
     Retro.StartCard the title screen's menu: START, the mode chosen, OPTIONS (an options screen for type, mode, course)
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
/* icons, picked with characters nobody types: ♥ heart, ● ball, ✓ tick, ✗ cross, ★ star, ▶ play, ◀ back, ⏸ pause, ▲ ▼ arrows, ▪ new line */
"♥":".#.#./#####/#####/.###./..#../...../.....", "●":"...../.###./#####/#####/#####/.###./.....", "✓":"...../....#/...##/#.##./###../.#.../.....",
"✗":"...../#...#/.#.#./..#../.#.#./#...#/.....", "★":"..#../..#../#####/.###./.#.#./#...#/.....", "▶":"#..../##.../###../####./###../##.../#....",
"◀":"....#/...##/..###/.####/..###/...##/....#", "⏸":"...../##.##/##.##/##.##/##.##/##.##/.....",
"▲":"...../..#../.###./#####/...../...../.....", "▼":"...../...../#####/.###./..#../...../.....",
/* code marks (Bug Hunt): underscore sits on the descender row */
"_":"...../...../...../...../...../...../...../#####", "[":"##/#./#./#./#./#./##", "]":"##/.#/.#/.#/.#/.#/##",
"{":".##/.#./.#./#../.#./.#./.##", "}":"##./.#./.#./..#/.#./.#./##.", "|":"#/#/#/#/#/#/#", "▪":"..../..../.##./.##./..../..../...."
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

/* ---------- play mode: while a game runs, the page becomes the game ----------
   Retro.play(true) sets html.rg-playing (retro.css): the site header, help text and panels hide, the bar slims down to
   pause and sound, the stage fills the rest of the screen, and the browser can't scroll, zoom or pull-to-refresh.
   Retro.play(false) gives the page back (it scrolls normally on the title and results screens). */
var SCREENS = [], tmBound = false;
R.REF = 256;   /* the title screen's height in game pixels, the same in every game (see S.fit) */
R.playing = function(){ return document.documentElement.classList.contains("rg-playing"); };
R.coarse = function(){ return !!(root.matchMedia && root.matchMedia("(pointer: coarse)").matches); };
R.play = function(on){
  document.documentElement.classList.toggle("rg-playing", !!on);
  if (!tmBound){ tmBound = true;
    /* belt and braces for browsers that ignore touch-action / overscroll-behavior (older iOS Safari) */
    document.addEventListener("touchmove", function(e){ if (R.playing() && !(e.target.closest && e.target.closest(".rg-menu"))) e.preventDefault(); }, {passive: false});
    document.addEventListener("contextmenu", function(e){ if (R.playing() && e.target.closest && e.target.closest(".rg-scr") && !e.target.closest(".rg-menu")) e.preventDefault(); });
  }
  if (on) root.scrollTo(0, 0);
  SCREENS.forEach(function(S){ S.fit(); });
};

/* ---------- the screen: a low-res canvas, shown as large as the space allows ----------
   The game draws on a small offscreen canvas (S.ctx, w x h). S.present() copies it to the visible canvas scaled up by a
   whole number k with no smoothing, so every pixel stays a crisp square. When the best fit is close to a whole number of
   device pixels it is used exactly; otherwise (a phone 5.15x wide, a laptop 3.6x tall) the canvas fills the space and
   the browser shrinks the k-times copy by less than one step, which keeps edges sharp without uneven pixel columns.
   opt: box (element to fit in), maxH() (height limit when not playing), thumb (CSS px kept free under the screen for a
   thumb on touch screens while playing), overlays (elements laid exactly over the canvas), onFit(S). */
R.Screen = function(canvas, w, h, opt){
  opt = opt || {}; var S = {canvas: canvas, w: w, h: h, scale: 1, k: 1};
  var lo = document.createElement("canvas"); lo.width = w; lo.height = h;
  var g = lo.getContext("2d", {alpha: false}); g.imageSmoothingEnabled = false; S.ctx = g; S.lo = lo;
  var out = canvas.getContext("2d", {alpha: false});
  S.fit = function(){
    var box = opt.box || canvas.parentNode, dpr = root.devicePixelRatio || 1, aw = box.clientWidth, ah;
    if (!aw) return;
    if (R.playing()){
      var th = R.coarse() && box.clientHeight > box.clientWidth * .9 ? (opt.thumb == null ? 120 : opt.thumb) : 0;
      ah = box.clientHeight - th; if (ah < h) ah = box.clientHeight;
    } else {
      ah = Math.max(200, opt.maxH ? opt.maxH() : root.innerHeight);
      /* the title menu's strip sits under the screen: leave room for it, but never push a 1x screen under 2x (that halves it) */
      if (R.below) ah = Math.max(ah - R.below, Math.min(ah, 2 * R.REF / dpr));
      /* but never so small it can't be read: at least 80% of the cabinet's width (a short phone scrolls a little instead) */
      ah = Math.max(ah, .8 * aw * R.REF / w);
    }
    /* owner, Dec 2026: every game opens at the SAME size. Off play mode, each screen is sized as if it were R.REF rows tall
       (the tallest title scene, Dye Shed's), so all are equally wide; a shorter scene is centered in that box and a taller
       one (Bug Hunt's extra garden on a tall phone) shows its top R.REF rows. */
    var play = R.playing(), hh = play ? h : R.REF;
    var fit = Math.min(aw * dpr / w, ah * dpr / hh), fl = Math.floor(fit);
    var s = fit < 2 || fit - fl < .12 ? Math.max(1, fl) : fit, k = Math.min(8, Math.max(1, Math.ceil(s - 1e-6)));
    if (canvas.width !== w * k || canvas.height !== h * k){ canvas.width = w * k; canvas.height = h * k; }
    S.k = k; S.scale = s / dpr;
    canvas.style.width = (w * s / dpr) + "px"; canvas.style.height = (h * s / dpr) + "px";
    if (opt.box){ opt.box.style.height = play ? "" : Math.round(R.REF * s / dpr + 6 + (R.below || 6)) + "px";   /* + the cabinet's padding (box-sizing: border-box) */ canvas.style.alignSelf = !play && h > R.REF ? "start" : ""; }
    (opt.overlays || []).forEach(function(o){ if (!o) return; o.style.left = canvas.offsetLeft + "px"; o.style.top = canvas.offsetTop + "px"; o.style.width = canvas.style.width; o.style.height = canvas.style.height; });
    S.present(); if (opt.onFit) opt.onFit(S);
  };
  S.present = function(){ out.imageSmoothingEnabled = false; out.drawImage(lo, 0, 0, w * S.k, h * S.k); };
  /* a game whose play screen is a different height from its title (Kana Keys: shorter, so it fits above a phone's keyboard) */
  S.resize = function(nh){ if (nh === h) return; h = nh; S.h = nh; lo.height = nh; g.imageSmoothingEnabled = false; S.fit(); };
  /* client (CSS px) point to screen pixels */
  S.toScreen = function(cx, cy){ var r = canvas.getBoundingClientRect(); return {x: (cx - r.left) * w / r.width, y: (cy - r.top) * h / r.height}; };
  var ro = root.ResizeObserver ? new ResizeObserver(function(){ S.fit(); }) : null;
  if (ro) ro.observe(opt.box || canvas.parentNode); root.addEventListener("resize", S.fit);
  SCREENS.push(S); S.fit(); return S;
};

/* ---------- the thumb pad: the strip under the screen on a phone, where the thumb slides ----------
   It only shows the way (a rail and a knob that follows the paddle); the stage itself takes the touches. */
R.Pad = function(stage, canvas, label){
  var el = document.createElement("div"); el.className = "rg-pad"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<span class="rail"></span><span class="knob"></span><span class="lbl"></span>';
  el.querySelector(".lbl").textContent = label || "Slide here to steer";
  stage.appendChild(el);
  var knob = el.querySelector(".knob"), rail = el.querySelector(".rail"), L = 0, Wd = 0, last = -1;
  return {el: el,
    fit: function(){ L = canvas.offsetLeft; Wd = canvas.offsetWidth; rail.style.left = L + "px"; rail.style.width = Wd + "px"; last = -1; },
    set: function(f){ var x = Math.round(L + f * Wd); if (x === last) return; last = x; knob.style.transform = "translateX(" + x + "px)"; }};
};

/* ---------- input ---------- */
/* el: the stage around the canvas. Keys work while no dialog or text field has focus.
   Touch: the CONTROL ZONE is everything below o.zone (a fraction of the canvas height, default .6) across the whole stage,
   including the thumb pad under the canvas. A finger that lands there steers by relative drag (the thumb never has to
   cover the paddle). A finger that lands higher up, in the field, does nothing at all.
   Mouse: the paddle follows the pointer anywhere over the stage.
   state: left / right (held), dx (relative drag since the last read, in screen pixels), aimX (mouse position, screen px or null).
   o.onTap(info), o.onRelease(info) (a drag that ends), info = {zone, mouse, key, tap, dur}; o.onKey(key) -> true swallows it. */
R.Input = function(el, screen, o){
  o = o || {};
  var I = {left: false, right: false, dx: 0, aimX: null, active: true, zone: o.zone == null ? .6 : o.zone}, down = null;
  var SENS = o.sens || 1.25;   /* a finger slide moves the paddle a little further than the finger, so a thumb never runs out of room */
  function sx(e){ return screen.toScreen(e.clientX, e.clientY).x; }
  I.inZone = function(cy){ var r = screen.canvas.getBoundingClientRect(); return cy >= r.top + r.height * I.zone; };
  function skip(e){ return e.target && e.target.closest && e.target.closest("button, a, input, select, textarea, label, .rg-menu"); }
  el.addEventListener("pointerdown", function(e){
    if (!I.active || e.button > 0 || skip(e)) return;
    var mouse = e.pointerType === "mouse";
    if (down && !down.mouse && !mouse) return;   /* first finger wins; a second one (a palm, the other thumb) is ignored */
    down = {id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), last: e.clientX, moved: 0, mouse: mouse, zone: mouse || I.inZone(e.clientY)};
    if (down.zone){ try { el.setPointerCapture(e.pointerId); } catch(x){} }
    if (mouse) I.aimX = sx(e);
  });
  el.addEventListener("pointermove", function(e){
    if (!I.active) return;
    if (e.pointerType === "mouse"){ I.aimX = sx(e); if (down){ down.moved += Math.abs(e.clientX - down.last); down.last = e.clientX; } return; }
    if (!down || down.id !== e.pointerId || !down.zone) return;
    var r = screen.canvas.getBoundingClientRect(), d = e.clientX - down.last; down.last = e.clientX; down.moved += Math.abs(d);
    I.dx += d * screen.w / r.width * SENS; e.preventDefault();
  }, {passive: false});
  function up(e){ if (!down || down.id !== e.pointerId) return; var dn = down; down = null; if (!I.active) return;
    var dist = Math.abs(e.clientX - dn.x) + Math.abs(e.clientY - dn.y), dur = performance.now() - dn.t;
    var info = {zone: dn.zone, mouse: dn.mouse, key: false, tap: dist < 12 && dur < 450, dur: dur};
    if (info.tap){ if (o.onTap) o.onTap(info); } else if (dn.zone && o.onRelease) o.onRelease(info); }
  el.addEventListener("pointerup", up); el.addEventListener("pointercancel", function(e){ if (down && down.id === e.pointerId) down = null; });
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
    return '<div class="brk" role="status"><img src="' + base + 'shared/mascot/pixel/mugi-px-hello.webp" alt=""><p><b>Nice run!</b> That’s about ' + Math.round(s.t / 60000) + ' minutes of play. Time for a break? Stretch, grab some water, rest your eyes.</p><button type="button" class="btn small" data-brk>Keep playing</button></div>'; },
  reset: function(){ var s = sessGet(); s.t = 0; sessPut(s); }
};

/* ---------- small helpers ---------- */
R.store = function(fn){ try { return fn(); } catch(e){ return null; } };
R.local = {get: function(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set: function(k, v){ try { localStorage.setItem(k, v); } catch(e){} }};
/* the CRT switch in every retro game's options: its label and a short hint under it (owner, Dec 2026: "Scanlines" was unclear) */
R.crtOpt = function(on){ return '<label><input type="checkbox" id="optcrt"' + (on ? " checked" : "") + '><span>Retro screen lines<span class="rg-sub">Adds thin lines, like an old TV.</span></span></label>'; };
R.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
/* a seeded random number generator, so a round can be rebuilt (tests) */
R.rng = function(seed){ var s = (seed >>> 0) || 1; return function(){ s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

/* Retro.StartCard (Dec 17 2026, owner): the title screen's menu, like a console game's. A slim strip on the bottom of the
   game screen holds a big START button, your best, the mode (type, course or deck) chosen, and OPTIONS. OPTIONS opens an
   options screen over the game screen: each choice with buttons, what the chosen mode means, and DONE. Tapping the game
   screen itself never starts a game.
   o = {groups: fn -> [{label, opts: [[value, name]], cur, set(value), select: true for a long list}],
        hint: fn -> what the chosen mode means, note: fn -> e.g. "Your best: 3,100", start: fn, label: "Start" or fn}
   The game calls card.frame(on) every frame (on = the title is showing), and card.refresh() when a choice changes. */
R.StartCard = function(scr, cv, o){
  var bar = document.createElement("div"), opt = document.createElement("div"), shown = null, open = false, key = "";
  bar.className = "rg-tmenu"; bar.hidden = true;
  opt.className = "rg-topts"; opt.hidden = true; opt.setAttribute("role", "dialog"); opt.setAttribute("aria-modal", "false"); opt.setAttribute("aria-labelledby", "rgt-h");
  scr.appendChild(bar); scr.appendChild(opt);
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
  function lab(){ return (typeof o.label === "function" ? o.label() : o.label) || "Start"; }
  function nameOf(gr){ var r = gr.opts.filter(function(x){ return x[0] === gr.cur; })[0]; return r ? r[1] : ""; }
  /* the short choices: on one line with a dot when they fit ("N5 · Normal"), else one per line, so OPTIONS stays beside them */
  function shortLine(names){
    /* packed into as few lines as fit ("N5 · See it" / "Time Attack"), never one name split across two */
    var lines = [];
    names.forEach(function(n){ var L = lines[lines.length - 1]; if (L && (L.join(" · ") + " · " + n).length <= 15) L.push(n); else lines.push([n]); });
    return lines.map(function(L){ return '<span class="rg-tl">' + L.map(function(n){ return '<span>' + esc(n) + '</span>'; }).join('<i aria-hidden="true"> · </i>') + '</span>'; }).join("");
  }
  function renderBar(){
    var gs = o.groups() || [], note = o.note ? o.note() : "";
    bar.innerHTML = (note ? '<p class="rg-tbest">' + esc(note) + '</p>' : '<p class="rg-tbest" aria-hidden="true">&nbsp;</p>') +   /* the line is kept, so START sits in the same place in every game */
      '<button type="button" class="rg-tgo">' + esc(lab()) + '<span aria-hidden="true"> ▶</span></button>' +
      /* short choices share a line; a course or deck name (a long list) gets a line of its own, never split in two */
      '<div class="rg-trow"><p class="rg-tnow">' + shortLine(gs.filter(function(gr){ return !gr.select; }).map(nameOf)) +
        gs.filter(function(gr){ return gr.select; }).map(function(gr){ return '<span class="rg-tl">' + esc(nameOf(gr)) + '</span>'; }).join("") + '</p>' +
      '<button type="button" class="rg-topt" aria-haspopup="dialog"><span aria-hidden="true">⚙ </span>Options</button></div>';
  }
  function renderOpts(){
    var gs = o.groups() || [], h = '<h2 id="rgt-h">OPTIONS</h2><div class="rg-tscroll">';
    gs.forEach(function(gr, gi){
      var id = "rgt-" + gi;
      h += '<div class="rg-tsec"><h3 id="' + id + '">' + esc(gr.label) + '</h3>';
      if (gr.select) h += '<select data-g="' + gi + '" aria-labelledby="' + id + '">' + gr.opts.map(function(x){ return '<option value="' + esc(x[0]) + '"' + (x[0] === gr.cur ? " selected" : "") + '>' + esc(x[1]) + '</option>'; }).join("") + '</select>';
      else h += '<div class="rg-tchoice" role="group" aria-labelledby="' + id + '">' + gr.opts.map(function(x){ return '<button type="button" data-g="' + gi + '" data-v="' + esc(x[0]) + '" aria-pressed="' + (x[0] === gr.cur) + '">' + esc(x[1]) + '</button>'; }).join("") + '</div>';
      h += '</div>';
    });
    var hint = o.hint ? o.hint() : "";
    if (hint) h += '<p class="rg-thint" aria-live="polite">' + esc(hint) + '</p>';
    h += '</div><button type="button" class="rg-tdone">Done</button>';
    opt.innerHTML = h; opt._gs = gs;
  }
  function setOpen(on){
    open = on; opt.hidden = !on; bar.hidden = on || !shown;
    if (on){ renderOpts(); var f = opt.querySelector('[aria-pressed="true"], select'); (f || opt.querySelector(".rg-tdone")).focus({preventScroll: true}); }
    else { renderBar(); var b = bar.querySelector(".rg-topt"); if (b) b.focus({preventScroll: true}); }
  }
  bar.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b) return;
    R.unlock();
    if (b.classList.contains("rg-tgo")){ o.start(); return; }
    if (b.classList.contains("rg-topt")){ R.sfx("tick"); setOpen(true); }
  });
  opt.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("rg-tdone")){ R.sfx("tick"); setOpen(false); return; }
    var gr = opt._gs && opt._gs[+b.getAttribute("data-g")]; if (!gr) return;
    gr.set(b.getAttribute("data-v")); R.sfx("tick"); renderOpts();
    var nb = opt.querySelector('[data-g="' + b.getAttribute("data-g") + '"][data-v="' + b.getAttribute("data-v") + '"]'); if (nb) nb.focus({preventScroll: true});
  });
  opt.addEventListener("change", function(e){
    var s = e.target.closest("select"); if (!s) return; var gr = opt._gs && opt._gs[+s.getAttribute("data-g")]; if (!gr) return;
    gr.set(s.value); renderOpts(); var ns = opt.querySelector('select[data-g="' + s.getAttribute("data-g") + '"]'); if (ns) ns.focus({preventScroll: true});
  });
  opt.addEventListener("keydown", function(e){ if (e.key === "Escape"){ e.preventDefault(); setOpen(false); } });
  /* the menu's own taps and keys never reach the game screen underneath */
  [bar, opt].forEach(function(el){
    ["pointerdown", "touchstart", "mousedown"].forEach(function(ev){ el.addEventListener(ev, function(e){ e.stopPropagation(); }, {passive: true}); });
    el.addEventListener("keydown", function(e){ e.stopPropagation(); });
  });
  function place(el, r, s, full){
    el.style.left = Math.round(r.left - s.left) + "px"; el.style.width = Math.round(r.width) + "px";
    if (full){ el.style.top = Math.round(r.top - s.top) + "px"; el.style.height = Math.round(r.height) + "px"; }
    else { el.style.top = "auto"; el.style.bottom = Math.round(s.bottom - r.bottom) + "px"; }
  }
  var bh = -1;
  function below(h){
    h = Math.round(h); if (Math.abs(h - bh) < 3) return; bh = h;
    scr.style.paddingBottom = h ? (h + 6) + "px" : ""; R.below = h ? h + 6 : 0;
    SCREENS.forEach(function(S){ S.fit(); });
  }
  var card = {
    el: bar,
    refresh: function(){ if (!shown) return; if (open) renderOpts(); else renderBar(); },
    frame: function(on){
      on = !!on;
      if (on !== shown){ shown = on; if (!on){ open = false; opt.hidden = true; bar.hidden = true; below(0); } else { bar.hidden = false; renderBar(); } }
      if (!on) return;
      /* owner, Dec 2026: the menu sits UNDER the title scene (the screen grows taller), so it never covers the chick or Mugi */
      below(bar.offsetHeight);
      var r = cv.getBoundingClientRect(), s = scr.getBoundingClientRect(), k = [r.left - s.left, r.top - s.top, r.width, r.height, s.bottom, bar.offsetHeight].map(Math.round).join(",");
      if (k !== key){ key = k; bar.style.left = "0px"; bar.style.width = "100%"; bar.style.top = "auto"; bar.style.bottom = "0px";   /* full width, fixed height: the same in every game */
        var vis = {left: r.left, width: r.width, top: Math.max(r.top, s.top), height: Math.min(r.height, s.height - bar.offsetHeight - 6 - Math.max(0, r.top - s.top))}; place(opt, vis, s, true); }
    },
    isOpen: function(){ return open; },
    focus: function(){ var b = bar.querySelector(".rg-tgo"); if (b) b.focus({preventScroll: true}); }
  };
  return card;
};

root.Retro = R;
})(window);

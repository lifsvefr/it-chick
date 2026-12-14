/* IT CHICK Academy · Design Lab (labs/design.html)
   Four studios: Color, Type, Layout and the Poster Desk (Layout with starting documents and a before/after wipe).
   Work is saved per task in IndexedDB on this device (last 10 versions + one ★ best); nothing is uploaded.
   Lesson links: #tool=…&task=…&p=…&r=…&t=…&x=…&xl=…&c=…&s=… (see designLink() in shared/engine.js).
   Plain ES5 like the rest of the site, so it runs on older phones and tablets. */
(function(){
"use strict";
var DL = window.DL = {};
var esc = ICA.esc, md = ICA.md;
function $(id){ return document.getElementById(id); }
function qa(s, el){ return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
function r1(v){ return Math.round(v * 10) / 10; }
function prng(seed){ var a = seed >>> 0; return function(){ a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function uid(){ return "b" + Date.now().toString(36).slice(-4) + Math.floor(Math.random() * 1296).toString(36); }
function paras(t){ return String(t || "").split(/\n\s*\n/).filter(function(x){ return x.trim(); }).map(function(x){ return "<p>" + md(x.trim()) + "</p>"; }).join(""); }
function when(ts){ try { return new Date(ts).toLocaleString("en-US", {month:"short", day:"numeric", hour:"numeric", minute:"2-digit"}); } catch(e){ return new Date(ts).toDateString(); } }
/* a saved version's time, to the second ("Today, 10:45:12 PM", "Dec 6, 9:03:40 AM"), so two saves a moment apart still differ */
function whenSec(ts){
  var d = new Date(ts), now = new Date(), t;
  try { t = d.toLocaleTimeString("en-US", {hour:"numeric", minute:"2-digit", second:"2-digit"}); } catch(e){ t = d.toTimeString().slice(0, 8); }
  var same = function(a, b){ return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }, y = new Date(now.getTime() - 864e5);
  var day; try { day = same(d, now) ? "Today" : same(d, y) ? "Yesterday" : d.toLocaleDateString("en-US", {month:"short", day:"numeric", year:d.getFullYear() === now.getFullYear() ? undefined : "numeric"}); } catch(e){ day = d.toDateString(); }
  return day + ", " + t;
}
DL.whenSec = whenSec;
var RMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
function reduced(){ return !!(RMQ && RMQ.matches) || lst().motion === "off"; }
function lst(){ var s = ICA.load(); s.labs = s.labs || {}; var L = s.labs.design = s.labs.design || {}; L.tasks = L.tasks || {}; L.palettes = L.palettes || []; L.view = L.view || {}; return L; }
function css(name){ try { return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#888"; } catch(e){ return "#888"; } }
function toast(m){ if (ICA.toast) ICA.toast(m); }
function buzz(){ try { if (navigator.vibrate && !reduced()) navigator.vibrate(6); } catch(e){} }
/* the site's saved state (localStorage) is written at most once every 400 ms while a slider or the wheel moves */
var lsT = 0;
function lsSave(){ clearTimeout(lsT); lsT = setTimeout(function(){ lsT = 0; ICA.save(true); }, 400); }
function lsFlush(){ if (lsT){ clearTimeout(lsT); lsT = 0; ICA.save(true); } }
/* a version name as typed: spaces tidied, at most 40 characters */
function cleanName(t){ return String(t || "").replace(/\s+/g, " ").trim().slice(0, 40); }
/* open a picture file the person chose (it never leaves the device): done(img) draws it while it is open, then the file's
   temporary URL is released */
function readImage(file, done){
  if (!file) return;
  if (file.type && !/^image\//.test(file.type)){ toast("That file isn’t a picture. Choose a photo (JPEG, PNG, WebP or GIF)."); return; }
  var url; try { url = URL.createObjectURL(file); } catch(e){ toast("That file couldn’t be opened."); return; }
  var img = new Image();
  img.onload = function(){ try { done(img); } catch(e){ toast("This photo couldn’t be read."); } finally { try { URL.revokeObjectURL(url); } catch(x){} } };
  img.onerror = function(){ try { URL.revokeObjectURL(url); } catch(x){} toast("That file couldn’t be opened as a picture. Try a JPEG or PNG photo."); };
  img.src = url;
}

/* =====================================================================
   COLOR MATH
   ===================================================================== */
function hex2rgb(h){ h = String(h || "").trim().replace(/^#/, ""); if (/^[0-9a-f]{3}$/i.test(h)) h = h.replace(/./g, "$&$&"); if (!/^[0-9a-f]{6}$/i.test(h)) return null; var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function rgb2hex(c){ return "#" + c.map(function(x){ x = clamp(Math.round(x), 0, 255); return (x < 16 ? "0" : "") + x.toString(16); }).join(""); }
function hsv2rgb(h, s, v){ s /= 100; v /= 100; function f(n){ var k = (n + h / 60) % 6; return (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255; } return [f(5), f(3), f(1)]; }
function hueOf(r, g, b, mx, d){ var h = 0; if (d){ if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return h; }
function rgb2hsv(c){ var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; return [hueOf(r, g, b, mx, d), mx ? d / mx * 100 : 0, mx * 100]; }
function rgb2hsl(c){ var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2; return [hueOf(r, g, b, mx, d), d ? d / (1 - Math.abs(2 * l - 1)) * 100 : 0, l * 100]; }
function hsl2rgb(h, s, l){ s /= 100; l /= 100; var a = s * Math.min(l, 1 - l); function f(n){ var k = (n + h / 30) % 12; return (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255; } return [f(0), f(8), f(4)]; }
function rnd3(c){ return [Math.round(c[0]), Math.round(c[1]), Math.round(c[2])]; }
/* WCAG 2.x relative luminance and contrast ratio (https://www.w3.org/TR/WCAG22/#dfn-relative-luminance).
   WCAG's text gives 0.03928 as the linear-segment threshold, the sRGB standard 0.04045: no 8-bit value falls between them, so results are identical. */
function lin(v){ v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
function unlin(v){ v = clamp(v, 0, 1); return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055); }
function lum(c){ return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]); }
function contrast(a, b){ if (typeof a === "string") a = hex2rgb(a); if (typeof b === "string") b = hex2rgb(b); var A = lum(a), B = lum(b); return (Math.max(A, B) + 0.05) / (Math.min(A, B) + 0.05); }
/* How the lab SHOWS a ratio: rounded half up to 2 decimals, never cut off (4.4789 shows as 4.48, as in the lessons).
   How the lab TESTS a ratio: always the exact value. WCAG has no rounding, so 4.4989 fails 4.5 : 1.
   When rounding lifts a failing ratio onto a threshold (3, 4.5 or 7), the lab adds "just under": 4.4989 reads "4.50 (just under 4.5)". */
var THRESH = [3, 4.5, 7];
function r2(r){ return (Math.round(r * 100 + 1e-9) / 100).toFixed(2); }
function justUnder(r){ var s = +r2(r); for (var i = 0; i < THRESH.length; i++) if (r < THRESH[i] && s >= THRESH[i]) return THRESH[i]; return 0; }
function ratioTxt(r){ var u = justUnder(r); return r2(r) + (u ? " (just under " + u + ")" : ""); }
DL.r2 = r2; DL.ratioTxt = ratioTxt;
/* the text color closest in lightness (same hue and saturation, HSL) that reaches the target ratio on this background */
function nearestPass(fg, bg, target){
  var f = hex2rgb(fg), b = hex2rgb(bg); if (!f || !b) return null;
  if (contrast(f, b) >= target) return rgb2hex(f);
  var hsl = rgb2hsl(f);
  for (var d = 0.5; d <= 100; d += 0.5){
    for (var k = 0; k < 2; k++){ var l = hsl[2] + (k ? d : -d); if (l < 0 || l > 100) continue; var c = rnd3(hsl2rgb(hsl[0], hsl[1], l)); if (contrast(c, b) >= target) return rgb2hex(c); }
  }
  return contrast([0, 0, 0], b) >= contrast([255, 255, 255], b) ? "#000000" : "#ffffff";
}
/* Color-vision deficiency simulation.
   Matrices: Machado, Oliveira & Fernandes (2009), "A Physiologically-based Model for Simulation of Color Vision Deficiency",
   IEEE Transactions on Visualization and Computer Graphics 15(6): 1291–1298, severity 1.0 (dichromacy), applied to linear RGB.
   Achromatopsia: the relative luminance (sRGB / Rec. 709 weights) shown as gray. */
var CVD = {
  protan:[0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deutan:[0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.011820, 0.042940, 0.968881],
  tritan:[1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.303900]
};
function simulate(c, type){
  if (typeof c === "string") c = hex2rgb(c);
  if (!c || !type || type === "none") return c;
  var r = lin(c[0]), g = lin(c[1]), b = lin(c[2]);
  if (type === "achroma"){ var y = unlin(0.2126 * r + 0.7152 * g + 0.0722 * b); return [y, y, y]; }
  var m = CVD[type]; if (!m) return c;
  return [unlin(m[0] * r + m[1] * g + m[2] * b), unlin(m[3] * r + m[4] * g + m[5] * b), unlin(m[6] * r + m[7] * g + m[8] * b)];
}
function simHex(h, t){ return rgb2hex(simulate(h, t)); }
function rgb2lab(c){
  var r = lin(c[0]), g = lin(c[1]), b = lin(c[2]);
  var x = (r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047, y = r * 0.2126 + g * 0.7152 + b * 0.0722, z = (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883;
  function f(t){ return t > 0.008856 ? Math.pow(t, 1 / 3) : 7.787 * t + 16 / 116; }
  var fx = f(x), fy = f(y), fz = f(z); return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
/* palette from a photo: k-means++ in CIELAB on a small copy of the image; returns the cluster colors, biggest first */
function kmeans(px, k){
  var n = px.length; if (!n) return [];
  var rng = prng(42), labs = px.map(function(p){ return rgb2lab(p); }), cent = [labs[Math.floor(rng() * n)].slice()], i, j, d, best;
  function dist(a, b){ var x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; return x * x + y * y + z * z; }
  var D = new Float64Array(n);
  while (cent.length < k){
    var sum = 0; for (i = 0; i < n; i++){ best = Infinity; for (j = 0; j < cent.length; j++){ d = dist(labs[i], cent[j]); if (d < best) best = d; } D[i] = best; sum += best; }
    if (!sum) break; var t = rng() * sum; for (i = 0; i < n; i++){ t -= D[i]; if (t <= 0) break; } cent.push(labs[Math.min(i, n - 1)].slice());
  }
  var asg = new Int32Array(n).fill(-1), it, ch;
  for (it = 0; it < 20; it++){
    ch = 0;
    for (i = 0; i < n; i++){ best = Infinity; var bj = 0; for (j = 0; j < cent.length; j++){ d = dist(labs[i], cent[j]); if (d < best){ best = d; bj = j; } } if (asg[i] !== bj){ asg[i] = bj; ch++; } }
    var acc = cent.map(function(){ return [0, 0, 0, 0]; });
    for (i = 0; i < n; i++){ var a = acc[asg[i]]; a[0] += labs[i][0]; a[1] += labs[i][1]; a[2] += labs[i][2]; a[3]++; }
    cent = cent.map(function(c, q){ var a = acc[q]; return a[3] ? [a[0] / a[3], a[1] / a[3], a[2] / a[3]] : c; });
    if (!ch) break;
  }
  var out = cent.map(function(){ return [0, 0, 0, 0]; });
  for (i = 0; i < n; i++){ var o = out[asg[i]]; o[0] += px[i][0]; o[1] += px[i][1]; o[2] += px[i][2]; o[3]++; }
  return out.filter(function(o){ return o[3]; }).sort(function(a, b){ return b[3] - a[3]; }).map(function(o){ return rgb2hex([o[0] / o[3], o[1] / o[3], o[2] / o[3]]); });
}
function inkOn(hex){ return contrast(hex, "#111111") >= contrast(hex, "#ffffff") ? "#111111" : "#ffffff"; }
DL.contrast = contrast; DL.nearestPass = nearestPass; DL.simulate = simHex; DL.kmeans = kmeans; DL.hex2rgb = hex2rgb;

/* =====================================================================
   FONTS: self-hosted OFL faces in ../fonts/ (credits: fonts/CREDITS.txt). Registered only when the Type, Layout or
   Poster studio opens, and each file downloads only when something uses it.
   ===================================================================== */
var FONTS = [
  {id:"ebgaramond", name:"EB Garamond", cls:"Old-style serif", kind:"serif", w:[400, 800], files:[["ebgaramond-var.woff2", "400 800"], ["ebgaramond-italic-var.woff2", "400 800", "italic"]], fb:"Georgia, serif", about:"Based on type cut by Claude Garamont in the 1500s. The thick and thin strokes differ only a little, and the curves lean as if drawn with a broad pen. Warm and bookish."},
  {id:"baskervville", name:"Baskervville", cls:"Transitional serif", kind:"serif", w:[400, 700], files:[["baskervville-var.woff2", "400 700"], ["baskervville-italic-var.woff2", "400 700", "italic"]], fb:"Georgia, serif", about:"A revival of John Baskerville’s type from the 1700s: more upright curves and sharper thick–thin contrast than old-style faces."},
  {id:"bodoni", name:"Bodoni Moda", cls:"Modern (high-contrast) serif", kind:"serif", w:[400, 900], files:[["bodonimoda-var.woff2", "400 900"], ["bodonimoda-italic-var.woff2", "400 900", "italic"]], fb:"Didot, Georgia, serif", about:"Very thin hairlines next to heavy strokes, the look of the late 1700s when pointed steel pens replaced quills. Best at large sizes, for headings."},
  {id:"zillaslab", name:"Zilla Slab", cls:"Slab serif", kind:"serif", w:[400, 700], step:300, files:[["zillaslab-400.woff2", "400"], ["zillaslab-700.woff2", "700"], ["zillaslab-400-italic.woff2", "400", "italic"], ["zillaslab-700-italic.woff2", "700", "italic"]], fb:"Rockwell, serif", about:"Thick, block-shaped serifs. Sturdy and friendly. Made for Mozilla."},
  {id:"jost", name:"Jost", cls:"Geometric sans", kind:"sans", w:[300, 900], files:[["jost-var.woff2", "300 900"], ["jost-italic-var.woff2", "300 900", "italic"]], fb:"Futura, sans-serif", about:"Built from circles, triangles and straight lines, in the spirit of 1920s geometric type like Futura."},
  {id:"opensans", name:"Open Sans", cls:"Humanist sans", kind:"sans", w:[300, 800], files:[["opensans-var.woff2", "300 800"], ["opensans-italic-var.woff2", "300 800", "italic"]], fb:"system-ui, sans-serif", about:"Shapes that remember the pen: open curves and slightly varied strokes. Calm and easy to read for long stretches."},
  {id:"inter", name:"Inter", cls:"Grotesque sans", kind:"sans", w:[300, 900], files:[["inter-var.woff2", "300 900"], ["inter-italic-var.woff2", "300 900", "italic"]], fb:"Helvetica, Arial, sans-serif", about:"Plain, even shapes in the tradition of grotesques like Helvetica, tuned for screens. Neutral: it lets the words speak."},
  {id:"atkinson", name:"Atkinson Hyperlegible", cls:"Sans for legibility", kind:"sans", w:[400, 700], step:300, files:[["atkinson-400.woff2", "400"], ["atkinson-700.woff2", "700"], ["atkinson-400-italic.woff2", "400", "italic"], ["atkinson-700-italic.woff2", "700", "italic"]], fb:"system-ui, sans-serif", about:"Designed by the Braille Institute for readers with low vision: letters that are easy to confuse, like l, I and 1, look clearly different."},
  {id:"redhatmono", name:"Red Hat Mono", cls:"Monospace", kind:"mono", w:[400, 700], files:[["redhatmono-var.woff2", "400 700"], ["redhatmono-italic-var.woff2", "400 700", "italic"]], fb:"ui-monospace, monospace", about:"Every character is the same width, like a typewriter. Good for code and for numbers that must line up."},
  {id:"pacifico", name:"Pacifico", cls:"Script", kind:"script", w:[400, 400], files:[["pacifico-400.woff2", "400"]], fb:"cursive", about:"Looks like brush lettering, with joined letters. Charming for a few words; tiring in a paragraph."},
  {id:"bebas", name:"Bebas Neue", cls:"Display", kind:"display", w:[400, 400], files:[["bebasneue-400.woff2", "400"]], fb:"Impact, sans-serif", about:"Tall, narrow capitals only. Made for big headlines and posters, not for reading text."},
  {id:"comic", name:"Comic Relief", cls:"Casual", kind:"casual", w:[400, 700], step:300, files:[["comicrelief-400.woff2", "400"], ["comicrelief-700.woff2", "700"]], fb:"cursive", about:"A free stand-in for Comic Sans. A good way to see how much personality a typeface carries, for better or worse."},
  {id:"notojp", name:"Noto Sans JP", cls:"Japanese sans", kind:"sans", script:"ja", w:[400, 700], step:300, files:[["notosansjp-400.woff2", "400"], ["notosansjp-700.woff2", "700"]], fb:"sans-serif", about:"Japanese kana and kanji with matching Latin letters. Part of Noto, a family that aims to cover every writing system."},
  {id:"notoarabic", name:"Noto Naskh Arabic", cls:"Arabic (Naskh)", kind:"serif", script:"ar", w:[400, 700], step:300, files:[["notonaskharabic-400.woff2", "400"], ["notonaskharabic-700.woff2", "700"]], fb:"serif", about:"Naskh is the most common style for printed Arabic. Arabic is written right to left, and letters change shape depending on their neighbors."},
  {id:"notodeva", name:"Noto Sans Devanagari", cls:"Devanagari sans", kind:"sans", script:"hi", w:[400, 700], step:300, files:[["notosansdevanagari-400.woff2", "400"], ["notosansdevanagari-700.woff2", "700"]], fb:"sans-serif", about:"Devanagari is used for Hindi, Marathi, Nepali and other languages. Most letters hang from a line across the top, the headline."}
];
var FONT = {}; FONTS.forEach(function(f){ f.fam = "DL " + f.name; f.it = f.files.some(function(x){ return x[2] === "italic"; }); FONT[f.id] = f; });
/* true italics only: a face gets italic only when the lab ships its italic file (f.it). The lab never fakes a slant. */
function hasItalic(id){ return !!(FONT[id] && FONT[id].it); }
DL.hasItalic = hasItalic;
/* Old ids from before the review swap (faces with a Reserved Font Name were replaced), so saved designs still open */
var FONT_ALIAS = {librebaskerville:"baskervville", playfair:"bodoni", sourcesans:"opensans", plexmono:"redhatmono", dancing:"pacifico"};
Object.keys(FONT_ALIAS).forEach(function(k){ FONT[k] = FONT[FONT_ALIAS[k]]; });
DL.FONT_ALIAS = FONT_ALIAS;
DL.FONTS = FONTS;
var FONTREG = false;
function registerFonts(){
  if (FONTREG || !window.FontFace || !document.fonts) return; FONTREG = true;
  FONTS.forEach(function(f){ f.files.forEach(function(x){ try { document.fonts.add(new FontFace(f.fam, "url(../fonts/" + x[0] + ") format('woff2')", {weight:x[1], style:x[2] || "normal", display:"swap"})); } catch(e){} }); });
  try { document.fonts.addEventListener("loadingdone", function(){ if (CUR && CUR.fontsLoaded) CUR.fontsLoaded(); }); } catch(e){}
}
function fam(id){ var f = FONT[id] || FONT.inter; return '"' + f.fam + '", ' + f.fb; }
function fw(id, w){ var f = FONT[id] || FONT.inter; return clamp(+w || 400, f.w[0], f.w[1]); }
/* the weight of a "Bold first line": at least 700 and 200 above the block's own weight, as far as the typeface goes (0: no bolder weight) */
function boldW(id, w){ var b = fw(id, Math.max(700, (+w || 400) + 200)); return b > fw(id, w) ? b : 0; }
function needFonts(list){
  if (!document.fonts || !document.fonts.load) return Promise.resolve();
  var seen = {}, ps = [];
  list.forEach(function(x){ var f = FONT[x[0]]; if (!f) return; var k = x[0] + x[1] + (x[2] ? "i" : ""); if (seen[k]) return; seen[k] = 1; var t = f.script === "ja" ? "文字あア" : f.script === "ar" ? "الخط" : f.script === "hi" ? "अक्षर" : "Ag";
    try { ps.push(document.fonts.load((x[2] && f.it ? "italic " : "") + fw(x[0], x[1]) + ' 24px "' + f.fam + '"', t).catch(function(){})); } catch(e){} });
  return Promise.all(ps);
}

/* =====================================================================
   STORAGE: IndexedDB on this device (drafts: the working copy per task and studio; versions: saved snapshots)
   with an in-memory fallback when the browser blocks storage (a private window, for example)
   ===================================================================== */
var DB = {db:null, ok:false, drafts:{}, vers:[], memId:1};
function dbOpen(){
  return new Promise(function(res){
    try {
      if (!window.indexedDB){ res(false); return; }
      var r = indexedDB.open("itchick-design", 1);
      r.onupgradeneeded = function(){ var d = r.result; d.createObjectStore("drafts", {keyPath:"key"}); var v = d.createObjectStore("versions", {keyPath:"id", autoIncrement:true}); v.createIndex("task", "task"); };
      r.onsuccess = function(){ DB.db = r.result; DB.ok = true; res(true); };
      r.onerror = function(){ res(false); }; r.onblocked = function(){ res(false); };
    } catch(e){ res(false); }
  });
}
function store(name, mode){ return DB.db.transaction(name, mode).objectStore(name); }
function req(fn, dflt){ return new Promise(function(res){ try { var r = fn(); r.onsuccess = function(){ res(r.result); }; r.onerror = function(){ res(dflt); }; } catch(e){ res(dflt); } }); }
function getDraft(key){ if (!DB.ok) return Promise.resolve(DB.drafts[key] || null); return req(function(){ return store("drafts", "readonly").get(key); }, null).then(function(x){ return x || null; }); }
function putDraft(d){ if (!DB.ok){ DB.drafts[d.key] = d; return Promise.resolve(true); } return req(function(){ return store("drafts", "readwrite").put(d); }, null).then(function(x){ return x != null; }); }
function versions(task){
  if (!DB.ok) return Promise.resolve(DB.vers.filter(function(v){ return v.task === task; }).sort(function(a, b){ return a.ts - b.ts; }));
  return req(function(){ return store("versions", "readonly").index("task").getAll(task); }, []).then(function(a){ return (a || []).sort(function(x, y){ return x.ts - y.ts; }); });
}
function allVersions(){
  if (!DB.ok) return Promise.resolve(DB.vers.slice());
  return req(function(){ return store("versions", "readonly").getAll(); }, []).then(function(a){ return a || []; });
}
function putVersion(v){
  if (!DB.ok){ if (!v.id) v.id = DB.memId++; var i = DB.vers.map(function(x){ return x.id; }).indexOf(v.id); if (i > -1) DB.vers[i] = v; else DB.vers.push(v); return Promise.resolve(v.id); }
  return req(function(){ return store("versions", "readwrite").put(v); }, null).then(function(id){ if (id != null) v.id = id; return id; });
}
function delVersion(id){ if (!DB.ok){ DB.vers = DB.vers.filter(function(v){ return v.id !== id; }); return Promise.resolve(); } return req(function(){ return store("versions", "readwrite").delete(id); }, null); }
/* keep the 10 latest versions per task and studio, plus the ★ best */
function prune(task, studio){
  return versions(task).then(function(vs){
    vs = vs.filter(function(v){ return v.studio === studio; }); if (vs.length <= 10) return;
    var keep = {}; vs.slice(-10).forEach(function(v){ keep[v.id] = 1; }); vs.forEach(function(v){ if (v.best) keep[v.id] = 1; });
    return Promise.all(vs.filter(function(v){ return !keep[v.id]; }).map(function(v){ return delVersion(v.id); }));
  });
}

/* =====================================================================
   THE TASK (from a lesson link) and the page shell
   ===================================================================== */
var TOOLS = {
  color:{name:"Color Studio", short:"Color", blurb:"Harmonies, contrast and color vision", icon:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 3a13 13 0 0 1 11.3 6.5L16 16z" fill="#e0724c"/><path d="M27.3 9.5a13 13 0 0 1 0 13L16 16z" fill="#e7b843"/><path d="M27.3 22.5A13 13 0 0 1 16 29V16z" fill="#7fb069"/><path d="M16 29a13 13 0 0 1-11.3-6.5L16 16z" fill="#3c8d93"/><path d="M4.7 22.5a13 13 0 0 1 0-13L16 16z" fill="#5a6fb0"/><path d="M4.7 9.5A13 13 0 0 1 16 3v13z" fill="#a05a9c"/><circle cx="16" cy="16" r="4" fill="var(--panel)" stroke="currentColor" stroke-width="1.5"/></svg>'},
  type:{name:"Type Studio", short:"Type", blurb:"Typefaces, spacing, anatomy and pairs", icon:'<svg viewBox="0 0 32 32" aria-hidden="true"><text x="1" y="25" style="fill:currentColor;font:700 24px Georgia,serif">A</text><text x="17.5" y="25" style="fill:currentColor;font:italic 400 19px Georgia,serif">g</text><path d="M2 26.5h28" stroke="#e0724c" stroke-width="1.5"/></svg>'},
  layout:{name:"Layout Studio", short:"Layout", blurb:"Grids, blocks and page formats", icon:'<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="3" width="24" height="26" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3v26M20 3v26" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2" opacity=".6"/><rect x="7" y="7" width="18" height="5" rx="1" fill="#3c8d93"/><rect x="7" y="15" width="10" height="10" rx="1" fill="#e7b843"/><path d="M19 16h6M19 19h6M19 22h4" stroke="currentColor" stroke-width="1.6"/></svg>'},
  poster:{name:"Poster Desk", short:"Poster", blurb:"Redesign real pieces; before and after", icon:'<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="3" width="20" height="26" rx="1.5" fill="#e0724c"/><circle cx="21" cy="10" r="3.5" fill="#f3d27a"/><path d="M6 21l6-6 5 5 3-3 6 6v4.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 6 27.5z" fill="#1d3b3a"/><path d="M9 7h7M9 10h5" stroke="#fff" stroke-width="1.6"/></svg>'}
};
var RUBRIC = {
  color:["Text and background reach at least 4.5:1 contrast (AA)", "One main color, with one or two accents", "The palette still works in the color-vision simulator", "The colors suit the message and the audience"],
  type:["The typeface suits the message and the audience", "Body text is a comfortable size", "Lines are about 45–75 characters long", "Line spacing gives the text room to breathe", "No more than two typefaces"],
  layout:["The most important thing stands out first", "Things that belong together are close together", "Edges line up on the grid", "There is enough empty space around and between things", "Text is easy to read: big enough, with enough contrast", "No more than two typefaces"]
};
RUBRIC.poster = RUBRIC.layout;
/* what you do in each studio, in one line (the landing page and each studio's header) */
var DOES = {color:"Build a palette, then check its contrast and how it looks to everyone.", type:"Try typefaces, line spacing and pairs, and learn the parts of a letter.",
  layout:"Arrange words, shapes and photos on a grid, for print or a screen.", poster:"Redesign real flyers and posters, and compare before and after."};
/* "How to use this studio": a few plain steps for each studio (the ? Help button in the toolbar opens it) */
var LAYHELP = [
  "Tap a block on the page to select it, and drag it to move it. Drag a blue handle to make it bigger or smaller. Its settings appear beside the page (on a phone, below it). Tapping a button or bar selects its shape: tap again, double-tap, or use <b>✎ Edit text</b> for its words.",
  "Add things with the buttons under the page: <b>＋ Heading</b>, <b>＋ Text</b>, <b>＋ Image</b>, <b>＋ Shape</b> and <b>＋ Symbol</b> (simple pictures like a clock, a pin or a heart). To copy the selected block, tap <b>⧉ Duplicate</b>: the copy lands 10 down and 10 to the right (X and Y each grow by 10). <b>⧉ Duplicate in place</b> puts the copy exactly on top of the original, selected, so you can drag it or type its new X and Y.",
  "Change the words, typeface, size and color in the settings. For any color, use <b>Custom color</b>: pick one, or type a code like #5A3A22.",
  "A <b>red dashed outline</b> means blocks overlap. Drag one away, or select the upper block and tap <b>↧ Make room below</b>.",
  "Use <b>Zoom</b> (−, + and <b>Fit</b>) to see small details or the whole page, and <b>Squint test</b> to see what stands out. Tap <b>☆ Save</b> when you like it. <b>↶ Undo</b> takes back a mistake."
];
var HELP = {
  color:["Choose a tool at the top: <b>Wheel</b>, <b>From a photo</b>, <b>Contrast</b> or <b>Color vision</b>. <b>Your palette</b> stays in view under it (beside it on a big screen).", "On the <b>Wheel</b>, choose a harmony, for example <b>Complementary</b>. Then drag the big dot to choose your main color. <b>From a photo</b> finds a photo’s main colors instead.", "Tap a color under <b>Your palette</b> to see its codes (tap a code to copy it), change it, or <b>Lock</b> it. <b>＋ Add my own colors</b> adds a color by its code.", "In <b>Contrast</b>, type or pick a text color and a background. Aim for 4.5 : 1 or more. <b>Color vision</b> checks that your colors still work for everyone.", "Tap <b>♥ Save this palette</b>. The Layout Studio and Poster Desk show your latest palette under <b>My palette</b>."],
  type:["Choose a part of the studio at the top: <b>Type tester</b>, <b>Anatomy</b>, <b>Pairing bench</b> or <b>Hierarchy</b>.", "In the Type tester, choose a typeface and move the sliders for size, line spacing and line length. Watch the text change.", "Type your own words in the box to test them.", "In the Pairing bench, choose a heading typeface and a body typeface, or tap <b>🎲 Try a good pair</b>. The Layout Studio and Poster Desk use your pair.", "Tap <b>☆ Save</b> to keep a version, and <b>⤓ Export PNG</b> to download a picture."],
  layout:LAYHELP,
  poster:["To start again from a ready-made page, tap one under <b>Start from</b>. <b>↶ Undo</b> brings your page back."].concat(LAYHELP)
};
/* a "?" tip under the steps (Layout Studio and Poster Desk): how to tilt a block, with the exact control names */
var ROTTIP = '<span class="q" aria-hidden="true">?</span><span><b>Tip: tilting things.</b> To put a block on a slant (a line joining two stars, for example), select it and move the <b>Rotate</b> slider in its settings: it turns in 15° steps. For an exact angle, type it in the <b>Angle °</b> box below the sliders. You can also drag the <b>round handle</b> above the selected block, or press <b>[</b> and <b>]</b>. Dragging a corner handle only makes a block longer or shorter, never slanted.</span>';
var TIPS = {layout:ROTTIP, poster:ROTTIP};
var IDRE = /^[a-z0-9][a-z0-9-]{0,60}$/;
function parseHash(){
  var h = location.hash.replace(/^#/, ""), o = {};
  h.split("&").forEach(function(kv){ var i = kv.indexOf("="); if (i < 1) return; try { o[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, " ")); } catch(e){} });
  var tool = TOOLS[o.tool] ? o.tool : "", start = o.s && IDRE.test(o.s) ? o.s : "", sec = /^[a-z]{2,12}$/.test(o.sec || "") ? o.sec : "";
  if (!o.task || !IDRE.test(o.task) || o.task === "free") return {task:null, tool:tool, start:start, sec:sec, home:!tool && !start};
  var cmp = o.c && IDRE.test(o.c) ? o.c : /-after$/.test(o.task) ? o.task.replace(/-after$/, "") : "";
  return {sec:sec, task:{id:o.task, prompt:o.p || "", rubric:o.r ? o.r.split("\n").filter(function(x){ return x.trim(); }) : null, title:o.t || "", text:o.x || "", textLabel:o.xl || "", compare:cmp !== o.task ? cmp : "", where:place(o.ul), ltitle:clean(o.lt, 120), cwhere:place(o.cw)}, tool:tool || "poster", start:start};
}
/* ul / cw: the lesson's place as the learner sees it ("Unit 14 · Lesson 4"), lt: its title (from designLink() in engine.js) */
function clean(v, n){ return String(v || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n); }
function place(v){ v = clean(v, 40); return /^Unit \d+ · Lesson \d+$/.test(v) ? v : ""; }
function preset(id){ var p = (window.DLAB_PRESETS || []).filter(function(x){ return x.id === id; })[0]; return p ? JSON.parse(JSON.stringify(p.doc)) : null; }

var TASK = null, TOOL = "color", START = "", SEC = "", KEY = "", CUR = null, ST = null, HIST = null, PHOTOS = {}, IMGS = {};
var app = null, bar = null;

function Hist(){ this.s = []; this.i = -1; }
Hist.prototype.reset = function(j){ this.s = [j]; this.i = 0; btns(); };
Hist.prototype.push = function(j){ if (this.s[this.i] === j) return false; this.s = this.s.slice(0, this.i + 1); this.s.push(j); if (this.s.length > 120) this.s.shift(); this.i = this.s.length - 1; btns(); return true; };
Hist.prototype.undo = function(){ if (this.i > 0){ this.i--; btns(); return this.s[this.i]; } return null; };
Hist.prototype.redo = function(){ if (this.i < this.s.length - 1){ this.i++; btns(); return this.s[this.i]; } return null; };
function btns(){ var u = $("dl-undo"), r = $("dl-redo"); if (!u || !HIST) return; u.disabled = HIST.i <= 0; r.disabled = HIST.i >= HIST.s.length - 1; }
function snap(){ return JSON.stringify(ST); }
/* every finished change: one undo step, an autosave, a fresh before/after */
function commit(){ if (!HIST || !ST) return; if (HIST.push(snap())){ saveSoon(); cmpSoon(); } }
function undo(){ var j = HIST && HIST.undo(); if (j){ ST = JSON.parse(j); CUR.set(ST); saveSoon(); cmpSoon(); } }
function redo(){ var j = HIST && HIST.redo(); if (j){ ST = JSON.parse(j); CUR.set(ST); saveSoon(); cmpSoon(); } }

var saveT = null;
/* the save line in the toolbar. Screen readers hear a result once (not "Saving…" at every change): #dl-said is the live region */
function status(t, cls){ var s = $("dl-status"); if (s){ s.textContent = t; s.className = "dl-status" + (cls ? " " + cls : ""); } if (t !== "Saving…"){ var a = $("dl-said"); if (a && a.textContent !== t) a.textContent = t; } }
function saveSoon(){ clearTimeout(saveT); status("Saving…"); saveT = setTimeout(saveNow, 600); }
function usedPhotos(st){ var out = {}, j = JSON.stringify(st || {}); (j.match(/photo:[a-z0-9]+/g) || []).forEach(function(m){ var id = m.slice(6); if (PHOTOS[id]) out[id] = PHOTOS[id]; }); return out; }
function saveNow(){
  clearTimeout(saveT); if (!ST) return Promise.resolve();
  return putDraft({key:KEY, task:TASK ? TASK.id : "free", studio:TOOL, ts:Date.now(), data:JSON.parse(snap()), photos:usedPhotos(ST)}).then(function(ok){
    status(!DB.ok ? "Can’t save in this browser: work lasts until you close the page" : ok ? "✓ Saved on this device" : "Couldn’t save: this device’s storage may be full", ok && DB.ok ? "ok" : "bad");
    var L = lst(), id = TASK ? TASK.id : "free", tk = L.tasks[id] = L.tasks[id] || {}; if (!tk.n){ tk.n = 1; } tk.last = Date.now(); ICA.save(true);
  });
}
DL.saveNow = saveNow; DL.commit = function(){ commit(); };

function render(){
  var H = parseHash(); TASK = H.task; START = H.start; SEC = H.sec || "";
  var L = lst();
  if (H.home) return renderHome();
  TOOL = H.tool || (TASK ? "poster" : (TOOLS[L.last] ? L.last : "color"));
  if (!TASK){ L.last = TOOL; ICA.save(true); }
  else remember(L);
  KEY = (TASK ? TASK.id : "free") + "|" + TOOL + (!TASK && START ? "|" + START : "");
  if (CUR && CUR.destroy) CUR.destroy();
  CUR = STUDIO[TOOL]; ST = null; HIST = new Hist();
  document.title = (TASK ? (TASK.title || "Design task") + " · " : "") + "Design Lab · IT CHICK Academy";
  bar.querySelector(".title").textContent = TASK ? "Design task" : "Design Lab";
  var rub = TASK && TASK.rubric && TASK.rubric.length ? TASK.rubric : RUBRIC[TOOL];
  var tabs = Object.keys(TOOLS).map(function(k){ var t = TOOLS[k]; return '<a class="dl-tab" href="#tool=' + k + '"' + (k === TOOL ? ' aria-current="page"' : '') + '><span class="ic">' + t.icon + '</span><span class="tx"><b>' + t.short + '</b><span>' + t.blurb + '</span></span></a>'; }).join("");
  app.innerHTML = '<div class="dl stack">' +
    '<a class="small dl-back" href="design.html">← Design Lab</a>' +
    (TASK ? '<header class="dl-head"><div class="eyebrow">Design Lab · ' + esc(TOOLS[TOOL].name) + '</div><h1>' + esc(TASK.title || "Design task") + '</h1></header>' +
      '<p class="small muted dl-priv"><span aria-hidden="true">🔒</span> Your work stays in this browser on this device. Nothing is uploaded, and photos you add never leave your device.</p>' + taskCard()
    : '<header class="dl-head dl-shead"><div class="eyebrow">Design Lab</div><h1>' + esc(TOOLS[TOOL].name) + '</h1><p class="dl-sdoes">' + esc(DOES[TOOL]) + '</p></header>' +
      '<nav class="dl-tabs" aria-label="Studios">' + tabs + '</nav>') +
    '<div class="dl-bar" role="toolbar" aria-label="Undo, save and export">' +
      '<button class="btn small" id="dl-undo" aria-label="Undo" aria-keyshortcuts="Control+Z Meta+Z" title="Undo (Ctrl+Z)" disabled>↶ <span class="lbl">Undo</span></button>' +
      '<button class="btn small" id="dl-redo" aria-label="Redo" aria-keyshortcuts="Control+Shift+Z Meta+Shift+Z Control+Y" title="Redo (Ctrl+Shift+Z)" disabled>↷ <span class="lbl">Redo</span></button>' +
      '<span class="dl-status" id="dl-status"></span><span class="sr-only" id="dl-said" role="status" aria-live="polite"></span>' +
      '<button class="btn small" id="dl-save" aria-label="Save a version">☆ Save<span class="lbl"> version</span></button>' +
      '<button class="btn small" id="dl-helpbtn" aria-controls="dl-help" aria-expanded="false" aria-label="Help: how to use this studio">?<span class="lbl"> Help</span></button>' +
      '<button class="btn small primary" id="dl-export" aria-label="Export a PNG image">⤓ <span class="lbl">Export</span> PNG</button>' +
      '<div class="dl-vnb" id="dl-vnb" role="group" aria-label="Name the version you saved" hidden></div>' +
    '</div>' +
    '<details class="card dl-help" id="dl-help"' + (L.help && L.help[TOOL] ? '' : ' open') + '><summary><span class="q" aria-hidden="true">?</span>How to use this studio</summary><ol>' + HELP[TOOL].map(function(x){ return '<li>' + x + '</li>'; }).join("") + '</ol>' + (TIPS[TOOL] ? '<p class="small dl-tip" id="dl-tip">' + TIPS[TOOL] + '</p>' : '') +
      '<p class="small muted">With a keyboard: Tab moves between controls, and Esc closes a panel. In the Layout Studio and Poster Desk, Tab also reaches each block on the page (it gets an outline). Then the arrow keys move it (hold Shift for bigger steps), <b>[</b> and <b>]</b> turn it, Enter opens its settings, and Delete removes it. Ctrl+Z undoes and Ctrl+Shift+Z redoes (⌘ on a Mac).</p></details>' +
    '<section class="dl-studio" id="dl-studio" aria-label="' + esc(TOOLS[TOOL].name) + '"></section>' +
    '<section class="card dl-cmpc" id="dl-cmp" hidden></section>' +
    '<div class="dl-two">' +
      '<section class="card dl-check" id="dl-check"><h2>' + (TASK ? 'Check your design' : 'Design checklist') + '</h2><p class="small muted">Step back, look at your work, and check off what is true. Leave the rest for the next round.</p><ul class="dl-rub" id="dl-rub">' + rub.map(function(r, i){ return '<li><label><input type="checkbox" data-rub="' + i + '"><span>' + md(r) + '</span></label></li>'; }).join("") + '</ul><div class="row"><button class="btn small" id="dl-rubclear">Clear checks</button></div></section>' +
      '<section class="card dl-vers" id="dl-vers"><h2>Saved versions</h2><div id="dl-vlist"><p class="small muted">Loading…</p></div></section>' +
    '</div>' +
    '<section class="card dl-cmpc dl-vcmp" id="dl-vcmp" aria-label="Compare two versions" hidden></section>' +
    '<p class="small muted dl-foot">' + (TASK ? '' : '<span><span aria-hidden="true">🔒</span> Your work stays in this browser on this device. Nothing is uploaded, and photos never leave your device.</span> ') + '<span>Typefaces: 15 free fonts under the SIL Open Font License, served from this site (<a href="../fonts/CREDITS.txt">credits</a>).</span> ' +
      '<label class="dl-mot"><input type="checkbox" id="dl-motion"' + (L.motion === "off" ? ' checked' : '') + '> Turn off animations in the lab</label></p>' +
  '</div>';
  window.scrollTo(0, 0);
  bindShell(rub);
  if (SEC && TOOL === "color" && CSECS.some(function(c){ return c[0] === SEC; })){ L.csec = SEC; ICA.save(true); }
  if (SEC && !TASK) try { history.replaceState(null, "", location.pathname + location.search + "#tool=" + TOOL); } catch(e){}
  if (TOOL !== "color") registerFonts();
  CUR.mount($("dl-studio"));
  return load();
}
/* ---------- the landing page (design.html with no #tool or #task): what the lab is, the four studios, the standout tools,
   the last design to continue and the lesson tasks opened on this device ---------- */
/* a lesson task opened from a link is remembered (title, place, studio, and the link itself for the 40 latest), for the landing page */
function remember(L){
  var tk = L.tasks[TASK.id] = L.tasks[TASK.id] || {}, h = location.hash.replace(/^#/, "");
  tk.t = TASK.title || tk.t || ""; tk.tool = TOOL; if (TASK.where) tk.ul = TASK.where; if (TASK.ltitle) tk.lt = TASK.ltitle;
  tk.seen = Date.now(); if (h.length <= 1500) tk.h = h; else delete tk.h;
  Object.keys(L.tasks).filter(function(k){ return L.tasks[k] && L.tasks[k].h; }).sort(function(a, b){ return (L.tasks[b].seen || 0) - (L.tasks[a].seen || 0); })
    .slice(40).forEach(function(k){ delete L.tasks[k].h; });
  ICA.save(true);
}
/* the starred tools: each opens its studio at that part (#sec=…) */
var FEAT = [
  ["color", "wheel", "Color wheel", "Pick a harmony", '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 4a12 12 0 0 1 10.4 6L16 16z" fill="#e0724c"/><path d="M26.4 10a12 12 0 0 1 0 12L16 16z" fill="#e7b843"/><path d="M26.4 22A12 12 0 0 1 16 28V16z" fill="#7fb069"/><path d="M16 28a12 12 0 0 1-10.4-6L16 16z" fill="#3c8d93"/><path d="M5.6 22a12 12 0 0 1 0-12L16 16z" fill="#5a6fb0"/><path d="M5.6 10A12 12 0 0 1 16 4v12z" fill="#a05a9c"/><circle cx="22" cy="9" r="3" fill="#fff" stroke="currentColor" stroke-width="1.5"/></svg>'],
  ["color", "photo", "Palette from a photo", "Your photo’s main colors", '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="5" width="26" height="16" rx="2" fill="#3c8d93"/><circle cx="22" cy="10" r="2.6" fill="#f3d27a"/><path d="M3 19l7-7 6 6 4-3 9 6v0a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#1d3b3a"/><rect x="3" y="24" width="6" height="4" rx="1" fill="#3c8d93"/><rect x="10" y="24" width="6" height="4" rx="1" fill="#f3d27a"/><rect x="17" y="24" width="6" height="4" rx="1" fill="#1d3b3a"/><rect x="24" y="24" width="5" height="4" rx="1" fill="#e0724c"/></svg>'],
  ["color", "contrast", "Contrast checker", "Can everyone read it?", '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="6" width="26" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 6h10a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H16z" fill="currentColor"/><text x="6.5" y="21" style="font:700 11px sans-serif;fill:currentColor">A</text><text x="19" y="21" style="font:700 11px sans-serif;fill:var(--panel)">a</text></svg>'],
  ["color", "vision", "Color-vision simulator", "See it as others do", '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2.5 16C6 9.5 10.5 7 16 7s10 2.5 13.5 9C26 22.5 21.5 25 16 25S6 22.5 2.5 16z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="16" r="6" fill="#7fb069"/><path d="M16 10a6 6 0 0 1 0 12z" fill="#b9a24c"/><circle cx="16" cy="16" r="2.4" fill="currentColor"/></svg>'],
  ["type", "anatomy", "Type anatomy", "The parts of a letter", '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 8h28M2 23h28" stroke="#e0724c" stroke-width="1.2" stroke-dasharray="2 2"/><text x="5" y="23" style="font:700 22px Georgia,serif;fill:currentColor">Ag</text></svg>'],
  ["type", "pair", "Pairing bench", "Two typefaces that fit", '<svg viewBox="0 0 32 32" aria-hidden="true"><text x="1" y="16" style="font:700 14px Georgia,serif;fill:currentColor">Aa</text><text x="14" y="28" style="font:400 13px sans-serif;fill:currentColor">Aa</text><path d="M19 6h9M19 10h6" stroke="#3c8d93" stroke-width="2"/><path d="M3 22h8M3 26h6" stroke="#e7b843" stroke-width="2"/></svg>']
];
function ago(ts){ var m = Math.round((Date.now() - ts) / 60000); if (m < 1) return "just now"; if (m < 60) return m + " min ago"; var h = Math.round(m / 60); if (h < 24) return h + (h === 1 ? " hour ago" : " hours ago"); var d = Math.round(h / 24); return d < 7 ? d + (d === 1 ? " day ago" : " days ago") : when(ts); }
function lessonOf(id){ var m = String(id).match(/^([a-z]+\d*u\d+-l\d+)/); return m ? m[1] : ""; }
function taskHref(k, tk){ if (tk.h) return "design.html#" + tk.h; var l = lessonOf(k); return l ? "../quests/index.html#" + l : ""; }
function homeTasks(L){
  return Object.keys(L.tasks).filter(function(k){ var t = L.tasks[k]; return t && !/^free/.test(k) && (t.seen || t.last); })
    .map(function(k){ var t = L.tasks[k]; return {k:k, t:t, ts:Math.max(t.last || 0, t.seen || 0)}; }).sort(function(a, b){ return b.ts - a.ts; });
}
function taskWhere(k, tk){ return tk.ul ? tk.ul + (tk.lt && tk.lt !== tk.t ? ": " + tk.lt : "") : cmpWhere(k); }
function renderHome(){
  if (CUR && CUR.destroy) CUR.destroy(); CUR = null; ST = null; HIST = null; GEN++; clearTimeout(cmpT); clearTimeout(saveT); VCMP = null;
  document.title = "Design Lab · IT CHICK Academy"; bar.querySelector(".title").textContent = "Design Lab";
  var L = lst(), tasks = homeTasks(L), free = L.tasks.free && L.tasks.free.last ? {k:"free", t:L.tasks.free, ts:L.tasks.free.last} : null;
  var rec = tasks.filter(function(x){ return x.t.last; })[0]; if (!rec || (free && free.ts > rec.ts)) rec = free || rec;
  var cont = "";
  if (rec){
    var isFree = rec.k === "free", tool = isFree ? (TOOLS[L.last] ? L.last : "color") : (TOOLS[rec.t.tool] ? rec.t.tool : "poster"), href = isFree ? "design.html#tool=" + tool : taskHref(rec.k, rec.t);
    if (href) cont = '<a class="dlh-cont" href="' + esc(href) + '" data-cont="' + esc(rec.k) + '"><span class="th" id="dlh-th">' + TOOLS[tool].icon + '</span><span class="tx"><span class="k">Continue where you left off</span><b>' + esc(isFree ? TOOLS[tool].name : rec.t.t || "Design task") + '</b><span class="m">' + esc((isFree ? "" : taskWhere(rec.k, rec.t) + " · ") + TOOLS[tool].name + " · " + ago(rec.t.last)) + '</span></span><span class="go" aria-hidden="true">›</span></a>';
  }
  var studios = Object.keys(TOOLS).map(function(k){ var t = TOOLS[k]; return '<a class="dlh-st" href="#tool=' + k + '" data-st="' + k + '"><span class="ic">' + t.icon + '</span><b>' + esc(t.name) + '</b><span>' + esc(DOES[k]) + '</span></a>'; }).join("");
  var feats = FEAT.map(function(f){ return '<a class="dlh-ft" href="#tool=' + f[0] + '&sec=' + f[1] + '"><span class="ic">' + f[4] + '</span><b>' + esc(f[2]) + '</b><span>' + esc(f[3]) + '</span></a>'; }).join("");
  var SHOW = 4, rows = tasks.map(function(x, i){ var tk = x.t, href = taskHref(x.k, tk), tool = TOOLS[tk.tool] ? tk.tool : "poster";
    return '<li' + (i >= SHOW ? ' class="more" hidden' : '') + '>' + (href ? '<a href="' + esc(href) + '"' + (tk.h ? '' : ' title="Opens the lesson; its task link brings you back here"') + '>' : '<span class="na">') +
      '<span class="ic">' + TOOLS[tool].icon + '</span><span class="tx"><b data-tlabel="' + esc(x.k) + '">' + esc(tk.t || "Design task") + '</b><span>' + esc(taskWhere(x.k, tk)) + '</span></span><span class="w">' + esc(ago(x.ts)) + '</span>' + (href ? '</a>' : '</span>') + '</li>'; }).join("");
  app.innerHTML = '<div class="dl dlh stack">' +
    '<a class="small" href="index.html">← All labs</a>' +
    '<header class="dlh-hero"><div class="tx"><div class="eyebrow">Labs</div><h1>Design Lab</h1><p>A small studio for color, type and layout. Try an idea, check it, and export a picture of it.</p></div><img src="../shared/mascot/think.webp" alt="" width="96" height="96"></header>' +
    cont +
    '<section aria-labelledby="dlh-s"><h2 id="dlh-s">Four studios</h2><div class="dlh-sts">' + studios + '</div></section>' +
    '<section aria-labelledby="dlh-f"><h2 id="dlh-f">Jump straight to a tool</h2><div class="dlh-fts">' + feats + '</div></section>' +
    '<section aria-labelledby="dlh-t"><h2 id="dlh-t">Lesson tasks</h2>' +
      (rows ? '<p class="small muted">Design tasks you opened from a lesson, newest first.</p><ul class="dlh-tasks">' + rows + '</ul>' + (tasks.length > SHOW ? '<button type="button" class="btn small" id="dlh-more" aria-expanded="false">Show all ' + tasks.length + ' tasks</button>' : '')
        : '<p class="dlh-none small">When a Visual Design lesson asks you to try something here, its task shows up in this list, so you can come back to it any time.</p>') + '</section>' +
    '<p class="small muted dl-priv"><span aria-hidden="true">🔒</span> Your work stays in this browser on this device. Nothing is uploaded, and photos you add never leave your device.</p>' +
  '</div>';
  var mb = $("dlh-more"); if (mb) mb.onclick = function(){ var open = mb.getAttribute("aria-expanded") !== "true"; qa(".dlh-tasks li.more").forEach(function(li){ li.hidden = !open; }); mb.setAttribute("aria-expanded", String(open)); mb.textContent = open ? "Show fewer" : "Show all " + tasks.length + " tasks"; };
  window.scrollTo(0, 0);
  /* saved versions add what the store doesn't know yet: a picture for "Continue" and titles of tasks opened before the lab remembered them */
  allVersions().then(function(all){
    if (CUR) return;
    var th = $("dlh-th"), ck = th && th.parentNode.getAttribute("data-cont");
    var mine = all.filter(function(v){ return v.task === ck && v.thumb; }).sort(function(a, b){ return b.ts - a.ts; })[0];
    if (mine && th){ th.innerHTML = '<img src="' + mine.thumb + '" alt="">'; th.classList.add("pic"); }
    qa("[data-tlabel]").forEach(function(b){ var k = b.getAttribute("data-tlabel"), tk = L.tasks[k]; if (tk && tk.t) return; var v = all.filter(function(x){ return x.task === k && x.title; })[0]; if (v) b.textContent = v.title; });
  });
  DL.ready = true;
}
function taskCard(){
  return '<section class="card dl-task"><div class="sub">Your task</div><div class="taskp">' + paras(TASK.prompt || "Work on the design task from your lesson.") + '</div>' +
    (TASK.text ? '<div class="dl-brief" role="region" aria-label="' + esc(TASK.textLabel || "Your brief") + '"><div class="sub">' + esc(TASK.textLabel || "Your brief") + '</div>' + paras(TASK.text) + '</div>' : '') +
    '<div class="dl-from" id="dl-from" hidden></div>' +
    '<p class="small muted">Studio: <b>' + esc(TOOLS[TOOL].name) + '</b>. Need colors or a typeface first? The free <a href="design.html#tool=color">Color Studio</a> and <a href="design.html#tool=type">Type Studio</a> share your palette and font pair with this task.</p></section>';
}
function bindShell(rub){
  $("dl-undo").onclick = undo; $("dl-redo").onclick = redo;
  var hp = $("dl-help"), hb = $("dl-helpbtn");
  function helpSeen(){ var L = lst(); L.help = L.help || {}; if (!L.help[TOOL]){ L.help[TOOL] = 1; ICA.save(true); } }
  hb.setAttribute("aria-expanded", String(hp.open));
  hp.addEventListener("toggle", function(){ hb.setAttribute("aria-expanded", String(hp.open)); if (!hp.open) helpSeen(); });
  hb.onclick = function(){ hp.open = !hp.open; helpSeen(); if (hp.open){ hp.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"nearest"}); try { hp.querySelector("summary").focus({preventScroll:true}); } catch(e){} } };
  $("dl-save").onclick = saveVersion; $("dl-export").onclick = function(){ exportPNG(); };
  $("dl-motion").onchange = function(){ lst().motion = this.checked ? "off" : ""; ICA.save(); document.documentElement.classList.toggle("dl-still", this.checked); };
  document.documentElement.classList.toggle("dl-still", lst().motion === "off");
  var L = lst(), id = TASK ? TASK.id : "free:" + TOOL, tk = L.tasks[id] = L.tasks[id] || {}, k = rub.join("|");
  if (tk.rubKey !== k){ tk.rubKey = k; tk.rubric = []; }
  qa("[data-rub]").forEach(function(c){ var i = +c.getAttribute("data-rub"); c.checked = !!tk.rubric[i]; c.onchange = function(){ tk.rubric[i] = c.checked; ICA.save(); }; });
  $("dl-rubclear").onclick = function(){ tk.rubric = []; ICA.save(); qa("[data-rub]").forEach(function(c){ c.checked = false; }); };
}
var GEN = 0;
function load(){
  var g = ++GEN;
  return getDraft(KEY).then(function(d){
    if (g !== GEN) return;   /* the person switched studio or task while this was loading */
    if (d && d.data){ Object.keys(d.photos || {}).forEach(function(k){ PHOTOS[k] = d.photos[k]; }); ST = d.data; status("✓ Saved on this device", "ok"); }
    else { ST = CUR.init(); status(DB.ok ? "Saves as you go" : "Can’t save in this browser: work lasts until you close the page", DB.ok ? "" : "bad"); }
    if (SEC && TOOL === "type" && /^(tester|anatomy|pair|scale)$/.test(SEC)) ST.sec = SEC;
    CUR.set(ST); HIST.reset(snap());
    VCMP = null; showVersions(); cmpSoon(0); showFrom();
    DL.ready = true;
  });
}

/* ---------- a task can start from any saved version (of this task, an earlier task or the free studio) that its studio can open:
   the Layout Studio and Poster Desk share one page model, so their versions open in either ---------- */
function family(t){ return t === "layout" || t === "poster" ? "doc" : t; }
function showFrom(){
  var box = $("dl-from"); if (!box || !TASK) return;
  allVersions().then(function(all){
    if (!$("dl-from")) return;
    var vs = all.filter(function(v){ return family(v.studio) === family(TOOL) && v.data; });
    if (!vs.length){ box.hidden = true; return; }
    var groups = {}, order = [];
    vs.sort(function(a, b){ return b.ts - a.ts; }).forEach(function(v){ if (!groups[v.task]){ groups[v.task] = []; order.push(v.task); } groups[v.task].push(v); });
    var first = [TASK.id, TASK.compare].filter(function(k){ return k && groups[k]; });
    order = first.concat(order.filter(function(k){ return first.indexOf(k) < 0; }));
    function gname(k){ return k === TASK.id ? "This task" : taskLabel(k, groups[k]); }
    var byId = {};
    box.innerHTML = '<label class="dl-fromsel"><span class="small"><b>Start from a saved version…</b></span><select id="dl-fromsel" aria-label="Start from a saved version"><option value="">Choose a version</option>' +
      order.map(function(k){ return '<optgroup label="' + esc(gname(k)) + '">' + groups[k].map(function(v){ byId[v.id] = v; return '<option value="' + v.id + '">' + (v.best ? '★ ' : '') + esc(v.name && String(v.name).trim() || "Version " + (v.n || "")) + ' · ' + esc(whenSec(v.ts)) + '</option>'; }).join("") + '</optgroup>'; }).join("") +
      '</select></label><div class="dl-fromgo" id="dl-fromgo" role="group" aria-label="What to do with this version" hidden></div><p class="small muted">Opens a version you saved here or in an earlier task. <b>Replace this page</b> puts it in place of the page you see now; ' + (family(TOOL) === "doc" ? '<b>Add to this page</b> puts its blocks on this page as one group (a mark on a business card, for example). ' : '') + '↶ Undo goes back.</p>';
    box.hidden = false;
    var sel = $("dl-fromsel"), go = $("dl-fromgo");
    sel.onchange = function(){ var v = byId[+this.value]; if (!v){ go.hidden = true; go.innerHTML = ""; return; }
      var where = v.task === TASK.id ? "" : gname(v.task) + ": ";
      go.innerHTML = '<span class="small"><b>' + esc(vname(v)) + '</b>:</span><button type="button" class="btn small" id="dl-fromrep">Replace this page</button>' + (family(TOOL) === "doc" && v.data.doc ? '<button type="button" class="btn small" id="dl-fromadd">Add to this page</button>' : '') + '<button type="button" class="btn small" id="dl-fromno">Cancel</button>';
      go.hidden = false;
      function done(){ sel.value = ""; go.hidden = true; go.innerHTML = ""; }
      $("dl-fromrep").onclick = function(){ done(); openVersion(v, where); };
      if ($("dl-fromadd")) $("dl-fromadd").onclick = function(){ done(); addVersion(v, where); };
      $("dl-fromno").onclick = done;
    };
  });
}
/* "Add to this page": the saved version's blocks (not its page color) go onto this page as one group, scaled down evenly
   (never stretched) to fit inside the margins, at most half the page's shorter side for a page of another format, and centered */
function addVersion(v, where){
  if (!ST || !ST.doc || !v.data || !v.data.doc) return;
  var src = v.data.doc, bl = (src.blocks || []).filter(function(b){ return !gone(b); });
  if (!bl.length){ toast(vname(v) + " has no blocks to add."); return; }
  Object.keys(v.photos || {}).forEach(function(k){ PHOTOS[k] = v.photos[k]; });
  var d = ST.doc, G = gridLines(d), x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  bl.forEach(function(b){ var r = bbox(b); x0 = Math.min(x0, r.x); y0 = Math.min(y0, r.y); x1 = Math.max(x1, r.x + r.w); y1 = Math.max(y1, r.y + r.h); });
  var gw = Math.max(1, x1 - x0), gh = Math.max(1, y1 - y0), aw = Math.max(20, d.w - 2 * G.m), ah = Math.max(20, d.h - 2 * G.m);
  var s = Math.min(1, aw / gw, ah / gh); if (src.fmt !== d.fmt) s = Math.min(s, 0.5 * Math.min(d.w, d.h) / Math.max(gw, gh));
  var ox = (d.w - gw * s) / 2, oy = (d.h - gh * s) / 2, g = "g" + uid().slice(1), first = null;
  bl.forEach(function(b0){
    var b = JSON.parse(JSON.stringify(b0)); b.id = uid(); b.grp = g;
    b.x = r1(ox + (b.x - x0) * s); b.y = r1(oy + (b.y - y0) * s); b.w = r1(b.w * s);
    if (b.h != null) b.h = r1(b.h * s); if (b.size != null) b.size = r1(b.size * s); if (b.fh > 0) b.fh = r1(b.fh * s); if (b.thick > 0) b.thick = r1(Math.max(0.5, b.thick * s)); if (b.radius > 0) b.radius = r1(b.radius * s);
    d.blocks.push(b); if (!first) first = b;
  });
  CUR.sel = first.id; CUR.set(ST); commit();
  toast((where || "") + vname(v) + " added as a group of " + bl.length + ". Drag it to move it all; Undo takes it away.");
  $("dl-studio").scrollIntoView({behavior:reduced() ? "auto" : "smooth"});
}
DL.addVersion = addVersion;
function openVersion(v, where){
  Object.keys(v.photos || {}).forEach(function(k){ PHOTOS[k] = v.photos[k]; });
  ST = JSON.parse(JSON.stringify(v.data)); CUR.set(ST); commit();
  toast((where || "") + vname(v) + " opened. Undo goes back.");
  $("dl-studio").scrollIntoView({behavior:reduced() ? "auto" : "smooth"});
}
DL.showFrom = showFrom;

/* ---------- save a version, export ---------- */
function thumb(st){ try { var c = CUR.card(st, 0.4, 360); return c.toDataURL("image/jpeg", 0.8); } catch(e){ return ""; } }
function saveVersion(){
  if (!ST) return;
  var v = {task:TASK ? TASK.id : "free", title:TASK ? TASK.title || "" : "", studio:TOOL, key:KEY, ts:Date.now(), data:JSON.parse(snap()), photos:usedPhotos(ST), thumb:thumb(ST), best:false};
  if (TASK && TASK.where){ v.where = TASK.where; if (TASK.ltitle) v.ltitle = TASK.ltitle; }
  saveNow();
  /* every version gets its own time (at least a second after the one before, so the list never shows two identical times) and a number */
  versions(v.task).then(function(vs){
    vs = vs.filter(function(x){ return x.studio === TOOL && (TASK || x.key === KEY); });
    var last = vs.length ? vs[vs.length - 1] : null;
    if (last && v.ts < last.ts + 1000) v.ts = last.ts + 1000;
    v.n = vs.reduce(function(m, x){ return Math.max(m, x.n || 0); }, vs.length) + 1;
    return putVersion(v);
  }).then(function(id){
    if (id == null){ toast("This version couldn’t be saved. The device’s storage may be full: export a PNG to keep a copy."); return null; }
    return prune(v.task, TOOL).then(function(){ return true; });
  }).then(function(ok){ if (!ok) return;
    var L = lst(), id = TASK ? TASK.id : "free", tk = L.tasks[id] = L.tasks[id] || {}; tk.n = (tk.n || 0) + 1; ICA.save();
    toast(DB.ok ? "Version saved on this device" : "Version kept until you close this page"); showVersions(); cmpSoon(0); showFrom(); nameBar(v);
  });
}
/* right after ☆ Save: a quick name field under the toolbar ("Version 3", selected, so typing replaces it). The version is
   already saved: ✓ OK or Enter keeps the name; Skip, Esc or tapping anywhere else keeps "Version N" (or the typed name). */
function nameBar(v){
  var nb = $("dl-vnb"); if (!nb) return; var dflt = "Version " + v.n, done = false;
  nb.innerHTML = '<label for="dl-vnbi" class="small"><b>✓ Saved.</b> Name it:</label><input type="text" id="dl-vnbi" maxlength="40" spellcheck="false" autocomplete="off" value="' + esc(dflt) + '"><button type="button" class="btn small primary" id="dl-vnbok">OK</button><button type="button" class="btn small" id="dl-vnbskip">Skip</button>';
  nb.hidden = false;
  var i = $("dl-vnbi");
  function close(keep){ if (done) return; done = true; var nm = cleanName(i.value); nb.hidden = true; nb.innerHTML = "";
    if (!keep || !nm || nm === dflt || nm === (v.name || "")) return; v.name = nm; VERS.forEach(function(o){ if (o.id === v.id) o.name = nm; });
    versions(v.task).then(function(vs){ var cur = vs.filter(function(o){ return o.id === v.id; })[0] || v; cur.name = nm; return putVersion(cur); }).then(function(){ showVersions(); showFrom(); toast("Saved as " + nm); }); }
  $("dl-vnbok").onclick = function(){ close(true); };
  $("dl-vnbskip").onpointerdown = function(e){ e.preventDefault(); }; $("dl-vnbskip").onclick = function(){ close(false); };
  $("dl-vnbok").onpointerdown = function(e){ e.preventDefault(); };
  i.onkeydown = function(e){ if (e.key === "Enter"){ e.preventDefault(); close(true); } else if (e.key === "Escape"){ e.preventDefault(); close(false); } };
  i.onblur = function(){ setTimeout(function(){ close(true); }, 0); };
  try { i.focus({preventScroll:true}); i.select(); } catch(e){}
}
DL.nameBar = function(){ return !$("dl-vnb").hidden; };
/* the PNG's name says what it is: task id, task title (or studio), and the saved version the page matches
   ("d1u14-l4-s3-Your-turn-poster-v3.png", "…-Before.png"); unsaved changes end in "-draft" */
function safeName(t){
  return String(t || "").normalize ? String(t).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/^Version (\d+)$/, "v$1").replace(/[^A-Za-z0-9_\u00C0-\u1FFF\u3040-\uD7FF\uF900-\uFDFF]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48).replace(/-+$/, "")
    : String(t || "").replace(/[^A-Za-z0-9_]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
}
function fileName(){
  var j = ST ? snap() : "", cur = null;
  for (var i = VERS.length - 1; i >= 0 && j; i--) if (JSON.stringify(VERS[i].data) === j){ cur = VERS[i]; break; }
  var parts = [TASK ? TASK.id : "design-lab", TASK ? TASK.title : TOOLS[TOOL].name, cur ? vname(cur) : "draft"].map(safeName).filter(Boolean);
  return parts.join("-") + ".png";
}
DL.fileName = fileName;
function exportBlob(){
  return new Promise(function(res, rej){
    try { var c = CUR.card(ST, 2); if (!c.toBlob){ rej(new Error("no toBlob")); return; } c.toBlob(function(b){ b ? res(b) : rej(new Error("empty")); }, "image/png"); } catch(e){ rej(e); }
  });
}
DL.exportBlob = exportBlob;
function exportPNG(){
  var b0 = $("dl-export"); b0.disabled = true;
  var go = CUR.beforeExport ? CUR.beforeExport() : Promise.resolve();
  go.then(exportBlob).then(function(b){
    var u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ try { URL.revokeObjectURL(u); } catch(e){} }, 4000);
    toast("PNG exported (" + Math.round(b.size / 1024) + " KB)");
  }).catch(function(){ toast("This browser couldn’t make the PNG. Try a current Chrome, Edge, Firefox or Safari."); }).then(function(){ b0.disabled = false; });
}

/* ---------- versions list: a thumbnail, a name the learner can change ("Before", "Try 2"), the time to the second,
   and "Compare with…", which opens the before/after wipe between any two saved versions ---------- */
var VERS = [];
function vname(v){ return (v.name && String(v.name).trim()) || "Version " + (v.n || VERS.indexOf(v) + 1); }
DL.vname = vname;
/* Compare with… also lists versions saved in other tasks (the ones "Start from a saved version…" reaches), grouped by task title */
var VALL = {}, VWHERE = {};
function otherTaskGroups(all){
  var here = TASK ? TASK.id : "free", groups = {}, order = [];
  all.filter(function(v){ return v.task !== here && v.data && family(v.studio) === family(TOOL); }).sort(function(a, b){ return b.ts - a.ts; })
    .forEach(function(v){ if (!groups[v.task]){ groups[v.task] = []; order.push(v.task); } groups[v.task].push(v); });
  var first = TASK && TASK.compare && groups[TASK.compare] ? [TASK.compare] : [];
  return first.concat(order.filter(function(k){ return first.indexOf(k) < 0; })).map(function(k){ return {task:k, label:taskLabel(k, groups[k]), vs:groups[k]}; });
}
/* a group of saved versions: "task title · Unit 14 · Lesson 4: lesson title", from the place the versions were saved with.
   Versions saved before the lab knew it (no where) fall back to the place read from the task id. */
function taskLabel(k, vs){
  if (k === "free") return "Free studio";
  var t = (vs.filter(function(v){ return v.title; })[0] || {}).title || "", w = vs.filter(function(v){ return v.where; })[0];
  var where = w ? w.where : TASK && k === TASK.id && TASK.where ? TASK.where : TASK && k === TASK.compare && TASK.cwhere ? TASK.cwhere : "";
  var lt = w ? w.ltitle || "" : TASK && k === TASK.id ? TASK.ltitle || "" : "";
  return where ? (t ? t + " · " : "") + where + (lt && lt !== t ? ": " + lt : "") : (t ? t + " · " : "") + cmpWhere(k);
}
DL.taskLabel = taskLabel;
function showVersions(){
  var box = $("dl-vlist"); if (!box) return;
  return Promise.all([versions(TASK ? TASK.id : "free"), allVersions()]).then(function(r){
    var vs = r[0].filter(function(v){ return v.studio === TOOL && (TASK || v.key === KEY); }), og = otherTaskGroups(r[1] || []); VERS = vs;
    VALL = {}; VWHERE = {}; vs.forEach(function(v){ VALL[v.id] = v; }); og.forEach(function(g){ g.vs.forEach(function(v){ VWHERE[v.id] = g.label; VALL[v.id] = v; }); });
    var otherOpts = og.map(function(g){ return '<optgroup label="Other tasks: ' + esc(g.label) + '">' + g.vs.map(function(o){ return '<option value="' + o.id + '">' + (o.best ? '★ ' : '') + esc(vname(o)) + ' · ' + esc(whenSec(o.ts)) + '</option>'; }).join("") + '</optgroup>'; }).join("");
    if (!vs.length){ box.innerHTML = '<p class="small muted">No saved versions yet. Tap <b>☆ Save version</b> to keep a snapshot. The lab keeps your 10 latest' + (TASK ? ' for this task' : ' for each studio') + ', plus the one you mark ★ best.' + (DB.ok ? '' : ' This browser won’t let the lab store them, so they’ll be gone when you close the page.') + '</p>'; vcmpClose(); return; }
    box.innerHTML = '<ul class="dl-vl">' + vs.slice().reverse().map(function(v){
      var others = vs.filter(function(o){ return o !== v; }).reverse();
      return '<li class="' + (v.best ? 'best' : '') + '" data-vid="' + v.id + '">' + (v.thumb ? '<img src="' + v.thumb + '" alt="Thumbnail of ' + esc(vname(v)) + '">' : '<span class="nothumb"></span>') + '<div class="vm">' +
        '<label class="dl-vname"><input type="text" data-vname="' + v.id + '" value="' + esc(v.name || "") + '" placeholder="' + esc(vname(v)) + '" maxlength="40" spellcheck="false" autocomplete="off" aria-label="Name this version, like Before or Try 2"></label>' +
        '<span class="small muted dl-vts"><time datetime="' + new Date(v.ts).toISOString() + '">' + esc(whenSec(v.ts)) + '</time>' + (v.best ? ' · <span class="dl-star">★ Best</span>' : '') + '</span>' +
        '<div class="row"><button class="btn small" data-vload="' + v.id + '">Open</button><button class="btn small' + (v.best ? ' on' : '') + '" data-vbest="' + v.id + '" aria-pressed="' + !!v.best + '">' + (v.best ? '★ Best' : '☆ Mark best') + '</button><button class="btn small" data-vdel="' + v.id + '" aria-label="Delete ' + esc(vname(v)) + '">Delete</button></div>' +
        (others.length || og.length ? '<label class="dl-vcw"><span class="small">Compare with…</span><select data-vcmp="' + v.id + '" aria-label="Compare ' + esc(vname(v)) + ' with another version"><option value="">Choose a version</option>' +
          (others.length ? (og.length ? '<optgroup label="This task">' : '') + others.map(function(o){ return '<option value="' + o.id + '">' + esc(vname(o)) + ' · ' + esc(whenSec(o.ts)) + '</option>'; }).join("") + (og.length ? '</optgroup>' : '') : '') + otherOpts + '</select></label>' : '') +
        '</div></li>';
    }).join("") + '</ul><p class="small muted">Give each version a name, like <i>Before</i> or <i>Try 2</i>. Saved on this device only: the 10 latest, plus your ★ best. ' + (TASK && /-after$/.test(TASK.id) ? '' : 'A later task can show your ★ best as its “before”.') + '</p>';
    var byId = {}; vs.forEach(function(v){ byId[v.id] = v; });
    qa("[data-vload]", box).forEach(function(b){ b.onclick = function(){ var v = byId[+b.getAttribute("data-vload")]; Object.keys(v.photos || {}).forEach(function(k){ PHOTOS[k] = v.photos[k]; }); openVersion(v); }; });
    qa("[data-vbest]", box).forEach(function(b){ b.onclick = function(){ var id = +b.getAttribute("data-vbest"), on = !byId[id].best; Promise.all(vs.map(function(v){ var nb = v.id === id ? on : false; if (!!v.best === nb) return null; v.best = nb; return putVersion(v); })).then(function(){ showVersions(); cmpSoon(0); }); }; });
    qa("[data-vdel]", box).forEach(function(b){ b.onclick = function(){ if (!confirm("Delete this version? This can’t be undone.")) return; var id = +b.getAttribute("data-vdel"); if (VCMP && (VCMP[0] === id || VCMP[1] === id)) vcmpClose(); delVersion(id).then(function(){ showVersions(); cmpSoon(0); }); }; });
    qa("[data-vname]", box).forEach(function(i){ var v = byId[+i.getAttribute("data-vname")];
      function keep(){ var nm = cleanName(i.value); if ((v.name || "") === nm) return; if (nm) v.name = nm; else delete v.name; putVersion(v).then(function(){ i.placeholder = vname(v); qa('[data-vcmp] option[value="' + v.id + '"]', box).forEach(function(o){ o.textContent = vname(v) + " · " + whenSec(v.ts); }); if (VCMP && (VCMP[0] === v.id || VCMP[1] === v.id)) showVcmp(VCMP[0], VCMP[1]); }); }
      i.onchange = keep; i.onblur = keep; i.onkeydown = function(e){ if (e.key === "Enter"){ e.preventDefault(); keep(); i.blur(); } }; });
    qa("[data-vcmp]", box).forEach(function(sel){ sel.onchange = function(){ var a = +sel.getAttribute("data-vcmp"), b = +sel.value; sel.value = ""; if (b) showVcmp(a, b, true); }; });
    if (VCMP && !(VALL[VCMP[0]] && VALL[VCMP[1]])) vcmpClose();
  });
}
DL.showVersions = showVersions;

/* the before/after wipe: two canvases, a line to drag and a slider. Used for a task's starting design and for two saved versions. */
function buildWipe(wrapEl, before, after, labels, ids, wipeRef){
  wrapEl.innerHTML = '<div class="dl-wipe" id="' + ids[0] + '" style="max-width:' + after.width / (after._px || 1) + 'px"><div class="aft"></div><div class="bef"></div><span class="tag l">' + esc(labels[0]) + '</span><span class="tag r">' + esc(labels[1]) + '</span><div class="line" aria-hidden="true"><span class="grip">⟷</span></div></div>' +
    '<label class="dl-sl"><span>Wipe</span><input type="range" id="' + ids[1] + '" min="0" max="100" value="' + wipeRef.v + '" aria-label="Show more of ' + esc(labels[0]) + ' or ' + esc(labels[1]) + '"></label>';
  var wp = $(ids[0]), sl = $(ids[1]); after.className = "c"; before.className = "c";
  wp.querySelector(".aft").appendChild(after); wp.querySelector(".bef").appendChild(before);
  function set(p){ wipeRef.v = clamp(p, 0, 100); wp.querySelector(".bef").style.clipPath = "inset(0 " + (100 - wipeRef.v) + "% 0 0)"; wp.querySelector(".line").style.left = wipeRef.v + "%"; sl.value = Math.round(wipeRef.v); }
  set(wipeRef.v);
  sl.oninput = function(){ set(+this.value); };
  var drag = false;
  wp.addEventListener("pointerdown", function(e){ drag = true; try { wp.setPointerCapture(e.pointerId); } catch(x){} mv(e); });
  wp.addEventListener("pointermove", function(e){ if (drag) mv(e); });
  wp.addEventListener("pointerup", function(){ drag = false; }); wp.addEventListener("pointercancel", function(){ drag = false; });
  function mv(e){ var r = wp.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); }
}
/* Compare with…: the older of the two versions is the "before" */
var VCMP = null, VWIPE = {v:50};
function vcmpClose(){ VCMP = null; var b = $("dl-vcmp"); if (b){ b.hidden = true; b.innerHTML = ""; } }
function showVcmp(a, b, scroll){
  var box = $("dl-vcmp"); if (!box) return;
  var A = VALL[a], B = VALL[b]; if (!A || !B || A === B) return;
  if (A.ts > B.ts){ var t = A; A = B; B = t; }
  VCMP = [A.id, B.id];
  [A, B].forEach(function(v){ Object.keys(v.photos || {}).forEach(function(k){ if (!PHOTOS[k]) PHOTOS[k] = v.photos[k]; }); });
  box.hidden = false;
  if (!showVcmp.ok && photosPending(A.data).concat(photosPending(B.data)).length){ return Promise.all([photosReady(A.data), photosReady(B.data)]).then(function(){ if (VCMP && VCMP[0] === A.id && VCMP[1] === B.id && !box.hidden){ showVcmp.ok = true; try { showVcmp(a, b, scroll); } finally { showVcmp.ok = false; } } }); }
  var S = STUDIO[A.studio] || CUR, wrapW = Math.min((box.clientWidth || 360) - 34, 720) || 320, px = Math.min(2, window.devicePixelRatio || 1);
  var after = (STUDIO[B.studio] || CUR).card(B.data, px, wrapW), ar = after.height / after.width, before = S.card(A.data, px, wrapW, ar); after._px = px;
  box.innerHTML = '<div class="dl-ph"><h2>Compare two versions</h2><button type="button" class="btn small" id="dl-vcmpx" aria-label="Close the comparison">✕ Close</button></div>' +
    '<p class="small muted">Drag the line: <b>' + esc(vname(A)) + '</b> (' + (VWHERE[A.id] ? esc(VWHERE[A.id]) + ', ' : '') + esc(whenSec(A.ts)) + ') on the left, <b>' + esc(vname(B)) + '</b> (' + (VWHERE[B.id] ? esc(VWHERE[B.id]) + ', ' : '') + esc(whenSec(B.ts)) + ') on the right.</p><div id="dl-vcmpw"></div>';
  buildWipe($("dl-vcmpw"), before, after, [vname(A), vname(B)], ["dl-vwipe", "dl-vwiper"], VWIPE);
  $("dl-vcmpx").onclick = function(){ vcmpClose(); try { $("dl-vers").scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"nearest"}); } catch(e){} };
  if (scroll) box.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"});
}
DL.compareVersions = showVcmp;

/* the photos a saved design uses, loaded before a compare view draws it (else they stay "Loading photo…" in the wipe) */
function photosPending(data){
  var srcs = {};
  (function walk(o){ if (!o || typeof o !== "object") return; if (typeof o.src === "string" && /^photo:/.test(o.src)) srcs[o.src] = 1; Object.keys(o).forEach(function(k){ if (o[k] && typeof o[k] === "object") walk(o[k]); }); })(data);
  return Object.keys(srcs).map(function(src){ imgFor(src); return IMGS[src.slice(6)]; }).filter(function(im){ return im && !im.complete; });
}
function photosReady(data){
  return Promise.all(photosPending(data).map(function(im){ return new Promise(function(res){ im.addEventListener("load", function(){ res(); }); im.addEventListener("error", function(){ res(); }); setTimeout(res, 6000); }); }));
}
DL.photosReady = photosReady;
/* ---------- before and after: the starting task's ★ best (else its latest version, else its working copy) wiped against this one ---------- */
var cmpT = null, CWIPE = {v:50};
function cmpSoon(ms){ clearTimeout(cmpT); cmpT = setTimeout(showCompare, ms == null ? 500 : ms); }
function startingWork(c){
  return versions(c).then(function(vs){
    var b = vs.filter(function(v){ return v.best; })[0] || vs[vs.length - 1];
    if (b) return {data:b.data, photos:b.photos, studio:b.studio, best:!!b.best, ts:b.ts, kind:b.best ? "best" : "latest"};
    var keys = [TOOL].concat(Object.keys(TOOLS).filter(function(k){ return k !== TOOL; }));
    return (function next(i){ if (i >= keys.length) return null; return getDraft(c + "|" + keys[i]).then(function(d){ return d && d.data ? {data:d.data, photos:d.photos, studio:d.studio || keys[i], ts:d.ts, kind:"draft"} : next(i + 1); }); })(0);
  });
}
function cmpWhere(c){ var m = c.match(/^[a-z]+\d*u(\d+)-l(\d+)/); return m ? "Unit " + m[1] + ", lesson " + m[2] : "the starting task"; }
/* the earlier version, named by the place the learner sees: "your Unit 1 flyer (Unit 1 · Lesson 1)". The place comes from
   the link's cw; without it only the unit is named (a lesson number read from the task id can be wrong). The noun is the
   last word of this task's title when it names a kind of design ("…redesign a plain event flyer" → flyer). */
var NOUNS = /^(flyer|poster|post|card|screen|page|cover|board|mark|logo|story|slide|announcement|layout|plan|palette|menu|sign|leaflet|brochure|banner|label|ticket|invitation|newsletter|spread)$/;
function cmpUnit(id){ var m = String(id || "").match(/^[a-z]+\d*u(\d+)-/); return m ? m[1] : ""; }
function cmpName(){
  var w = (String(TASK.title || "").toLowerCase().match(/([a-z]+)\W*$/) || [])[1] || "", noun = NOUNS.test(w) ? w : "design";
  var u = (TASK.cwhere.match(/^Unit (\d+)/) || [])[1] || cmpUnit(TASK.compare);
  return "your " + (u ? "Unit " + u + " " : "earlier ") + noun + (TASK.cwhere ? " (" + TASK.cwhere + ")" : "");
}
DL.cmpName = function(){ return TASK && TASK.compare ? cmpName() : ""; };
/* "starting point for next time" fits only a normal unit baseline: a same-unit "-after" task. A whole-track task
   (c= from another unit) or a comparison with another final has no next time. */
function cmpBaseline(){ return /-after$/.test(TASK.id) && TASK.compare === TASK.id.replace(/-after$/, "") && cmpUnit(TASK.id) === cmpUnit(TASK.compare); }
/* no peeking: the earlier version stays hidden until the learner taps "Show my earlier version" (remembered per task) */
function cmpKind(w){ return w.kind === "best" ? "your ★ best" : w.kind === "latest" ? "its latest saved version" : "its working copy"; }
function cmpShown(){ var t = lst().tasks[TASK.id]; return !!(t && t.cmpShown); }
function showCompare(){
  var box = $("dl-cmp"); if (!box || !TASK || !TASK.compare || !ST) { if (box) box.hidden = true; return; }
  box.hidden = false;
  var name = cmpName(), Name = name.charAt(0).toUpperCase() + name.slice(1);
  startingWork(TASK.compare).then(function(w){
    if (!$("dl-cmp")) return;
    if (!w){
      if (box.querySelector("#dl-cmpok")) return;
      box.innerHTML = '<h2>Before and after</h2><div class="note" id="dl-cmpnone"><p>' + esc(Name) + ' isn’t on this device. Work stays on the device where you made it.</p>' +
        '<p>You can carry on anyway: do today’s task here. ' + (cmpBaseline() ? 'It becomes your starting point for next time.' : 'Then compare it with a screenshot of your earlier version from the other device, or with the page the task starts from.') + '</p>' +
        '<div class="row"><button type="button" class="btn small primary" id="dl-cmpgo">Carry on without it</button></div></div>';
      $("dl-cmpgo").onclick = function(){ box.innerHTML = '<h2>Before and after</h2><p class="small muted" id="dl-cmpok">' + esc(Name) + ' isn’t on this device, so there is nothing to compare here. Carry on with today’s task.</p>'; try { $("dl-studio").scrollIntoView({behavior:reduced() ? "auto" : "smooth"}); } catch(e){} };
      return;
    }
    var kind = cmpKind(w);
    if (!cmpShown()){
      box.innerHTML = '<h2>Before and after</h2><p class="small muted" id="dl-cmphid">' + esc(Name) + ' is saved on this device (' + kind + ', ' + esc(when(w.ts)) + '). It stays hidden, so it doesn’t steer today’s work. Show it when you’re ready to compare.</p>' +
        '<div class="row"><button type="button" class="btn small" id="dl-cmpshow">Show my earlier version</button></div>';
      $("dl-cmpshow").onclick = function(){ var t = lst().tasks[TASK.id] = lst().tasks[TASK.id] || {}; t.cmpShown = 1; ICA.save(true); showCompare(); };
      return;
    }
    Object.keys(w.photos || {}).forEach(function(k){ if (!PHOTOS[k]) PHOTOS[k] = w.photos[k]; });
    return Promise.all([photosReady(w.data), photosReady(ST)]).then(function(){ return w; });
  }).then(function(w){
    if (!w || !$("dl-cmp") || !ST || !cmpShown()) return;
    var S = STUDIO[w.studio] || CUR, wrapW = Math.min(box.clientWidth - 34, 720) || 320;
    var px = Math.min(2, window.devicePixelRatio || 1), after = CUR.card(ST, px, wrapW), ar = after.height / after.width, before = S.card(w.data, px, wrapW, ar);
    after._px = px;
    box.innerHTML = '<h2>Before and after</h2><p class="small muted">Drag the line to compare ' + esc(name) + ' (' + cmpKind(w) + ', ' + esc(when(w.ts)) + ') with this one.</p><div id="dl-cmpw"></div>';
    buildWipe($("dl-cmpw"), before, after, ["Before", "After"], ["dl-wipe", "dl-wiper"], CWIPE);
  });
}

/* ---------- copying text ---------- */
function copy(t){
  function done(){ toast("Copied " + t); }
  function old(){ try { var ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); var ok = document.execCommand("copy"); ta.remove(); if (ok) done(); else toast("Couldn’t copy. Select the text and copy it yourself: " + t); } catch(e){ toast("Couldn’t copy. Select the text and copy it yourself: " + t); } }
  try { if (navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(done, old); return; } } catch(e){}
  old();
}

/* ---------- canvas helpers ---------- */
function mkCanvas(w, h){ var c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
function rrect(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r || 0, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r); ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.closePath(); }
var UIFONT = '"Bricolage Grotesque", "Atkinson Hyperlegible", system-ui, sans-serif', BODYFONT = '"Atkinson Hyperlegible", system-ui, sans-serif', MONOFONT = '"JetBrains Mono", ui-monospace, monospace';
var HASLS = (function(){ try { return "letterSpacing" in document.createElement("canvas").getContext("2d"); } catch(e){ return false; } })();
function isRTL(t){ return /[֐-ࣿיִ-﷿ﹰ-﻿]/.test(t); }
function isCJK(t){ return /[぀-ヿ㐀-鿿豈-﫿＀-￯]/.test(t); }
/* break text into lines that fit width w. Lines break only between words (CJK: between characters), never inside a word.
   A word wider than w stays whole on its own line and sticks out (WRAPOVER names it, so the lab can warn);
   with hyph, such a word is split with a hyphen instead. */
var WRAPOVER = "";
function wrap(ctx, text, w, track, hyph){
  var out = []; WRAPOVER = "";
  function mw(s){ return ctx.measureText(s).width + (HASLS ? 0 : track * s.length); }
  String(text == null ? "" : text).split("\n").forEach(function(par){
    if (!par){ out.push(""); return; }
    var toks = isCJK(par) ? par.match(/[぀-ヿ㐀-鿿豈-﫿＀-￯][、。，．」』）！？ー]*|[^぀-ヿ㐀-鿿豈-﫿＀-￯]+/g) || [par] : par.split(/(\s+)/);
    var line = "";
    toks.forEach(function(t){
      if (!t) return;
      var tryL = line + t;
      if (mw(tryL.replace(/\s+$/, "")) <= w || !line.trim()){
        if (!line.trim() && !/^\s+$/.test(t) && mw(t) > w && t.length > 1){
          if (hyph){ var cur = ""; for (var i = 0; i < t.length; i++){ if (cur.length > 1 && i < t.length - 1 && mw(cur + t[i] + "-") > w){ out.push(cur + "-"); cur = ""; } cur += t[i]; } line = cur; }
          else { if (!WRAPOVER) WRAPOVER = t.trim(); line = t; }
        }
        else line = tryL;
      } else { out.push(line.replace(/\s+$/, "")); line = /^\s+$/.test(t) ? "" : t; if (mw(t) > w && t.length > 1){ if (hyph){ var c2 = ""; for (var j = 0; j < t.length; j++){ if (c2.length > 1 && j < t.length - 1 && mw(c2 + t[j] + "-") > w){ out.push(c2 + "-"); c2 = ""; } c2 += t[j]; } line = c2; } else if (!WRAPOVER) WRAPOVER = t.trim(); } }
    });
    out.push(line.replace(/\s+$/, ""));
  });
  return out;
}
function setLS(ctx, px){ if (HASLS) try { ctx.letterSpacing = px + "px"; } catch(e){} }
/* one line of text. align is where the line sits in the box (canvas "left" and "right" mean the box's edges in either
   writing direction). A justified line spreads its words over the full width w: left to right, or for right-to-left
   scripts (Arabic, Hebrew) from the right edge leftward, so the first word starts at the right edge and the last ends at the left. */
function drawLine(ctx, s, x, y, track, align, w, justify, rtl){
  var words = justify ? s.split(" ").filter(function(q){ return q; }) : [];
  if (words.length > 1){
    var tw = 0; words.forEach(function(q){ tw += ctx.measureText(q).width; });
    var gap = Math.max(0, (w - tw) / (words.length - 1)), cx;
    if (rtl){ ctx.textAlign = "right"; cx = x + w; words.forEach(function(q){ ctx.fillText(q, cx, y); cx -= ctx.measureText(q).width + gap; }); }
    else { ctx.textAlign = "left"; cx = x; words.forEach(function(q){ ctx.fillText(q, cx, y); cx += ctx.measureText(q).width + gap; }); }
    return;
  }
  ctx.textAlign = align === "center" || align === "right" ? align : "left";
  if (!track || HASLS){ ctx.fillText(s, align === "center" ? x + w / 2 : align === "right" ? x + w : x, y); return; }
  var full = ctx.measureText(s).width + track * s.length, sx = align === "center" ? x + (w - full) / 2 : align === "right" ? x + w - full : x;
  ctx.textAlign = "left"; for (var i = 0; i < s.length; i++){ ctx.fillText(s[i], sx, y); sx += ctx.measureText(s[i]).width + track; }
}
/* set a block of text: returns its height. o: {font, weight, size, lh, color, align, track(1/1000 em), caps, italic} */
function setText(ctx, text, x, y, w, o, measureOnly){
  var size = o.size || 16, L = size * (o.lh || 1.3), tr = (o.track || 0) / 1000 * size, t = o.caps ? String(text || "").toUpperCase() : String(text || "");
  var it = o.italic && hasItalic(o.font) ? "italic " : "", f0 = it + fw(o.font, o.weight) + " " + size + "px " + fam(o.font), bw = o.bold1 ? boldW(o.font, o.weight) : 0, fB = bw ? it + bw + " " + size + "px " + fam(o.font) : f0;
  ctx.font = f0;
  setLS(ctx, tr);
  /* Bold first line: the words before the first line break are set bolder (a run-in heading); the rest as usual */
  var lines, nB = 0, rtl = isRTL(t);
  if (bw){ var cut = t.indexOf("\n"), head = cut < 0 ? t : t.slice(0, cut); ctx.font = fB; var hl = wrap(ctx, head, w, tr, o.hyph), ov = WRAPOVER; ctx.font = f0; lines = cut < 0 ? hl : hl.concat(wrap(ctx, t.slice(cut + 1), w, tr, o.hyph)); if (ov) WRAPOVER = ov; nB = hl.length; }
  else lines = wrap(ctx, t, w, tr, o.hyph);
  setText.lines = lines; setText.over = WRAPOVER; setText.nB = nB;
  if (!measureOnly){
    var m = ctx.measureText("Hg"), asc = m.fontBoundingBoxAscent || size * 0.8, des = m.fontBoundingBoxDescent || size * 0.22;
    ctx.fillStyle = o.color || "#222"; ctx.textBaseline = "alphabetic";
    try { ctx.direction = rtl ? "rtl" : "ltr"; } catch(e){}
    /* justified text: every line but a paragraph's last fills the width; the last line sits at the start side (left, or right for RTL) */
    var al = o.align || (rtl ? "right" : "left"), la = al === "justify" ? (rtl ? "right" : "left") : al;
    lines.forEach(function(s, i){ var by = y + i * L + (L - (asc + des)) / 2 + asc; if (nB) ctx.font = i < nB ? fB : f0; drawLine(ctx, s, x, by, HASLS ? 0 : tr, la, w, al === "justify" && i < lines.length - 1 && i !== nB - 1 && !!s && lines[i + 1] !== "", rtl); });
    ctx.font = f0;
    try { ctx.direction = "ltr"; } catch(e){}
  }
  setLS(ctx, 0);
  return lines.length * L;
}

/* =====================================================================
   COLOR STUDIO
   ===================================================================== */
var MODES = [
  ["complementary", "Complementary", "Opposite colors on the wheel: strong contrast and energy. Use one as the main color and the other as an accent."],
  ["analogous", "Analogous", "Neighbors on the wheel: calm and natural, like a sunset or a forest. Add a dark or light color for contrast."],
  ["triadic", "Triadic", "Three colors evenly spaced around the wheel: lively and balanced. Let one lead and the others support."],
  ["split", "Split", "One color plus the two neighbors of its opposite: contrast that is gentler than complementary."],
  ["tetradic", "Tetradic", "Two pairs of opposites (a rectangle on the wheel): rich, but hard to balance. Keep one color in charge."],
  ["mono", "Monochrome", "One hue in different lightness and strength: tidy and elegant, but check that the contrast is enough."]
];
var SIMS = [["none", "Typical vision", ""], ["protan", "Protanopia", "No working red-sensitive cones: reds look dark and close to green."], ["deutan", "Deuteranopia", "No working green-sensitive cones: the most common type of red–green color blindness."], ["tritan", "Tritanopia", "No working blue-sensitive cones (rare): blue and green, and yellow and pink, get confused."], ["achroma", "Achromatopsia", "No color vision at all (very rare): only lightness is left. A good test of value contrast."]];
var SIMPLAIN = {protan:"red-blind", deutan:"green-blind", tritan:"blue-blind", achroma:"no color"};
function hsv(h, s, v){ return {h:(h % 360 + 360) % 360, s:clamp(s, 0, 100), v:clamp(v, 0, 100)}; }
function harmony(st){
  var H = st.h, S = st.s, V = st.v, sp = st.spread || 30, m = st.mode, lt = Math.min(100, V + 12);
  if (m === "analogous") return {base:2, c:[hsv(H - 2 * sp, S, V), hsv(H - sp, S, V), hsv(H, S, V), hsv(H + sp, S, V), hsv(H + 2 * sp, S, V)]};
  if (m === "complementary") return {base:0, c:[hsv(H, S, V), hsv(H, S * 0.4, lt), hsv(H, S, V * 0.55), hsv(H + 180, S, V), hsv(H + 180, S * 0.4, lt)]};
  if (m === "triadic") return {base:0, c:[hsv(H, S, V), hsv(H + 120, S, V), hsv(H + 240, S, V), hsv(H, S * 0.3, lt), hsv(H + 240, S, V * 0.5)]};
  if (m === "split") return {base:0, c:[hsv(H, S, V), hsv(H + 180 - sp, S, V), hsv(H + 180 + sp, S, V), hsv(H, S * 0.3, lt), hsv(H, S, V * 0.5)]};
  if (m === "tetradic") return {base:0, c:[hsv(H, S, V), hsv(H + 2 * sp, S, V), hsv(H + 180, S, V), hsv(H + 180 + 2 * sp, S, V), hsv(H, S * 0.3, lt)]};
  return {base:0, c:[hsv(H, S, V), hsv(H, S * 0.55, Math.min(100, V + 8)), hsv(H, S * 0.22, Math.min(100, V + 14)), hsv(H, S, V * 0.68), hsv(H, Math.min(100, S * 1.05), V * 0.38)]};
}
/* Two kinds of palette:
   - a wheel palette (src "harmony"): made from the harmony, the main color and Brightness. A locked color (st.locks[i]) keeps the
     color stored in st.fix[i] while the wheel moves. Changing one color by hand locks it.
   - your own palette (src "photo", the old name, kept so saved work still opens): from a photo, a saved palette or colors you added.
     Nothing replaces it until the learner taps "Use the wheel again". The wheel then moves one dot (one color) at a time, and
     Brightness changes every unlocked color. */
function isOwn(st){ return !!(st && st.src === "photo" && st.photo && st.photo.length); }
function paletteOf(st){
  if (isOwn(st)) return st.photo.slice();
  var L = st.locks || [], F = st.fix || [];
  return harmony(st).c.map(function(c, i){ return L[i] && normHex(F[i]) ? normHex(F[i]) : rgb2hex(hsv2rgb(c.h, c.s, c.v)); });
}
DL.paletteOf = paletteOf;
function sharedPalette(){ var p = lst().cur; return p && p.length ? p : ["#1d3b3a", "#e07a4d", "#f2b84b", "#f3e2c7", "#2f6f73"]; }

var Color = {id:"color"};
var CSECS = [["wheel", "Wheel"], ["photo", "From a photo"], ["contrast", "Contrast"], ["vision", "Color vision"]];
Color.init = function(){ return {h:16, s:68, v:88, mode:"complementary", spread:30, src:"harmony", photo:null, locks:[], fix:[], fg:"#2e1d15", bg:"#fff7ec", sim:"none", sel:0}; };
var MAXCOLS = 8;
/* change color i by hand: in your own palette it simply changes; on the wheel it is locked, so the wheel won't move it */
function setColor(i, hex){ hex = normHex(hex); if (!hex) return false; if (isOwn(ST)) ST.photo[i] = hex; else { ST.fix = ST.fix || []; ST.locks = ST.locks || []; ST.fix[i] = hex; ST.locks[i] = true; } return true; }
function toggleLock(i){ ST.locks = ST.locks || []; var on = !ST.locks[i]; if (!isOwn(ST)){ ST.fix = ST.fix || []; if (on) ST.fix[i] = paletteOf(ST)[i]; } ST.locks[i] = on; return on; }
function ownFrom(pal){ ST.photo = pal.slice(); ST.src = "photo"; }
Color.mount = function(root){
  var self = this; self.root = root; self.photoPx = null; self.photoImg = null; self._wk = self._mini = self._simT = null;
  root.innerHTML = '<div class="dl-chips dl-secs" id="c-secs" role="group" aria-label="Color Studio tools">' + CSECS.map(function(c){ return '<button type="button" data-csec="' + c[0] + '" aria-pressed="false" aria-controls="c-s-' + c[0] + '">' + c[1] + '</button>'; }).join("") + '</div>' +
    '<div class="dl-cols dl-ccols">' +
    '<div class="dl-col">' +
      '<section class="dl-panel dl-cs" data-cs="wheel" id="c-s-wheel" aria-labelledby="c-wh"><div class="dl-ph"><h2 id="c-wh">Color wheel</h2><button class="btn small" id="c-rand">🎲 Random harmony</button></div>' +
        '<div class="dl-chips" id="c-modes" role="group" aria-label="Harmony">' + MODES.map(function(m){ return '<button type="button" data-mode="' + m[0] + '" aria-pressed="false">' + m[1] + '</button>'; }).join("") + '</div>' +
        '<p class="small dl-tip" id="c-modetip" aria-live="polite"></p>' +
        '<div class="dl-ownbar" id="c-ownbar" hidden><button type="button" class="btn small primary" id="c-wheel1">↺ Use the wheel again</button><span class="small muted">Locked colors stay.</span></div>' +
        '<div class="dl-wheelwrap"><div class="dl-wheel" id="c-wheel"><canvas id="c-wc" aria-hidden="true"></canvas><svg id="c-wl" class="dl-wlines" viewBox="0 0 100 100" aria-hidden="true"></svg><div id="c-handles"></div></div></div>' +
        '<div class="dl-sls"><label class="dl-sl"><span>Brightness</span><input type="range" id="c-v" min="12" max="100" step="1"><output id="c-vo"></output></label>' +
        '<label class="dl-sl" id="c-spw"><span>Spread</span><input type="range" id="c-sp" min="10" max="60" step="1"><output id="c-spo"></output></label></div>' +
        '<p class="small muted">Drag the big dot to choose your main color; the others follow. This wheel mixes screen light (RGB), so red is opposite cyan. A painter’s wheel (red, yellow, blue) puts red opposite green.</p>' +
      '</section>' +
      '<section class="dl-panel dl-cs" data-cs="photo" id="c-s-photo" aria-labelledby="c-pp"><h2 id="c-pp">Palette from a photo</h2>' +
        '<p class="small muted">Choose a photo and the lab finds its main colors. The photo stays on your device and is not saved: the lab keeps only the colors.</p>' +
        '<div class="row"><label class="btn small dl-file">📷 Choose a photo<input type="file" id="c-file" accept="image/*"></label><div class="dl-chips" role="group" aria-label="How many colors"><button type="button" data-k="5" aria-pressed="true">5 colors</button><button type="button" data-k="6" aria-pressed="false">6 colors</button></div></div>' +
        '<div class="dl-photo" id="c-photo" hidden><canvas id="c-phc" aria-label="Your photo"></canvas><div class="dl-strip big" id="c-phsw"></div><div class="row"><button class="btn small primary" id="c-phuse">Use these colors</button><button class="btn small" id="c-phback">Back to the wheel</button></div></div>' +
      '</section>' +
      '<section class="dl-panel dl-cs" data-cs="contrast" id="c-s-contrast" aria-labelledby="c-ch"><h2 id="c-ch">Contrast checker</h2>' +
        '<div class="dl-pair2"><div class="dl-pick"><label for="c-fgt">Text color</label><div class="dl-pin"><input type="color" id="c-fgc" aria-label="Pick the text color"><input type="text" id="c-fgt" maxlength="7" spellcheck="false" autocomplete="off"></div><div class="dl-mini" data-for="fg"></div></div>' +
        '<button class="btn small dl-swap" id="c-swap" aria-label="Swap text and background colors" title="Swap">⇄</button>' +
        '<div class="dl-pick"><label for="c-bgt">Background</label><div class="dl-pin"><input type="color" id="c-bgc" aria-label="Pick the background color"><input type="text" id="c-bgt" maxlength="7" spellcheck="false" autocomplete="off"></div><div class="dl-mini" data-for="bg"></div></div></div>' +
        '<div class="dl-sample" id="c-sample"><b class="lg">Large text: 24 px</b><p>Normal text at 16 px. Can you read this easily, in sunlight, on an old phone, or with tired eyes?</p></div>' +
        '<div class="dl-ratio"><b id="c-ratio">–</b><span>: 1 contrast ratio</span></div><p class="small dl-under" id="c-under" hidden></p>' +
        '<div class="dl-badges" id="c-badges"></div><p class="sr-only" id="c-live" role="status" aria-live="polite"></p>' +
        '<div id="c-fix"></div>' +
        '<p class="small muted">The web’s accessibility guidelines (WCAG 2.2) ask for at least 4.5 : 1 for normal text (level AA) and 3 : 1 for large text: 24 px and up, or 18.66 px (14 pt) and up in bold. The stricter level AAA asks for 7 : 1 and 4.5 : 1.</p>' +
      '</section>' +
      '<section class="dl-panel dl-cs" data-cs="vision" id="c-s-vision" aria-labelledby="c-sh"><h2 id="c-sh">Color-vision simulator</h2>' +
        '<div class="dl-chips" id="c-sims" role="group" aria-label="Simulate">' + SIMS.map(function(s){ return '<button type="button" data-sim="' + s[0] + '" aria-pressed="false">' + s[1] + (SIMPLAIN[s[0]] ? ' <span class="dl-simp">(' + SIMPLAIN[s[0]] + ')</span>' : '') + '</button>'; }).join("") + '</div>' +
        '<p class="small dl-tip" id="c-simtip"></p>' +
        '<div class="dl-simrow"><span class="small">Typical</span><div class="dl-strip" id="c-simA"></div></div><div class="dl-simrow"><span class="small" id="c-simlab">Simulated</span><div class="dl-strip" id="c-simB"></div></div>' +
        '<div class="dl-sample sm" id="c-simsample"><b>Can you still read this?</b> Text and background, simulated.</div>' +
        '<canvas id="c-simph" class="dl-simph" hidden aria-label="Your photo, simulated"></canvas>' +
        '<p class="small muted">Simulations are approximate (Machado, Oliveira and Fernandes, 2009). Red–green color blindness is common: about 1 in 12 men and 1 in 200 women of Northern European ancestry. Never use color alone to carry meaning; add a label, icon or pattern too.</p>' +
      '</section>' +
    '</div><div class="dl-col dl-palcol">' +
      '<section class="dl-panel" aria-labelledby="c-ph"><div class="dl-ph"><h2 id="c-ph">Your palette</h2><span class="small muted" id="c-src"></span></div>' +
        '<div class="dl-swatches" id="c-sw" role="group" aria-label="Palette colors"></div>' +
        '<div class="row dl-addrow"><button type="button" class="btn small" id="c-add" aria-expanded="false" aria-controls="c-addf">＋ Add my own colors</button><span class="small muted">Tap a color to change it or lock it.</span></div>' +
        '<div class="dl-addf" id="c-addf" hidden><span class="small"><b>Add a color</b>: pick one, or type a code like #5A3A22.</span><div class="dl-pin"><input type="color" id="c-addc" value="#5a3a22" aria-label="Pick a color to add"><input type="text" id="c-addt" maxlength="7" spellcheck="false" autocomplete="off" placeholder="#5A3A22" aria-label="Color code to add, like #5A3A22"><button type="button" class="btn small primary" id="c-addok">Add</button><button type="button" class="btn small" id="c-addx">Done</button></div><p class="small muted" id="c-addmsg" aria-live="polite"></p></div>' +
        '<div class="dl-read" id="c-read"><span class="dl-bigsw" id="c-big"></span><div class="dl-codes" id="c-codes"></div></div>' +
        '<div class="row dl-use"><span class="small muted">Tap a code to copy it.</span><button type="button" class="btn small" data-use="fg">Use as text color</button><button type="button" class="btn small" data-use="bg">Use as background</button></div>' +
        '<div class="dl-edit" id="c-edit" role="group" aria-labelledby="c-edh"><div class="dl-ph"><span class="small" id="c-edh"><b>Change this color</b></span><button type="button" class="btn small" id="c-lock" aria-pressed="false">🔓 Lock</button></div>' +
          '<div class="dl-pin"><input type="color" id="c-edc" aria-label="Pick a new color for this swatch"><input type="text" id="c-edt" maxlength="7" spellcheck="false" autocomplete="off" aria-label="Type a new color code for this swatch, like #5A3A22"><button type="button" class="btn small" id="c-del">Remove</button></div>' +
          '<div class="dl-sls"><label class="dl-sl"><span>Brightness</span><input type="range" id="c-edv" min="0" max="100" step="1"><output id="c-edvo"></output></label></div>' +
          '<p class="small muted" id="c-ednote"></p></div>' +
        '<div class="row"><button class="btn small" id="c-save">♥ Save this palette</button><span class="small muted">The Layout Studio and Poster Desk use your latest palette.</span></div>' +
        '<div id="c-saved"></div>' +
      '</section>' +
    '</div></div>';
  /* modes */
  /* your own palette is never replaced by a harmony, Random or the wheel: only "Use the wheel again" goes back */
  function ownKept(){ if (!isOwn(ST)) return false; toast("Your own palette is kept. To make a palette from the wheel, tap ↺ Use the wheel again."); return true; }
  qa("[data-mode]", root).forEach(function(b){ b.onclick = function(){ if (ownKept()) return; ST.mode = b.getAttribute("data-mode"); if (ST.mode === "split" || ST.mode === "tetradic") ST.spread = clamp(ST.spread, 10, 45); self.update(true); commit(); }; });
  $("c-rand").onclick = function(){ if (ownKept()) return; var m = MODES[Math.floor(Math.random() * MODES.length)][0]; ST.mode = m; ST.h = Math.floor(Math.random() * 360); ST.s = Math.round(45 + Math.random() * 40); ST.v = Math.round(68 + Math.random() * 28); ST.spread = Math.round(18 + Math.random() * 22); self.update(true); commit(); buzz(); };
  /* Brightness: on the wheel it sets the harmony's brightness; on your own palette it makes every unlocked color lighter or
     darker together (worked out from the colors as they were when the slider started moving) */
  $("c-v").oninput = function(){
    var v = +this.value;
    if (isOwn(ST)){
      if (!self.vs) self.vs = {v0:ST.v, cols:ST.photo.slice()};
      var v0 = self.vs.v0, L = ST.locks || [];
      ST.photo = self.vs.cols.map(function(c, i){ if (L[i]) return c; var q = rgb2hsv(hex2rgb(c)), V = q[2]; V = v <= v0 ? V * v / Math.max(1, v0) : V + (100 - V) * (v - v0) / Math.max(1, 100 - v0); return rgb2hex(hsv2rgb(q[0], q[1], clamp(V, 0, 100))); });
    }
    ST.v = v; self.update(false);
  };
  $("c-v").onchange = function(){ self.vs = null; commit(); };
  $("c-sp").oninput = function(){ ST.spread = +this.value; self.update(false); }; $("c-sp").onchange = commit;
  $("c-wheel1").onclick = function(){ self.useWheel(); };
  /* Add my own colors */
  function addForm(open){ $("c-addf").hidden = !open; $("c-add").setAttribute("aria-expanded", String(open)); if (open){ $("c-addmsg").textContent = ""; try { $("c-addt").focus({preventScroll:true}); } catch(e){} } }
  $("c-add").onclick = function(){ addForm($("c-addf").hidden); };
  $("c-addx").onclick = function(){ addForm(false); };
  $("c-addc").oninput = function(){ $("c-addt").value = this.value.toUpperCase(); };
  $("c-addt").oninput = function(){ var h = normHex(this.value.trim()); if (h && /^#?[0-9a-f]{6}$/i.test(this.value.trim())) $("c-addc").value = h; };
  $("c-addt").onkeydown = function(e){ if (e.key === "Enter"){ e.preventDefault(); $("c-addok").onclick(); } };
  $("c-addok").onclick = function(){
    var raw = $("c-addt").value.trim(), h = normHex(raw || $("c-addc").value);
    if (!h){ $("c-addmsg").textContent = "Type a color code like #5A3A22, or pick one."; return; }
    var pal = paletteOf(ST);
    if (pal.length >= MAXCOLS){ $("c-addmsg").textContent = "A palette holds up to " + MAXCOLS + " colors. Remove one first."; return; }
    var was = isOwn(ST); ownFrom(pal.concat([h])); ST.sel = ST.photo.length - 1; self.update(true); commit(); buzz();
    $("c-addmsg").textContent = "Added " + h.toUpperCase() + "." + (was ? "" : " Your palette is now your own: the wheel won’t replace it.") + " Add another, or tap Done.";
    $("c-addt").value = "";
  };
  /* Change this color: picker, code, its own brightness, lock, remove */
  function selI(){ return clamp(ST.sel || 0, 0, paletteOf(ST).length - 1); }
  $("c-edc").oninput = function(){ if (setColor(selI(), this.value)) self.update(false); };
  $("c-edc").onchange = function(){ commit(); };
  $("c-edt").onchange = function(){ if (setColor(selI(), this.value.trim())){ self.update(false); commit(); } else { toast("Type a color code like #5A3A22"); this.value = paletteOf(ST)[selI()].toUpperCase(); } };
  $("c-edt").onkeydown = function(e){ if (e.key === "Enter"){ e.preventDefault(); this.onchange(); } };
  $("c-edv").oninput = function(){ var i = selI(); if (!self.ev || self.ev.i !== i){ var q = rgb2hsv(hex2rgb(paletteOf(ST)[i])); self.ev = {i:i, h:q[0], s:q[1]}; } setColor(i, rgb2hex(hsv2rgb(self.ev.h, self.ev.s, +this.value))); self.update(false); };
  $("c-edv").onchange = function(){ self.ev = null; commit(); };
  $("c-lock").onclick = function(){ var on = toggleLock(selI()); self.update(false); commit(); toast(on ? "Locked: this color stays when you move the wheel or Brightness." : "Unlocked: this color follows the wheel again."); };
  $("c-del").onclick = function(){ if (!isOwn(ST) || ST.photo.length <= 2) return; var i = selI(); ST.photo.splice(i, 1); if (ST.locks) ST.locks.splice(i, 1); ST.sel = Math.max(0, i - 1); self.update(true); commit(); };
  /* contrast */
  function setC(k, v){ var c = hex2rgb(v); if (!c || !ST || CUR !== self) return false; ST[k] = rgb2hex(c); self.contrastUI(); return true; }
  $("c-fgc").oninput = function(){ setC("fg", this.value); }; $("c-fgc").onchange = commit;
  $("c-bgc").oninput = function(){ setC("bg", this.value); }; $("c-bgc").onchange = commit;
  $("c-fgt").onchange = function(){ if (setC("fg", this.value)) commit(); else { this.value = ST.fg; toast("Type a hex color like #1f5a5c"); } };
  $("c-bgt").onchange = function(){ if (setC("bg", this.value)) commit(); else { this.value = ST.bg; toast("Type a hex color like #fffaf2"); } };
  $("c-swap").onclick = function(){ var t = ST.fg; ST.fg = ST.bg; ST.bg = t; self.contrastUI(); commit(); };
  root.addEventListener("click", function(e){
    var m = e.target.closest("[data-pickc]"); if (m){ ST[m.getAttribute("data-pickc")] = m.getAttribute("data-c"); self.contrastUI(); commit(); return; }
    var f = e.target.closest("[data-fix]"); if (f){ ST.fg = f.getAttribute("data-fix"); self.contrastUI(); commit(); toast("Text color changed to " + ST.fg); return; }
    var cp = e.target.closest("[data-copy]"); if (cp){ copy(cp.getAttribute("data-copy")); return; }
    var sw = e.target.closest("[data-sw]"); if (sw){ ST.sel = +sw.getAttribute("data-sw"); self.swatches(false); commit(); return; }
    var use = e.target.closest("[data-use]"); if (use){ var col = paletteOf(ST)[ST.sel || 0]; if (col){ ST[use.getAttribute("data-use")] = col; self.contrastUI(); commit(); } return; }
    var lp = e.target.closest("[data-loadpal]"); if (lp){ var p = lst().palettes[+lp.getAttribute("data-loadpal")]; if (p){ ownFrom(p.colors); ST.locks = []; ST.sel = 0; self.update(true); commit(); toast("Palette loaded. The wheel won’t replace it: tap ↺ Use the wheel again when you want a new one."); } return; }
    var dp = e.target.closest("[data-delpal]"); if (dp){ lst().palettes.splice(+dp.getAttribute("data-delpal"), 1); ICA.save(); self.saved(); return; }
  });
  $("c-save").onclick = function(){ var L = lst(); L.palettes.unshift({colors:paletteOf(ST), ts:Date.now(), mode:ST.src === "photo" ? "photo" : ST.mode}); L.palettes = L.palettes.slice(0, 24); ICA.save(); self.saved(); toast("Palette saved"); buzz(); };
  qa("[data-sim]", root).forEach(function(b){ b.onclick = function(){ ST.sim = b.getAttribute("data-sim"); self.simUI(true); commit(); }; });
  /* photo */
  var K = 5;
  qa("[data-k]", root).forEach(function(b){ b.onclick = function(){ K = +b.getAttribute("data-k"); qa("[data-k]", root).forEach(function(x){ x.setAttribute("aria-pressed", String(x === b)); }); if (self.photoPx) self.runK(K); }; });
  $("c-file").onchange = function(){ var f = this.files && this.files[0]; if (f) self.photo(f, K); this.value = ""; };
  $("c-phuse").onclick = function(){ if (!self.photoCols) return; ownFrom(self.photoCols); ST.locks = []; ST.sel = 0; self.update(true); commit(); toast("Your palette now uses the photo’s colors"); };
  $("c-phback").onclick = function(){ if (isOwn(ST)) self.useWheel(); else { $("c-photo").hidden = true; } };
  this.wheelBind();
  this.ro = function(){ self.drawWheel(); }; window.addEventListener("resize", this.ro);
  qa("[data-csec]", root).forEach(function(b){ b.onclick = function(){ self.section(b.getAttribute("data-csec"), true); }; });
  this.section(lst().csec, false);
};
/* the Color Studio shows one tool at a time (Wheel, From a photo, Contrast, Color vision), with Your palette always beside or under it.
   The choice is a view, not part of the design: it is kept with the lab's settings, never in undo. */
Color.section = function(k, user){
  if (!CSECS.some(function(c){ return c[0] === k; })) k = "wheel";
  var L = lst(); if (L.csec !== k){ L.csec = k; ICA.save(true); }
  qa("[data-csec]", this.root).forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-csec") === k)); });
  qa("[data-cs]", this.root).forEach(function(p){ p.hidden = p.getAttribute("data-cs") !== k; });
  if (k === "wheel" && ST) this.drawWheel();
  if (user){ var sec = $("c-s-" + k), top = sec && sec.getBoundingClientRect().top; if (sec && (top < 60 || top > window.innerHeight * 0.6)) sec.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"nearest"}); }
};
Color.destroy = function(){ window.removeEventListener("resize", this.ro); };
/* back from your own palette to the wheel: locked colors (the first five) stay; the main color starts from the color you chose */
Color.useWheel = function(){
  if (!isOwn(ST)) return;
  var own = ST.photo, L = ST.locks || [], i = clamp(ST.sel || 0, 0, own.length - 1), q = rgb2hsv(hex2rgb(own[i]));
  ST.fix = []; ST.locks = [];
  for (var k = 0; k < 5; k++) if (L[k] && own[k]){ ST.fix[k] = own[k]; ST.locks[k] = true; }
  ST.h = Math.round(q[0]); ST.s = Math.round(q[1]); ST.v = clamp(Math.round(q[2]), 12, 100); ST.src = "harmony"; ST.sel = 0;
  this.update(true); commit(); toast("Back to the wheel." + (ST.locks.length ? " Locked colors stay." : "") + " Undo brings your own palette back.");
};
Color.set = function(st){ this.update(true); this.saved(); };
Color.update = function(anim){
  if (!ST || CUR !== this || !$("c-wheel")) return;
  var own = isOwn(ST), nl = (ST.locks || []).filter(function(x, i){ return x && i < paletteOf(ST).length; }).length;
  qa("[data-mode]", this.root).forEach(function(b){ b.setAttribute("aria-pressed", String(!own && b.getAttribute("data-mode") === ST.mode)); b.setAttribute("aria-disabled", String(own)); });
  $("c-rand").setAttribute("aria-disabled", String(own));
  $("c-ownbar").hidden = !own;
  var mi = MODES.filter(function(m){ return m[0] === ST.mode; })[0];
  $("c-modetip").textContent = own ? "Your own palette (from a photo, a saved palette or colors you added). Nothing replaces it: drag a dot to change that one color, and Brightness changes every unlocked color." : (mi ? mi[2] : "") + (nl ? " Locked colors (🔒) stay put." : "");
  $("c-v").value = ST.v; $("c-vo").textContent = Math.round(ST.v) + "%";
  $("c-sp").value = ST.spread; $("c-spo").textContent = Math.round(ST.spread) + "°";
  $("c-spw").hidden = ST.src === "photo" || !/analogous|split|tetradic/.test(ST.mode);
  this.drawWheel(); this.swatches(anim); this.contrastUI(true); this.simUI();
  lst().cur = paletteOf(ST); lsSave();
};
Color.drawWheel = function(){
  var wrap = $("c-wheel"), cv = $("c-wc"); if (!wrap || !ST) return;
  var W = Math.max(180, Math.min(window.innerWidth <= 600 ? 280 : 340, wrap.parentNode.clientWidth - 8)), dpr = Math.min(2, window.devicePixelRatio || 1), N = Math.round(W * dpr);
  wrap.style.width = wrap.style.height = W + "px";
  if (this._wk !== N + ":" + Math.round(ST.v)){
    this._wk = N + ":" + Math.round(ST.v); cv.width = cv.height = N; cv.style.width = cv.style.height = W + "px";
    var ctx = cv.getContext("2d"), img = ctx.createImageData(N, N), d = img.data, R = N / 2, v = ST.v;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++){
      var dx = x + 0.5 - R, dy = y + 0.5 - R, r = Math.sqrt(dx * dx + dy * dy), i = (y * N + x) * 4;
      if (r > R) continue;
      var hue = (Math.atan2(dy, dx) * 180 / Math.PI + 90 + 360) % 360, c = hsv2rgb(hue, Math.min(1, r / (R - 1)) * 100, v);
      d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = r > R - 1.2 ? 255 * (R - r) / 1.2 : 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  var hs = $("c-handles"), lines = $("c-wl"), pts;
  var own = isOwn(ST), L = ST.locks || [], pal = paletteOf(ST), hm = own ? null : harmony(ST);
  pts = pal.map(function(h, i){ var q = rgb2hsv(hex2rgb(h)); return {h:q[0], s:q[1], v:q[2], hex:h, base:!own && i === hm.base && !L[i], lock:!!L[i]}; });
  function pos(p){ var a = (p.h - 90) * Math.PI / 180, r = p.s / 100 * 0.5; return [50 + Math.cos(a) * r * 100, 50 + Math.sin(a) * r * 100]; }
  lines.innerHTML = pts.map(function(p){ var q = pos(p); return '<line x1="50" y1="50" x2="' + q[0] + '" y2="' + q[1] + '"/>'; }).join("");
  hs.innerHTML = pts.map(function(p, i){ var q = pos(p), tab = own ? !p.lock : p.base; return '<button type="button" class="dl-hd' + (p.base ? ' base' : '') + (p.lock ? ' lock' : '') + (own ? ' own' : '') + '" data-hd="' + i + '" style="left:' + q[0] + '%;top:' + q[1] + '%;--c:' + p.hex + '" aria-label="' + (p.base ? 'Main color' : 'Color ' + (i + 1)) + (p.lock ? ' (locked)' : '') + ': hue ' + Math.round(p.h) + ' degrees, saturation ' + Math.round(p.s) + ' percent.' + (tab ? ' Arrow keys move it.' : '') + '" ' + (tab ? '' : 'tabindex="-1"') + '></button>'; }).join("");
  this.pts = pts;
};
Color.wheelBind = function(){
  var self = this, wrap = $("c-wheel"), drag = null;
  function at(e){ var r = wrap.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), R = r.width / 2; return {h:(Math.atan2(dy, dx) * 180 / Math.PI + 90 + 360) % 360, s:clamp(Math.sqrt(dx * dx + dy * dy) / R * 100, 0, 100)}; }
  wrap.addEventListener("pointerdown", function(e){
    if (!ST) return; e.preventDefault();
    var p = at(e), hd = e.target.closest && e.target.closest("[data-hd]"), idx = hd ? +hd.getAttribute("data-hd") : -1, L = ST.locks || [];
    if (idx > -1 && L[idx]){ toast("Color " + (idx + 1) + " is locked. Tap it under Your palette and unlock it to change it."); return; }
    /* your own palette: a dot moves only its own color (hue and strength; its brightness stays) */
    if (isOwn(ST)){
      if (idx < 0){ toast("Drag a dot to change that color. Your own palette stays until you tap ↺ Use the wheel again."); return; }
      drag = {own:idx, v:rgb2hsv(hex2rgb(ST.photo[idx]))[2]}; ST.sel = idx;
      try { wrap.setPointerCapture(e.pointerId); } catch(x){}
      wrap.classList.add("drag"); self.update(false); return;
    }
    var hm = harmony(ST), it = idx > -1 ? hm.c[idx] : null;
    if (!it || idx === hm.base){ drag = {off:0, k:1}; ST.h = p.h; ST.s = p.s; }
    else drag = {off:((it.h - ST.h) % 360 + 360) % 360, k:ST.s ? it.s / ST.s : 1};
    try { wrap.setPointerCapture(e.pointerId); } catch(x){}
    wrap.classList.add("drag"); self.update(false);
    if (idx > -1){ var b = $("c-handles").querySelector('[data-hd="' + (hm.base) + '"]'); if (b) b.focus({preventScroll:true}); }
  });
  /* a pen or a fast mouse sends far more moves than the screen shows: work out the newest one once per frame */
  var last = null, raf = 0;
  function apply(){ raf = 0; if (!drag || !last) return; var p = at(last); last = null; if (drag.own != null){ ST.photo[drag.own] = rgb2hex(hsv2rgb(p.h, p.s, drag.v)); self.update(false); return; } ST.h = (p.h - drag.off + 360) % 360; ST.s = clamp(p.s / (drag.k || 1), 0, 100); self.update(false); }
  wrap.addEventListener("pointermove", function(e){ if (!drag) return; last = {clientX:e.clientX, clientY:e.clientY}; if (!raf) raf = requestAnimationFrame(apply); });
  function end(){ if (!drag) return; if (raf){ cancelAnimationFrame(raf); apply(); } drag = null; wrap.classList.remove("drag"); commit(); }
  wrap.addEventListener("pointerup", end); wrap.addEventListener("pointercancel", end); wrap.addEventListener("lostpointercapture", end);
  wrap.addEventListener("keydown", function(e){
    var st = e.shiftKey ? 10 : 2, k = e.key, oh = e.target.closest && e.target.closest(".dl-hd.own:not(.lock)");
    if (oh && isOwn(ST)){
      var i = +oh.getAttribute("data-hd"), q = rgb2hsv(hex2rgb(ST.photo[i]));
      if (k === "ArrowLeft") q[0] = (q[0] - st + 360) % 360; else if (k === "ArrowRight") q[0] = (q[0] + st) % 360; else if (k === "ArrowUp") q[1] = clamp(q[1] + st, 0, 100); else if (k === "ArrowDown") q[1] = clamp(q[1] - st, 0, 100); else return;
      e.preventDefault(); ST.photo[i] = rgb2hex(hsv2rgb(q[0], q[1], q[2])); ST.sel = i; self.update(false); clearTimeout(self.kt); self.kt = setTimeout(commit, 400);
      var ob = $("c-handles").querySelector('[data-hd="' + i + '"]'); if (ob) ob.focus({preventScroll:true}); return;
    }
    var hd = e.target.closest && e.target.closest(".dl-hd.base"); if (!hd || !ST) return;
    if (k === "ArrowLeft") ST.h = (ST.h - st + 360) % 360; else if (k === "ArrowRight") ST.h = (ST.h + st) % 360; else if (k === "ArrowUp") ST.s = clamp(ST.s + st, 0, 100); else if (k === "ArrowDown") ST.s = clamp(ST.s - st, 0, 100); else return;
    e.preventDefault(); self.update(false); clearTimeout(self.kt); self.kt = setTimeout(commit, 400);
    var b = $("c-handles").querySelector(".dl-hd.base"); if (b) b.focus({preventScroll:true});
  });
};
Color.swatches = function(anim){
  var pal = paletteOf(ST), sel = clamp(ST.sel || 0, 0, pal.length - 1), box = $("c-sw"), old = qa(".dl-sw", box), own = isOwn(ST), L = ST.locks || [];
  function inner(c, i){ return '<b>' + c.toUpperCase() + '</b>' + (L[i] ? '<span class="lk" aria-hidden="true">🔒</span>' : ''); }
  function lab(c, i){ return "Color " + (i + 1) + ": " + c + (L[i] ? ", locked" : ""); }
  if (old.length === pal.length && !anim){ old.forEach(function(b, i){ b.style.setProperty("--c", pal[i]); b.style.color = inkOn(pal[i]); b.innerHTML = inner(pal[i], i); b.setAttribute("aria-pressed", String(i === sel)); b.setAttribute("aria-label", lab(pal[i], i)); }); }
  else {
    box.innerHTML = pal.map(function(c, i){ return '<button type="button" class="dl-sw" data-sw="' + i + '" aria-pressed="' + (i === sel) + '" aria-label="' + lab(c, i) + '" style="--c:' + c + ';color:' + inkOn(c) + ';--i:' + i + '">' + inner(c, i) + '</button>'; }).join("");
    if (anim && !reduced()){ box.classList.remove("dl-pop"); void box.offsetWidth; box.classList.add("dl-pop"); }
  }
  box.classList.toggle("many", pal.length > 5);
  var nl = L.filter(function(x, i){ return x && i < pal.length; }).length;
  $("c-src").textContent = (own ? "Your own palette" : (MODES.filter(function(m){ return m[0] === ST.mode; })[0] || [0, ""])[1] + " harmony") + (nl ? " · " + nl + " locked" : "");
  var c = pal[sel], rgb = hex2rgb(c), hl = rgb2hsl(rgb), hv = rgb2hsv(rgb), H = c.toUpperCase(), R = "rgb(" + rgb.join(", ") + ")", S = "hsl(" + Math.round(hl[0]) + ", " + Math.round(hl[1]) + "%, " + Math.round(hl[2]) + "%)";
  $("c-big").style.background = c;
  $("c-codes").innerHTML = '<button type="button" class="dl-copy" data-copy="' + H + '"><span>HEX</span><b>' + H + '</b></button><button type="button" class="dl-copy" data-copy="' + R + '"><span>RGB</span><b>' + rgb.join(", ") + '</b></button><button type="button" class="dl-copy" data-copy="' + S + '"><span>HSL</span><b>' + Math.round(hl[0]) + '°, ' + Math.round(hl[1]) + '%, ' + Math.round(hl[2]) + '%</b></button>';
  /* the editor for the chosen color (built once in mount, so a slider or a code box keeps focus while it changes) */
  $("c-edh").innerHTML = '<b>Change color ' + (sel + 1) + '</b>';
  if (document.activeElement !== $("c-edc")) $("c-edc").value = c;
  if (document.activeElement !== $("c-edt")) $("c-edt").value = H;
  if (!this.ev) $("c-edv").value = Math.round(hv[2]); $("c-edvo").textContent = Math.round(hv[2]) + "%";
  $("c-lock").setAttribute("aria-pressed", String(!!L[sel])); $("c-lock").textContent = L[sel] ? "🔒 Locked" : "🔓 Lock";
  $("c-lock").setAttribute("aria-label", L[sel] ? "Color " + (sel + 1) + " is locked. Tap to unlock it." : "Lock color " + (sel + 1) + " so the wheel and Brightness leave it alone");
  $("c-del").hidden = !own || pal.length <= 2;
  $("c-ednote").textContent = L[sel] ? "Locked: the wheel and Brightness leave this color alone." : own ? "Changes only this color. Lock it to keep it while you move Brightness." : "Changing it by hand locks it, so the wheel won’t move it.";
  var mini = pal.concat(["#ffffff", "#111111"]).join(",");
  if (this._mini !== mini){ this._mini = mini; qa(".dl-mini", this.root).forEach(function(m){ var k = m.getAttribute("data-for"); m.innerHTML = pal.concat(["#ffffff", "#111111"]).map(function(x){ return '<button type="button" data-pickc="' + k + '" data-c="' + x + '" style="background:' + x + '" aria-label="Use ' + x + ' as the ' + (k === "fg" ? "text color" : "background") + '"></button>'; }).join(""); }); }
};
/* the contrast checker. inUpdate: called from update(), which simulates afterwards anyway */
Color.contrastUI = function(inUpdate){
  var fg = ST.fg, bg = ST.bg, r = contrast(fg, bg);
  $("c-fgc").value = fg; $("c-bgc").value = bg; if (document.activeElement !== $("c-fgt")) $("c-fgt").value = fg; if (document.activeElement !== $("c-bgt")) $("c-bgt").value = bg;
  var sm = $("c-sample"); sm.style.color = fg; sm.style.background = bg;
  $("c-ratio").textContent = r2(r);
  var ju = justUnder(r), un = $("c-under");
  un.hidden = !ju; un.innerHTML = ju ? '<b>Just under ' + ju + ' : 1.</b> The exact ratio is ' + (Math.floor(r * 10000) / 10000).toFixed(4) + ', so it does not reach ' + ju + '. The lab rounds to 2 decimals to show the number, but tests the exact ratio.' : '';
  var tests = [["AA", "Normal text", 4.5], ["AA", "Large text", 3], ["AAA", "Normal text", 7], ["AAA", "Large text", 4.5]];
  $("c-badges").innerHTML = tests.map(function(t){ var ok = r >= t[2]; return '<div class="dl-badge ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓' : '✗') + ' ' + t[0] + '</b><span>' + t[1] + '<br>' + (ok ? 'passes' : 'needs ' + t[2] + ' : 1') + '</span></div>'; }).join("");
  var fx = "";
  [[4.5, "AA"], [7, "AAA"]].forEach(function(t){ if (r >= t[0]) return; var n = nearestPass(fg, bg, t[0]); if (!n) return; fx += '<div class="dl-fix"><span class="dl-fixsw" style="background:' + bg + ';color:' + n + '">Aa</span><span class="small">Closest text color that passes <b>' + t[1] + '</b>: <code>' + n + '</code> (' + r2(contrast(n, bg)) + ' : 1)</span><button type="button" class="btn small" data-fix="' + n + '">Use it</button></div>'; });
  $("c-fix").innerHTML = fx || '<p class="small dl-good">✓ This pair passes every level for text.</p>';
  /* screen readers hear the result once the colors stop changing, not at every step of a slider or picker */
  var say = "Contrast " + r2(r) + " to 1. " + (r >= 7 ? "Passes every level for text." : r >= 4.5 ? "Passes AA for all text; AAA needs 7 to 1." : r >= 3 ? "Passes AA for large text only; normal text needs 4.5 to 1." : "Too low for any text: it needs at least 3 to 1.");
  clearTimeout(this.sayT); this.sayT = setTimeout(function(){ var lv = $("c-live"); if (lv && lv.textContent !== say) lv.textContent = say; }, 700);
  if (!inUpdate) this.simUI();
};
/* photo: the photo is simulated again only when the type of vision or the photo changes (a pixel loop, too slow for every drag step) */
Color.simUI = function(photo){
  if (!ST) return; var t = ST.sim || "none", pal = paletteOf(ST);
  qa("[data-sim]", this.root).forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-sim") === t)); });
  var info = SIMS.filter(function(s){ return s[0] === t; })[0] || SIMS[0];
  $("c-simtip").textContent = t === "none" ? "Choose a type of color-vision deficiency to see your palette and your contrast pair through it." : info[2];
  $("c-simlab").textContent = t === "none" ? "Simulated" : info[1];
  $("c-simA").innerHTML = pal.map(function(c){ return '<span style="background:' + c + '"></span>'; }).join("");
  $("c-simB").innerHTML = pal.map(function(c){ return '<span style="background:' + simHex(c, t) + '"></span>'; }).join("");
  var s = $("c-simsample"); s.style.color = simHex(ST.fg, t); s.style.background = simHex(ST.bg, t);
  var ph = $("c-simph");
  if (this.photoImg && (photo || this._simT !== t)){ this._simT = t; ph.hidden = t === "none"; if (t !== "none"){ var src = $("c-phc"); ph.width = src.width; ph.height = src.height; var x = ph.getContext("2d"); x.drawImage(src, 0, 0); try { var im = x.getImageData(0, 0, ph.width, ph.height), d = im.data; for (var i = 0; i < d.length; i += 4){ var q = simulate([d[i], d[i + 1], d[i + 2]], t); d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; } x.putImageData(im, 0, 0); } catch(e){} } }
};
Color.saved = function(){
  var box = $("c-saved"); if (!box) return; var P = lst().palettes;
  box.innerHTML = P.length ? '<div class="sub">Saved palettes</div><ul class="dl-pals">' + P.map(function(p, i){ return '<li><button type="button" class="dl-pal" data-loadpal="' + i + '" aria-label="Load saved palette ' + (i + 1) + '">' + p.colors.map(function(c){ return '<span style="background:' + c + '"></span>'; }).join("") + '</button><button type="button" class="dl-x" data-delpal="' + i + '" aria-label="Delete saved palette ' + (i + 1) + '">×</button></li>'; }).join("") + '</ul>' : '';
};
Color.photo = function(file, K){
  var self = this;
  readImage(file, function(img){
    var c = $("c-phc"); if (!c) return; var mx = 640, s = Math.min(1, mx / Math.max(img.width, img.height)); c.width = Math.max(1, Math.round(img.width * s)); c.height = Math.max(1, Math.round(img.height * s));
    var x = c.getContext("2d"); x.drawImage(img, 0, 0, c.width, c.height);
    var t = mkCanvas(Math.max(1, Math.round(c.width * 96 / Math.max(c.width, c.height))), Math.max(1, Math.round(c.height * 96 / Math.max(c.width, c.height)))), tx = t.getContext("2d"); tx.drawImage(c, 0, 0, t.width, t.height);
    var d; try { d = tx.getImageData(0, 0, t.width, t.height).data; } catch(e){ toast("This photo couldn’t be read."); return; }
    var px = []; for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 128) px.push([d[i], d[i + 1], d[i + 2]]);
    self.photoPx = px; self.photoImg = true; $("c-photo").hidden = false; self.runK(K); self.simUI(true);
  });
};
Color.runK = function(K){ var self = this; $("c-phsw").innerHTML = '<span class="small muted">Finding colors…</span>'; setTimeout(function(){ self.photoCols = kmeans(self.photoPx, K); $("c-phsw").innerHTML = self.photoCols.map(function(c, i){ return '<span style="background:' + c + ';--i:' + i + '" title="' + c + '"></span>'; }).join(""); if (!reduced()){ var b = $("c-phsw"); b.classList.remove("dl-pop"); void b.offsetWidth; b.classList.add("dl-pop"); } }, 30); };
/* the PNG: palette, codes and the contrast pair */
Color.card = function(st, scale, fitW, aspect){
  var W = 1200, H = aspect ? Math.round(W * aspect) : 760, s = fitW ? fitW / W * (scale || 1) : (scale || 1), c = mkCanvas(W * s, H * s), x = c.getContext("2d"); x.scale(s, s);
  var pal = paletteOf(st), sim = st.sim && st.sim !== "none" ? st.sim : null;
  x.fillStyle = "#fbf7f0"; x.fillRect(0, 0, W, H);
  var top = aspect ? Math.max(0, (H - 760) / 2) : 0; x.translate(0, top);
  x.fillStyle = "#2e1d15"; x.font = "800 44px " + UIFONT; x.textBaseline = "alphabetic"; x.textAlign = "left";
  x.fillText(isOwn(st) ? "My palette" : ((MODES.filter(function(m){ return m[0] === st.mode; })[0] || [0, "Color"])[1] + " palette"), 60, 92);
  var gw = (W - 120 - (pal.length - 1) * 16) / pal.length;
  pal.forEach(function(col, i){ var px0 = 60 + i * (gw + 16); x.fillStyle = col; rrect(x, px0, 130, gw, 330, 22); x.fill(); x.fillStyle = inkOn(col); x.font = "600 " + (pal.length > 5 ? 22 : 26) + "px " + MONOFONT; x.fillText(col.toUpperCase(), px0 + 18, 430);
    if (sim){ x.fillStyle = simHex(col, sim); rrect(x, px0, 476, gw, 46, 12); x.fill(); } });
  if (sim){ x.fillStyle = "#6b5444"; x.font = "400 22px " + BODYFONT; x.fillText("Below each color: as seen with " + ((SIMS.filter(function(q){ return q[0] === sim; })[0] || [0, ""])[1]).toLowerCase(), 60, 556); }
  var y0 = sim ? 590 : 510, r = contrast(st.fg, st.bg);
  x.fillStyle = st.bg; rrect(x, 60, y0, W - 120, 150, 22); x.fill(); x.strokeStyle = "rgba(0,0,0,.12)"; x.lineWidth = 2; x.stroke();
  x.fillStyle = st.fg; x.font = "800 40px " + UIFONT; x.fillText("Aa  Text on background", 92, y0 + 68);
  x.font = "400 24px " + BODYFONT; x.fillText(st.fg.toUpperCase() + " on " + st.bg.toUpperCase() + " · " + ratioTxt(r) + " : 1 · " + (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA for large text only" : "too low for text"), 92, y0 + 112);
  x.setTransform(1, 0, 0, 1, 0, 0);
  return c;
};

/* =====================================================================
   TYPE STUDIO
   ===================================================================== */
var SAMPLES = {
  en:{label:"English", text:"Type is the voice of a page. Before anyone reads a word, the shapes of the letters set a mood: calm or loud, old or new, careful or playful. Choose a typeface for the job the words have to do. Then give the text room to breathe: a comfortable size, enough space between the lines, and lines that are not too long to follow."},
  ja:{label:"日本語", font:"notojp", text:"文字は、ページの声です。読む前に、文字の形で気持ちが伝わります。読みやすくするために、文字の大きさ、行の間、一行の長さを考えましょう。"},
  ar:{label:"العربية", font:"notoarabic", text:"الخط هو صوت الصفحة. قبل أن نقرأ أي كلمة، يخبرنا شكل الحروف بالكثير."},
  hi:{label:"हिन्दी", font:"notodeva", text:"अक्षर पन्ने की आवाज़ हैं। कोई शब्द पढ़ने से पहले ही अक्षरों का आकार हमें बहुत कुछ बता देता है।"}
};
/* Pairing bench: a verdict and a specific reason for every pair of the twelve Latin typefaces (66 pairs, plus each face with
   itself). Key: the two ids in alphabetical order, joined by "|". Verdict: "good", "care" (can work, with a condition) or
   "clash" (its text completes "This pair clashes because …"). The text is about the two faces, whichever is the heading;
   BODYNOTE adds what goes wrong when a face that is poor for paragraphs is chosen as the body. */
var PAIRNOTE = {
  "ebgaramond|ebgaramond":["good", "One family for both. EB Garamond has weights from 400 to 800 and a true italic, so headings can stand out by size and weight alone. Warm, bookish and very safe."],
  "baskervville|baskervville":["good", "One family for both. Baskervville’s crisp thick–thin contrast looks sharp in large headings. It has only 400–700 (with a true italic), so make headings clearly bigger."],
  "bodoni|bodoni":["care", "Bodoni Moda headings look elegant, but at body sizes its hairlines get so thin that paragraphs sparkle and tire the eye. Keep it for headings and choose a calmer face for the body."],
  "zillaslab|zillaslab":["good", "One family for both: sturdy, friendly, and its slab serifs hold up well at small sizes. There are only two weights (400 and 700), so make headings much bigger than the text."],
  "jost|jost":["good", "One family for both: clean and modern, with weights from 300 to 900 for hierarchy. Its round geometric letters are less easy to read in long paragraphs than a humanist sans, so it suits short texts best."],
  "opensans|opensans":["good", "One family for both: calm and easy to read, with weights up to 800 for headings. Safe, though plain: the page gets no contrast of character."],
  "inter|inter":["good", "One family for both: a neutral, screen-friendly look with weights from 300 to 900. Make headings bold and a little tighter in tracking."],
  "atkinson|atkinson":["good", "One family for both puts legibility first, which helps readers with low vision. Only 400 and 700, so build the hierarchy mostly from size."],
  "redhatmono|redhatmono":["care", "All monospace looks like code or a typewritten note. Fine for a technical page or a few lines; long paragraphs read slowly, because every letter takes the same width."],
  "pacifico|pacifico":["clash", "a whole page of joined brush script is very tiring to read. Pacifico is for a few words, not for paragraphs."],
  "bebas|bebas":["clash", "Bebas Neue has capitals only, so the text becomes a wall of tall capitals that is hard to read. Use it for the headline and nothing else."],
  "comic|comic":["care", "Comic Relief for both is readable and informal: fine for a children’s party flyer, but it makes serious content look unserious."],

  "baskervville|ebgaramond":["clash", "EB Garamond and Baskervville are two classic book serifs with similar shapes. Side by side they look like a font mix-up, not a choice. Use one of them for both, or pair one with a sans."],
  "bodoni|ebgaramond":["care", "Both are serifs, but their contrast differs a lot: Bodoni Moda’s hairlines against Garamond’s soft pen strokes. With Bodoni large for headings and Garamond for the text, it gives an elegant, old-fashioned editorial look. Never the other way round."],
  "ebgaramond|zillaslab":["care", "Slab serifs and old-style serifs differ clearly, but the moods pull apart: Zilla Slab is sturdy and modern, Garamond delicate and historic. It suits a friendly bookshop or café look if the heading is clearly bigger."],
  "ebgaramond|jost":["good", "A geometric sans with an old-style serif is a classic modern contrast, like Futura with Garamond. Jost’s circles and Garamond’s pen strokes differ clearly, and both are calm."],
  "ebgaramond|opensans":["good", "Open Sans and EB Garamond both have shapes that come from the pen, so they feel related while looking clearly different. A safe, friendly pair."],
  "ebgaramond|inter":["good", "A plain, neutral sans with a warm old-style serif: quiet contrast. Inter stays out of the way, so Garamond’s character shows."],
  "atkinson|ebgaramond":["good", "Atkinson’s plain, open letters and Garamond’s warm pen shapes differ clearly. Garamond has a small x-height, so set it a little larger than Atkinson to look the same size."],
  "ebgaramond|redhatmono":["care", "A typewriter-like mono with a book serif gives a ‘manuscript and notes’ look. It works when the mono is for small labels, dates or code; a paragraph of mono reads slowly."],
  "ebgaramond|pacifico":["care", "A brush script and an elegant old-style serif: Pacifico for a few words in the heading, Garamond for the reading. A wedding or bakery look. Keep the script big and short."],
  "bebas|ebgaramond":["care", "Tall, narrow capitals over a classical serif: a strong difference in shape, though the moods differ (poster and book). It works for a bold editorial look if Bebas is only the headline."],
  "comic|ebgaramond":["clash", "Comic Relief’s casual, hand-drawn letters fight Garamond’s classical refinement: playful and bookish at once. Pick one mood."],

  "baskervville|bodoni":["clash", "Baskervville and Bodoni Moda are close relatives: both are upright serifs with sharp thick–thin contrast. Together they look almost the same but not quite, which reads as a mistake."],
  "baskervville|zillaslab":["care", "A slab serif and a transitional serif: the serifs differ, but both are serifs, so the contrast is mild. It works if the heading is much bigger and bolder; a sans would give clearer contrast."],
  "baskervville|jost":["good", "A geometric sans and a crisp transitional serif: Jost’s circles against Baskervville’s sharp contrast. Clean and literary."],
  "baskervville|opensans":["good", "Open Sans is calm and humanist, Baskervville crisp and traditional. Clear contrast and moods that suit each other."],
  "baskervville|inter":["good", "Neutral Inter with crisp Baskervville: a tidy modern-classic pair, often seen in magazines and reports."],
  "atkinson|baskervville":["good", "Atkinson’s plain, open letters and Baskervville’s sharp serifs differ clearly: a sober, readable pair."],
  "baskervville|redhatmono":["care", "A mono with a transitional serif gives an ‘old report’ or literary look. Keep the mono for labels, numbers or code, not for paragraphs."],
  "baskervville|pacifico":["care", "A few words of brush script add warmth while Baskervville keeps the reading formal. Keep Pacifico big and short."],
  "baskervville|bebas":["care", "Condensed poster capitals with a traditional serif: a strong difference in shape, mixed moods. Fine for a bold headline over book-like text."],
  "baskervville|comic":["clash", "Comic Relief’s casual strokes and Baskervville’s formal, sharp serifs are opposite moods: a party note next to a legal document."],

  "bodoni|zillaslab":["clash", "both are serifs, but at opposite extremes: hairline serifs next to heavy slabs. The page looks undecided. Choose one of them and pair it with a sans."],
  "bodoni|jost":["good", "Bodoni Moda’s dramatic contrast with Jost’s even geometric strokes: a fashion-magazine pair. Both come from ‘modern’ design traditions, so they share a mood."],
  "bodoni|opensans":["good", "A high-contrast serif for headings with a calm humanist sans for reading: a classic magazine pair."],
  "bodoni|inter":["good", "Dramatic Bodoni Moda with neutral Inter: the sans stays quiet so the serif can be the star. Elegant and modern."],
  "atkinson|bodoni":["good", "Bodoni Moda’s drama against Atkinson’s very plain, clear letters: strong contrast. The moods are far apart (luxury and practical), so it suits a clear, accessible page with an elegant title."],
  "bodoni|redhatmono":["care", "A high-contrast serif with a mono gives a fashionable ‘designer’ look when the mono is for small labels. A paragraph of mono is slow to read."],
  "bodoni|pacifico":["clash", "both are show-off faces: Bodoni Moda’s hairlines and Pacifico’s brush loops both want attention, and neither reads well as body text. Pair one of them with a calm text face."],
  "bebas|bodoni":["clash", "both are made for headlines, so each wants to be the heading, and neither can carry paragraphs: Bebas Neue has no lowercase and Bodoni Moda’s hairlines fade at small sizes."],
  "bodoni|comic":["clash", "high-fashion Bodoni Moda and casual Comic Relief are opposite moods: formal and playful at once."],

  "jost|zillaslab":["good", "A slab heading with a geometric sans is a classic poster pairing, like Rockwell with Futura: sturdy, friendly and clearly different."],
  "opensans|zillaslab":["good", "Zilla Slab’s block serifs with Open Sans: friendly and sturdy, with a calm, readable body."],
  "inter|zillaslab":["good", "A sturdy slab heading with a neutral sans body: clear and friendly. Inter’s plain shapes leave Zilla Slab’s serifs as the one bit of character."],
  "atkinson|zillaslab":["good", "Both are sturdy and practical: slab against sans gives clear contrast, and the no-nonsense moods match. Good for signs, notices and instructions."],
  "redhatmono|zillaslab":["care", "Zilla Slab and Red Hat Mono share an engineered, typewriter-like feel: good for a tech blog, with the mono for code and labels. A paragraph of mono reads slowly."],
  "pacifico|zillaslab":["care", "A brush script with a chunky slab gives a retro diner or food-truck look. Pacifico for a few words; Zilla Slab can carry the rest."],
  "bebas|zillaslab":["care", "Tall, narrow capitals and a chunky slab: a loud vintage-poster look. Both are heavy, so give the page plenty of white space."],
  "comic|zillaslab":["care", "Zilla Slab and Comic Relief are both friendly and informal, so the moods match, but two faces with this much character compete. Fine for a children’s event; elsewhere, choose one."],

  "jost|opensans":["care", "Two sans serifs built differently (Jost from circles, Open Sans from pen shapes), but at a glance they look alike. It works only if the heading is much bigger and bolder; otherwise it looks like a mistake. One sans in two weights is cleaner."],
  "inter|jost":["care", "Jost’s round geometric letters next to Inter’s plain grotesque shapes: close enough to look like a mix-up at similar sizes. Make the heading much bigger and bolder, or use one sans in two weights."],
  "atkinson|jost":["care", "Two sans serifs that look alike at a glance. Make the heading much bigger and bolder, or pair one of them with a serif for clear contrast."],
  "jost|redhatmono":["care", "A geometric sans with a mono: a clean, technical look. Use the mono for labels, numbers or code, not paragraphs."],
  "jost|pacifico":["good", "A script for a few words of personality, a geometric sans for everything else."],
  "bebas|jost":["care", "Both are sans serifs, but very different widths: tall, narrow capitals against round, open letters. A modern poster look if Bebas stays in the headline."],
  "comic|jost":["clash", "Jost’s precise geometry makes Comic Relief’s wobbly, casual shapes look careless, and the moods (exact and playful) pull apart. Choose one."],

  "inter|opensans":["clash", "Open Sans and Inter are both plain, everyday sans serifs. Together they look almost the same: readers sense a difference but can’t say why. Use one of them in two weights."],
  "atkinson|opensans":["clash", "Open Sans and Atkinson are two open, readable sans serifs that look alike at a glance, so there is no clear contrast. Use one family, or pair one with a serif."],
  "opensans|redhatmono":["care", "Open Sans with Red Hat Mono gives a documentation look: mono for code and labels, Open Sans for reading."],
  "opensans|pacifico":["good", "Brush script for a few words of personality, a calm humanist sans for everything else."],
  "bebas|opensans":["good", "Tall display capitals for the headline only, with an easy-reading sans for the text."],
  "comic|opensans":["clash", "Comic Relief is also a sans serif, so next to Open Sans it looks like a wobbly copy of the same thing: too little contrast in shape, and a jarring change of mood."],

  "atkinson|inter":["clash", "Inter and Atkinson are both plain, neutral sans serifs. Side by side they look like a font mix-up. Use one of them in two weights."],
  "inter|redhatmono":["good", "Neutral Inter with Red Hat Mono: a technical pair common in apps and software guides. Mono for code, numbers and labels."],
  "inter|pacifico":["good", "Pacifico’s brush script gives a few words of personality, and Inter stays out of the way for the reading."],
  "bebas|inter":["good", "Condensed poster capitals with a neutral sans: strong contrast of width and size. Keep Bebas for short headlines."],
  "comic|inter":["clash", "Comic Relief is also a sans serif, so next to Inter it looks like a less tidy copy of it: too little contrast in shape, and a jarring change of mood."],

  "atkinson|redhatmono":["good", "Both are practical and clear: Atkinson for reading, the mono for codes, numbers and labels. Good for instructions."],
  "atkinson|pacifico":["care", "A brush script heading with a very plain, practical sans: it works, though Atkinson feels sober next to Pacifico’s fun. Keep Pacifico short."],
  "atkinson|bebas":["good", "Bebas capitals for a headline and very legible Atkinson for the text: clear roles and strong contrast."],
  "atkinson|comic":["clash", "both are sans serifs, and Comic Relief’s wobbly, casual shapes just look like a less tidy Atkinson: little contrast, mixed moods."],

  "pacifico|redhatmono":["clash", "a brush script and a typewriter mono are two strong personalities from different worlds (handmade and machine). They compete, and neither suits long text well."],
  "bebas|redhatmono":["care", "Condensed poster capitals with a mono: an industrial, technical look. Keep the mono for short text, as paragraphs of mono read slowly."],
  "comic|redhatmono":["clash", "casual hand-drawn letters and a mechanical mono are opposite moods, and neither is comfortable for long reading."],

  "bebas|pacifico":["clash", "both are display faces that shout in different voices: Pacifico loops and slants like a brush, Bebas Neue stands in upright, narrow capitals. Neither can set a paragraph (Bebas has no lowercase; joined script tires the eye). Pick one for the headline and a calm text face, such as Open Sans or Inter, for the body."],
  "comic|pacifico":["clash", "two informal faces with strong character, a brush script and a casual hand-drawn sans, compete for attention. The page looks busy rather than playful."],
  "bebas|comic":["clash", "Bebas Neue’s tall poster capitals and Comic Relief’s casual letters are opposite moods: a serious poster and a playful note."]
};
/* when a face that is poor for paragraphs is the body */
var BODYNOTE = {
  bodoni:"But Bodoni Moda is a heading face: at body sizes its hairlines get too thin to read comfortably.",
  pacifico:"But Pacifico as the body is a problem: joined brush script is tiring to read in paragraphs.",
  bebas:"But Bebas Neue has capitals only, so as the body it turns paragraphs into a wall of capitals.",
  redhatmono:"Note: a monospace body reads slowly, because every letter takes the same width. Keep it for code or short notes.",
  comic:"Comic Relief is readable in paragraphs, but it makes the whole text feel casual."
};
function pairKey(a, b){ return [a, b].sort().join("|"); }
/* the tip for a heading + body pair: {v:"good"|"care"|"clash", text}. A display, script or hairline face as the body turns a
   pair that is fine the other way round into a clash (with "Swap them"); a mono or casual body makes a good pair "can work". */
var WEAKBODY = {bodoni:1, pacifico:1, bebas:1};
function pairTip(h, b){
  var n = PAIRNOTE[pairKey(h, b)] || ["care", "Check that the two faces differ clearly and share a mood."], v = n[0], extra = "";
  if (h !== b && n[0] !== "clash" && BODYNOTE[b]){
    extra = " " + BODYNOTE[b];
    if (WEAKBODY[b]){ v = "swap"; if (!WEAKBODY[h] && !BODYNOTE[h]) extra += " Swap them: " + FONT[b].name + " for the heading, " + FONT[h].name + " for the body."; }
    else if (v === "good") v = "care";
  }
  var lead = {good:"✓ Good pair: ", care:"◐ Can work: ", clash:"✗ This pair clashes because ", swap:"✗ Not this way round: "}[v];
  return {v:v === "swap" ? "clash" : v, text:lead + n[1] + extra};
}
DL.pairTip = pairTip; DL.PAIRNOTE = PAIRNOTE; DL.goodPairs = function(){ return PAIRS; };
/* 🎲 Try a good pair cycles through these (heading, body); each one is "good" in PAIRNOTE */
var PAIRS = [["bodoni", "opensans"], ["jost", "baskervville"], ["zillaslab", "inter"], ["bebas", "opensans"], ["ebgaramond", "ebgaramond"], ["inter", "ebgaramond"], ["pacifico", "jost"],
  ["bodoni", "inter"], ["zillaslab", "opensans"], ["jost", "ebgaramond"], ["bebas", "atkinson"], ["baskervville", "opensans"], ["pacifico", "inter"]];
var RATIOS = [[1.2, "Minor third"], [1.25, "Major third"], [1.333, "Perfect fourth"], [1.5, "Perfect fifth"], [1.618, "Golden ratio"]];
var PARTS = [
  ["baseline", "Baseline", "The invisible line the letters stand on. Parts of letters like p and y hang below it."],
  ["xheight", "x-height", "The height of lowercase letters without ascenders, like x, o and a. A larger x-height makes text look bigger and easier to read at small sizes."],
  ["cap", "Cap height", "The height of capital letters, like H."],
  ["asc", "Ascender", "The part of a lowercase letter that rises above the x-height, as in b, d, h and k."],
  ["desc", "Descender", "The part of a letter that drops below the baseline, as in p, g and y."],
  ["counter", "Counter", "The enclosed or partly enclosed space inside a letter, as in o, b and e."],
  ["serif", "Serif", "The small finishing stroke at the end of a main stroke. Typefaces without them are sans serif: sans means “without”."],
  ["stem", "Stem", "The main vertical stroke of a letter, as in H, l and b."],
  ["bowl", "Bowl", "The curved stroke that surrounds a counter, as in b, d, o and p."]
];
var LATIN = FONTS.filter(function(f){ return !f.script; });
/* Units in the Type Studio: Screen (px, CSS pixels) or Print (pt, points: 72 pt = 1 inch). Sizes are stored in the unit shown.
   In print mode sizes go down to 6 pt in half points, as print body text is often 9–12 pt. On screen the lab draws 1 pt as
   1.33 px (the CSS rule: 1 pt = 4/3 px), so 12 pt looks like 16 px. */
var TUNIT = {px:{size:[10, 72, 1], measure:[160, 1000, 10], base:[10, 24, 0.5]}, pt:{size:[6, 54, 0.5], measure:[120, 750, 5], base:[6, 18, 0.5]}};
function tk(st){ return st && st.unit === "pt" ? 4 / 3 : 1; }
function tu(st){ return st && st.unit === "pt" ? "pt" : "px"; }
function snapTo(v, r){ return clamp(Math.round(v / r[2]) * r[2], r[0], r[1]); }
function setUnit(u){
  u = u === "pt" ? "pt" : "px"; var was = tu(ST); if (was === u) return; var f = u === "pt" ? 0.75 : 4 / 3, R = TUNIT[u];
  ST.size = snapTo(ST.size * f, R.size); ST.measure = snapTo(ST.measure * f, R.measure); ST.base = snapTo((ST.base || 18) * f, R.base); ST.unit = u;
}
function fmtN(v){ return String(Math.round(v * 100) / 100); }
/* the lowest comfortable line height for text drawn at px CSS pixels: 1.3 for body sizes (20 px and below), 1.0 for
   headlines of 32 px and up, and a straight line between */
function lhMin(px){ return px >= 32 ? 1.0 : px <= 20 ? 1.3 : Math.round((1.3 - (px - 20) / 12 * 0.3) * 100) / 100; }
DL.lhMin = lhMin;
var Type = {id:"type"};
Type.init = function(){ var p = lst().pair || {}; return {sec:"tester", font:"opensans", weight:400, size:20, lh:1.5, measure:560, track:0, align:"left", script:"en", text:"", head:p.head || "bodoni", body:p.body || "opensans", ratio:1.25, base:18, ana:"ebgaramond", part:"baseline"}; };
function fontOpts(sel, list){ return (list || LATIN).map(function(f){ return '<option value="' + f.id + '"' + (f.id === sel ? ' selected' : '') + '>' + esc(f.name) + ' · ' + esc(f.cls) + '</option>'; }).join(""); }
Type.mount = function(root){
  var self = this; self.root = root;
  root.innerHTML = '<div class="dl-chips dl-secs" role="group" aria-label="Type Studio sections">' + [["tester", "Type tester"], ["anatomy", "Anatomy"], ["pair", "Pairing bench"], ["scale", "Hierarchy"]].map(function(s){ return '<button type="button" data-sec="' + s[0] + '" aria-pressed="false">' + s[1] + '</button>'; }).join("") + '</div>' +
  /* tester */
  '<div class="dl-sec" id="t-tester"><div class="dl-cols wide">' +
    '<div class="dl-col"><section class="dl-panel"><div class="dl-ph"><h2>Type tester</h2><div class="dl-chips" id="t-scripts" role="group" aria-label="Writing system">' + Object.keys(SAMPLES).map(function(k){ return '<button type="button" data-script="' + k + '" aria-pressed="false" lang="' + k + '">' + SAMPLES[k].label + '</button>'; }).join("") + '</div></div>' +
      '<div class="dl-hiderow"><button type="button" class="btn small" id="t-hide" aria-pressed="false">Hide group labels</button><span class="small muted">Guess each typeface’s group first, then show the labels.</span></div>' +
      '<div class="dl-fontstrip" id="t-fonts" role="group" aria-label="Typefaces"></div>' +
      '<p class="small dl-about" id="t-about"></p>' +
      '<div class="dl-measurewrap" id="t-mw"><div class="dl-preview" id="t-prev" tabindex="0" aria-label="Preview text"></div></div>' +
      '<label class="small dl-own"><span>Your own text (optional)</span><textarea id="t-own" rows="2" placeholder="Type or paste your own words to see them set…"></textarea></label>' +
    '</section></div>' +
    '<div class="dl-col narrow"><section class="dl-panel" id="t-setp"><h2>Settings</h2>' + '<div class="dl-units"><span class="small">Units</span><div class="seg3" role="group" aria-label="Units">' + [["px", "Screen (px)"], ["pt", "Print (pt)"]].map(function(u){ return '<button type="button" data-unit="' + u[0] + '" aria-pressed="false">' + u[1] + '</button>'; }).join("") + '</div><p class="small muted dl-unote"></p></div>' +
      '<div class="dl-cpl" id="t-cpl"><div class="dl-cplbar" aria-hidden="true"><i class="band"></i><i class="pin" id="t-cplpin"></i></div><p class="small" id="t-cplmsg" aria-live="polite"></p></div>' +
      '<div class="dl-sls">' +
        '<label class="dl-sl"><span>Size</span><input type="range" id="t-size" min="10" max="72" step="1"><output id="t-sizeo"></output></label>' +
        '<label class="dl-sl"><span>Line height</span><input type="range" id="t-lh" min="0.9" max="2.4" step="0.05"><output id="t-lho"></output></label>' +
        '<label class="dl-sl"><span>Line length</span><input type="range" id="t-meas" min="160" max="1000" step="10"><output id="t-measo"></output></label>' +
        '<label class="dl-sl"><span>Tracking</span><input type="range" id="t-track" min="-60" max="300" step="5"><output id="t-tracko"></output></label>' +
        '<label class="dl-sl" id="t-wrow"><span>Weight</span><input type="range" id="t-weight" min="300" max="900" step="50"><output id="t-weighto"></output></label>' +
      '</div>' +
      '<div class="dl-alg"><span class="small">Alignment</span><div class="seg3" role="group" aria-label="Alignment">' + [["left", "Left"], ["center", "Center"], ["right", "Right"], ["justify", "Justify"]].map(function(a){ return '<button type="button" data-align="' + a[0] + '" aria-pressed="false">' + a[1] + '</button>'; }).join("") + '</div></div>' +
      '<p class="small muted" id="t-tiptext"></p>' +
    '</section></div></div>' +
    '<div class="dl-peek" id="t-peek" aria-hidden="true" hidden><span class="dl-peekl">Preview</span><span class="dl-peekend" id="t-peekend">line end</span><div class="dl-preview" id="t-peekp"></div></div></div>' +
  /* anatomy */
  '<div class="dl-sec" id="t-anatomy" hidden><section class="dl-panel"><div class="dl-ph"><h2>Anatomy of a letter</h2><select id="t-anaf" aria-label="Typeface for the anatomy view">' + fontOpts("", FONTS.filter(function(f){ return /ebgaramond|baskervville|bodoni|zillaslab|jost|opensans|inter|comic/.test(f.id); })) + '</select></div>' +
    '<div class="dl-chips" id="t-parts" role="group" aria-label="Parts of letters">' + PARTS.map(function(p){ return '<button type="button" data-part="' + p[0] + '" aria-pressed="false">' + p[1] + '</button>'; }).join("") + '</div>' +
    '<div class="dl-anawrap"><canvas id="t-ana" role="img" aria-label="The word Hobby, set large"></canvas></div>' +
    '<p class="dl-def" id="t-def" aria-live="polite"></p></section></div>' +
  /* pairing */
  '<div class="dl-sec" id="t-pair" hidden><section class="dl-panel"><div class="dl-ph"><h2>Pairing bench</h2><button class="btn small" id="t-try">🎲 Try a good pair</button></div>' +
    '<div class="dl-pairsel"><label><span class="small">Heading typeface</span><select id="t-head">' + fontOpts("", LATIN) + '</select></label><label><span class="small">Body typeface</span><select id="t-body">' + fontOpts("", LATIN) + '</select></label></div>' +
    '<div class="dl-pairside" id="t-side"></div>' +
    '<p class="dl-tip small" id="t-pairtip" aria-live="polite"></p>' +
    '<article class="dl-article" id="t-art"><h3 class="k">Neighborhood</h3><h2 class="hd">The little library on Elm Street</h2><p class="dk">How one wooden box of books turned strangers into neighbors.</p><p>It started with a single shelf by a garden gate. Anyone could take a book or leave one. Within a month, the box needed a second shelf, and people who had lived on the same street for years began to stop and talk.</p><p>Small, shared things work like this. They give people a reason to pause, and a pause is often all a conversation needs.</p></article>' +
  '</section></div>' +
  /* hierarchy */
  '<div class="dl-sec" id="t-scale" hidden><section class="dl-panel"><h2>Hierarchy builder</h2><p class="small muted">Pick a body size and a ratio. Each level is the one below it multiplied by the ratio, so the sizes feel related. Fonts come from the Pairing bench.</p>' +
    '<div class="dl-units"><span class="small">Units</span><div class="seg3" role="group" aria-label="Units">' + [["px", "Screen (px)"], ["pt", "Print (pt)"]].map(function(u){ return '<button type="button" data-unit="' + u[0] + '" aria-pressed="false">' + u[1] + '</button>'; }).join("") + '</div><p class="small muted dl-unote"></p></div>' +
    '<div class="dl-sls"><label class="dl-sl"><span>Body size</span><input type="range" id="t-base" min="12" max="24" step="1"><output id="t-baseo"></output></label></div>' +
    '<div class="dl-chips" id="t-ratios" role="group" aria-label="Scale ratio">' + RATIOS.map(function(r){ return '<button type="button" data-ratio="' + r[0] + '" aria-pressed="false">' + r[0] + ' · ' + r[1] + '</button>'; }).join("") + '</div>' +
    '<div class="dl-ladder" id="t-ladder"></div></section></div>';
  qa("[data-sec]", root).forEach(function(b){ b.onclick = function(){ ST.sec = b.getAttribute("data-sec"); self.update(); commit(); }; });
  qa("[data-script]", root).forEach(function(b){ b.onclick = function(){ var k = b.getAttribute("data-script"); ST.script = k; if (SAMPLES[k].font) ST.font = SAMPLES[k].font; else if (FONT[ST.font].script) ST.font = "opensans"; ST.text = ""; self.update(); commit(); }; });
  $("t-fonts").addEventListener("click", function(e){ var b = e.target.closest("[data-font]"); if (!b) return; ST.font = b.getAttribute("data-font"); ST.weight = fw(ST.font, ST.weight); self.update(); commit(); });
  function sl(id, k){ var el = $(id); el.oninput = function(){ ST[k] = +el.value; self.update(); }; el.onchange = commit; }
  sl("t-size", "size"); sl("t-lh", "lh"); sl("t-meas", "measure"); sl("t-track", "track"); sl("t-weight", "weight"); sl("t-base", "base");
  qa("[data-align]", root).forEach(function(b){ b.onclick = function(){ ST.align = b.getAttribute("data-align"); self.update(); commit(); }; });
  qa("[data-unit]", root).forEach(function(b){ b.onclick = function(){ setUnit(b.getAttribute("data-unit")); self.update(); commit(); }; });
  $("t-hide").onclick = function(){ ST.hide = !ST.hide; self.update(); commit(); };
  /* on a phone the Settings sit below the preview: a small copy of the preview stays at the top while the sliders are on screen */
  this.sc = function(){ if (self.pr) return; self.pr = requestAnimationFrame(function(){ self.pr = null; self.peekUI(); }); }; window.addEventListener("scroll", this.sc, {passive:true});
  $("t-own").oninput = function(){ ST.text = this.value; self.update(); clearTimeout(self.tt); self.tt = setTimeout(commit, 700); };
  $("t-anaf").onchange = function(){ ST.ana = this.value; self.update(); commit(); };
  qa("[data-part]", root).forEach(function(b){ b.onclick = function(){ ST.part = b.getAttribute("data-part"); self.update(); commit(); }; });
  $("t-head").onchange = function(){ ST.head = this.value; self.pairSave(); self.update(); commit(); };
  $("t-body").onchange = function(){ ST.body = this.value; self.pairSave(); self.update(); commit(); };
  $("t-try").onclick = function(){ var cur = PAIRS.map(function(p){ return p[0] + p[1]; }).indexOf(ST.head + ST.body), p = PAIRS[(cur + 1) % PAIRS.length]; ST.head = p[0]; ST.body = p[1]; self.pairSave(); self.update(); commit(); };
  qa("[data-ratio]", root).forEach(function(b){ b.onclick = function(){ ST.ratio = +b.getAttribute("data-ratio"); self.update(); commit(); }; });
  this.ro = function(){ clearTimeout(self.rt); self.rt = setTimeout(function(){ self.update(); }, 120); }; window.addEventListener("resize", this.ro);
  this.fontsLoaded = function(){ clearTimeout(self.ft); self.ft = setTimeout(function(){ self._ak = ""; self.update(); }, 60); };
};
Type.destroy = function(){ window.removeEventListener("resize", this.ro); window.removeEventListener("scroll", this.sc); if (this._cl){ try { this._cl.remove(); } catch(e){} this._cl = null; } };
Type.pairSave = function(){ lst().pair = {head:ST.head, body:ST.body}; ICA.save(true); };
Type.set = function(){ this._ak = ""; $("t-own").value = ST.text || ""; this.update(); };
Type.update = function(){
  if (!ST || CUR !== this || !$("t-tester")) return; var root = this.root, self = this;
  qa("[data-sec]", root).forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-sec") === ST.sec)); });
  ["tester", "anatomy", "pair", "scale"].forEach(function(s){ $("t-" + s).hidden = ST.sec !== s; });
  needFonts([[ST.font, ST.weight], [ST.ana, 400], [ST.head, 700], [ST.body, 400]]);
  if (ST.sec === "tester") this.tester(); else if (ST.sec === "anatomy") this.anatomy(); else if (ST.sec === "pair") this.pair(); else this.scale();
};
Type.tester = function(){
  var f = FONT[ST.font] || FONT.opensans, sc = SAMPLES[ST.script] || SAMPLES.en, list = sc.font ? [FONT[sc.font]] : LATIN;
  qa("[data-script]", this.root).forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-script") === ST.script)); });
  var strip = $("t-fonts");
  if (strip.getAttribute("data-k") !== ST.script){ strip.setAttribute("data-k", ST.script); strip.innerHTML = list.map(function(x){ return '<button type="button" class="dl-font" data-font="' + x.id + '" aria-pressed="false"><span class="ag" style="font-family:' + esc(fam(x.id)) + '">' + (x.script === "ja" ? "文字" : x.script === "ar" ? "خط" : x.script === "hi" ? "अक्षर" : x.id === "bebas" ? "AG" : "Ag") + '</span><b>' + esc(x.name) + '</b><span class="cl">' + esc(x.cls) + '</span></button>'; }).join("") + (sc.font ? '<p class="small muted dl-scriptnote">Most typefaces cover only some writing systems. Families like Noto, made for many scripts, keep a page with mixed languages looking consistent.</p>' : ''); }
  qa("[data-font]", strip).forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-font") === f.id)); });
  if (strip.getAttribute("data-f") !== f.id){ strip.setAttribute("data-f", f.id); var on = strip.querySelector('[aria-pressed="true"]'); if (on) strip.scrollLeft = Math.max(0, on.offsetLeft - strip.offsetLeft - 8); }
  $("t-about").innerHTML = ST.hide ? '<b>' + esc(f.name) + '</b>. Group labels are hidden: write down your guess for its group, then tap <b>Show group labels</b>.' : '<b>' + esc(f.name) + '</b> · ' + esc(f.cls) + '. ' + esc(f.about);
  var w = fw(f.id, ST.weight), single = f.w[0] === f.w[1], U = tu(ST), K = tk(ST), RU = TUNIT[U];
  this.unitUI();
  $("t-hide").setAttribute("aria-pressed", String(!!ST.hide)); $("t-hide").textContent = ST.hide ? "Show group labels" : "Hide group labels";
  strip.classList.toggle("nocls", !!ST.hide);
  $("t-weight").min = f.w[0]; $("t-weight").max = f.w[1]; $("t-weight").step = f.step || 50; $("t-weight").value = w; $("t-weight").disabled = single; $("t-weighto").textContent = single ? "only " + w : w;
  var sz = $("t-size"); sz.min = RU.size[0]; sz.max = RU.size[1]; sz.step = RU.size[2]; sz.value = ST.size; $("t-sizeo").textContent = fmtN(ST.size) + " " + U;
  var ms = $("t-meas"); ms.min = RU.measure[0]; ms.max = RU.measure[1]; ms.step = RU.measure[2];
  $("t-lh").value = ST.lh; $("t-lho").textContent = (+ST.lh).toFixed(2);
  $("t-track").value = ST.track; $("t-tracko").textContent = (ST.track > 0 ? "+" : "") + ST.track;
  qa("[data-align]", this.root).forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-align") === ST.align)); });
  var mw = $("t-mw"), mcs = getComputedStyle(mw), avail = Math.max(120, mw.clientWidth - (parseFloat(mcs.paddingLeft) || 0) - (parseFloat(mcs.paddingRight) || 0) - 2), width = Math.min(ST.measure * K, avail);
  var clip = width < ST.measure * K - 0.5;
  $("t-meas").value = ST.measure; $("t-measo").textContent = fmtN(ST.measure) + " " + U + (clip ? " · " + Math.round(width / K) + " shown" : "");
  var p = $("t-prev"), text = ST.text || sc.text;
  p.style.fontFamily = fam(f.id); p.style.fontWeight = w; p.style.fontSize = ST.size + U; p.style.lineHeight = ST.lh; p.style.letterSpacing = (ST.track / 1000) + "em"; p.style.textAlign = ST.align; p.style.width = width + "px";
  p.setAttribute("dir", isRTL(text) ? "rtl" : "ltr"); p.setAttribute("lang", ST.script === "en" ? "en" : ST.script); p.setAttribute("data-end", "line end");
  if (p.textContent !== text) p.textContent = text;
  /* Characters per line. Bringhurst (The Elements of Typographic Style, §2.1.2): 45–75 characters is widely regarded as
     satisfactory for a single column, 66 as ideal. Butterick (Practical Typography, "Line length"): an average of 45–90.
     The meter is green inside 45–75 and amber outside. The guide is for alphabetic scripts, so other scripts get no color. */
  var cv = this._m || (this._m = mkCanvas(10, 10)), x = cv.getContext("2d"); x.font = w + " " + ST.size * K + "px " + fam(f.id);
  var sample = text.replace(/\s+/g, " ").slice(0, 400), avg = x.measureText(sample).width / Math.max(1, sample.length) + ST.track / 1000 * ST.size * K, cpl = Math.round(width / Math.max(0.1, avg));
  /* Count the real lines when there are enough of them: width ÷ average letter is the most a line can hold, but ragged
     line ends lose part of a word each time, so real lines run 3–7 characters shorter. A hidden copy is measured because
     the visible preview animates its width. */
  var real = this.realCPL(p, width, sample); if (real) cpl = real;
  var latin = !sc.font, ok = cpl >= 45 && cpl <= 75, pin = $("t-cplpin");
  pin.style.left = clamp((cpl - 20) / 100 * 100, 0, 100) + "%"; $("t-cpl").className = "dl-cpl " + (latin ? (ok ? "ok" : "warn") : "na");
  $("t-cplmsg").innerHTML = '<b>≈ ' + cpl + '</b> characters per line. ' + (!latin ? "The 45–75 guide is for alphabets like English; it doesn’t carry over directly to Japanese, Arabic or Hindi." : ok ? "Comfortable: most readers find 45–75 easy to follow." : cpl < 45 ? "Short lines: the eye jumps back too often. Widen the line or use a smaller size." : "Long lines: it’s hard to find the start of the next line. Narrow the line or use a larger size.") +
    (clip ? ' <span class="muted">This screen fits ' + Math.round(width / K) + ' ' + U + ' of the ' + fmtN(ST.measure) + ' ' + U + ' line, so the preview shows the shorter line.</span>' : '');
  /* Line height depends on size. Body text needs about 1.3–1.6; at display sizes the same ratio makes gaps that look too
     big, so headlines from 32 px (24 pt) up are usually set at about 1.0–1.2. The lowest comfortable value runs from 1.3 at
     20 px and below down to 1.0 at 32 px and up. */
  var px = ST.size * K, big = px >= 32, minLH = lhMin(px), szT = fmtN(ST.size) + " " + U, bigT = U === "pt" ? "24 pt (32 px)" : "32 px";
  var lhTip = ST.lh < minLH - 1e-9 ? (big ? "Too tight, even for a headline: below 1.0, ascenders and descenders of neighboring lines can touch. Large display text (" + bigT + " and up) looks best at about 1.0–1.2."
      : "Tight line height for " + szT + " text: lines may collide and the eye loses its place. Below " + bigT + ", keep it at " + minLH.toFixed(2) + " or more (about 1.3–1.6 for body text). Tighter leading, about 1.0–1.2, is for headlines " + bigT + " and up, where the space between lines looks bigger.")
    : big && ST.lh <= 1.25 ? "Tight leading suits a headline at " + szT + ": at " + bigT + " and up, the gaps between lines look bigger, so about 1.0–1.2 holds the lines together as one shape. Body text needs more, about 1.3–1.6."
    : big && ST.lh > 1.5 && ST.lh <= 1.9 ? "Loose for a headline: at " + bigT + " and up, about 1.0–1.2 keeps the lines together. 1.3–1.6 is for body text." : "";
  var tip = lhTip ? lhTip : ST.lh > 1.9 ? "Very loose line height: lines start to look like separate items." : ST.track > 120 && ST.size < 28 ? "Wide tracking makes body text slower to read; save it for short capitals." : U === "pt" ? (ST.size < 8 ? "Very small, even for print: use it only for tiny notes. Print body text is usually 9–12 pt." : ST.size <= 13 ? "A print body size: books and leaflets often use 9–12 pt. Line height between about 1.3 and 1.6 suits most body text." : "Line height between about 1.3 and 1.6 suits most body text.") : ST.size < 14 ? "Small for reading on a screen: body text is usually 16 px or more. For print sizes, choose Units: Print (pt)." : "Line height between about 1.3 and 1.6 suits most body text.";
  $("t-tiptext").textContent = tip;
  this.peek(p, width);
};
Type.unitUI = function(){
  var U = tu(ST);
  qa("[data-unit]", this.root).forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-unit") === U)); });
  qa(".dl-unote", this.root).forEach(function(n){ n.textContent = U === "pt" ? "Print sizes in points: 72 pt = 1 inch. On screen, 1 pt shows as 1.33 px, so 12 pt looks like 16 px. Sizes move in half points." : "Screen sizes in CSS pixels (px). For print sizes like 10.5 pt, choose Print (pt)."; });
};
Type.peek = function(p, width){
  var k = $("t-peekp"); if (!k) return;
  ["fontFamily", "fontWeight", "fontSize", "lineHeight", "letterSpacing", "textAlign"].forEach(function(n){ k.style[n] = p.style[n]; });
  k.style.width = width + "px"; k.setAttribute("dir", p.getAttribute("dir") || "ltr"); k.setAttribute("lang", p.getAttribute("lang") || "en");
  if (k.textContent !== p.textContent) k.textContent = p.textContent;
  this.peekUI();
};
/* show the copy when the real preview has scrolled up out of sight and the Settings are on screen (phones and narrow windows) */
Type.peekUI = function(){
  var pk = $("t-peek"), pv = $("t-mw"), sp = $("t-setp"); if (!pk || !pv || !sp || !ST || CUR !== this) return;
  var tb = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0, a = pv.getBoundingClientRect(), s = sp.getBoundingClientRect();
  /* sit below the lab's own toolbar while it sticks, so Undo and Save stay usable while the sliders move */
  var db = document.querySelector(".dl-bar"), r = db && !db.classList.contains("dl-unstuck") ? db.getBoundingClientRect() : null;
  if (r && r.top <= tb + 2 && r.bottom > tb) tb = r.bottom;
  var show = ST.sec === "tester" && window.innerWidth < 900 && a.bottom < tb + 60 && s.bottom > tb + 120 && s.top < window.innerHeight;
  pk.style.top = (tb + 6) + "px";
  if (pk.hidden === show){ pk.hidden = !show; }
  if (show) this.peekFit();
};
/* the copy shows whole lines only (never a line cut in half), at most about a fifth of the screen; when the text goes on,
   the last line fades out. The "line end" tag sits on the dashed marker. */
Type.peekFit = function(){
  var k = $("t-peekp"), e = $("t-peekend"); if (!k) return;
  var lh = Math.max(8, ST.lh * ST.size * tk(ST)), room = Math.max(lh, Math.min(window.innerHeight * 0.22, 190)), n = Math.max(1, Math.floor(room / lh));
  k.style.maxHeight = ""; var full = k.scrollHeight, more = full > n * lh + 2;
  k.style.maxHeight = (more ? Math.floor(n * lh) : Math.ceil(full)) + "px"; k.classList.toggle("more", more); k.style.setProperty("--fade", Math.round(Math.min(lh, 40) * 0.9) + "px");
  if (e) e.style.left = Math.round(k.offsetLeft + k.offsetWidth) + "px";
};
Type.realCPL = function(p, width, sample){
  try {
    var c = this._cl; if (!c || !document.body.contains(c)){ c = this._cl = document.createElement("div"); c.className = "dl-preview"; c.setAttribute("aria-hidden", "true"); c.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;transition:none"; document.body.appendChild(c); }
    ["fontFamily", "fontWeight", "fontSize", "lineHeight", "letterSpacing"].forEach(function(k){ c.style[k] = p.style[k]; });
    c.style.width = width + "px"; c.setAttribute("dir", p.getAttribute("dir") || "ltr"); c.setAttribute("lang", p.getAttribute("lang") || "en"); c.textContent = sample;
    var t = c.firstChild, r = document.createRange(), tops = [], n = [], i, rc;
    if (!t) return 0;
    for (i = 0; i < sample.length; i++){ r.setStart(t, i); r.setEnd(t, i + 1); rc = r.getClientRects()[0]; if (!rc) continue; var y = Math.round(rc.top); if (!tops.length || Math.abs(y - tops[tops.length - 1]) > 2){ tops.push(y); n.push(0); } n[n.length - 1]++; }
    if (n.length < 3) return 0;
    n.pop();   /* the last line is usually short: leave it out */
    return Math.round(n.reduce(function(a, b){ return a + b; }, 0) / n.length);
  } catch(e){ return 0; }
};
Type.pair = function(){
  var hd = FONT[ST.head] || FONT.bodoni, bd = FONT[ST.body] || FONT.opensans;
  $("t-head").value = hd.id; $("t-body").value = bd.id;
  $("t-side").innerHTML = [["Heading", hd, 700], ["Body", bd, 400]].map(function(q){ return '<div class="dl-face"><span class="sub">' + q[0] + '</span><span class="ag" style="font-family:' + esc(fam(q[1].id)) + ';font-weight:' + fw(q[1].id, q[2]) + '">' + (q[1].id === "bebas" ? "AA" : "Aa") + '</span><b>' + esc(q[1].name) + '</b><span class="small muted">' + esc(q[1].cls) + '</span></div>'; }).join("");
  var a = $("t-art"); a.querySelector(".hd").style.fontFamily = fam(hd.id); a.querySelector(".hd").style.fontWeight = fw(hd.id, 700); a.querySelector(".k").style.fontFamily = fam(bd.id);
  qa("p", a).forEach(function(p){ p.style.fontFamily = fam(bd.id); });
  var tip = pairTip(hd.id, bd.id), el = $("t-pairtip");
  el.textContent = tip.text; el.setAttribute("data-v", tip.v);
};
Type.scale = function(){
  var hd = FONT[ST.head] || FONT.bodoni, bd = FONT[ST.body] || FONT.opensans, b = ST.base, r = ST.ratio, U = tu(ST), K = tk(ST), RB = TUNIT[U].base;
  this.unitUI();
  var be = $("t-base"); be.min = RB[0]; be.max = RB[1]; be.step = RB[2]; be.value = b; $("t-baseo").textContent = fmtN(b) + " " + U;
  qa("[data-ratio]", this.root).forEach(function(x){ x.setAttribute("aria-pressed", String(+x.getAttribute("data-ratio") === r)); });
  var steps = [["H1", b * r * r * r, hd, 700, "Main title"], ["H2", b * r * r, hd, 700, "Section heading"], ["H3", b * r, hd, 600, "Subheading"], ["Body", b, bd, 400, "Text for reading, sized for comfort."], ["Caption", b / r, bd, 400, "Captions, notes and labels"]];
  $("t-ladder").innerHTML = steps.map(function(s){ return '<div class="rung"><span class="lab"><b>' + s[0] + '</b><span>' + r1(s[1]) + ' ' + U + '</span></span><span class="spec" style="font-family:' + esc(fam(s[2].id)) + ';font-weight:' + fw(s[2].id, s[3]) + ';font-size:' + r1(Math.min(s[1] * K, 96)) + 'px">' + esc(s[4]) + '</span></div>'; }).join("");
};
/* anatomy: the word drawn large; lines from the font's own measurements; letter parts found from the pixels of each letter */
Type.anatomy = function(){
  var cv = $("t-ana"), wrapW = cv.parentNode.clientWidth || 320, W = Math.min(wrapW, 760), H = Math.round(W * 0.56), dpr = Math.min(2, window.devicePixelRatio || 1);
  $("t-anaf").value = ST.ana;
  qa("[data-part]", this.root).forEach(function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-part") === ST.part)); });
  var part = PARTS.filter(function(p){ return p[0] === ST.part; })[0] || PARTS[0], fstr0 = function(sz){ return "400 " + sz + "px " + fam(ST.ana); };
  var key = [W, dpr, ST.ana, ST.part, document.documentElement.getAttribute("data-theme") || "", matchMedia("(prefers-color-scheme: dark)").matches, (function(){ try { return document.fonts.check(fstr0(40)); } catch(e){ return ""; } })()].join("|"); if (this._ak === key) return; this._ak = key;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + "px"; cv.style.height = H + "px";
  var x = cv.getContext("2d"), word = "Hobby", fstr = function(sz){ return "400 " + sz + "px " + fam(ST.ana); };
  var F = H * 0.46; x.font = fstr(F); var tw = x.measureText(word).width; if (tw > W * 0.84){ F *= W * 0.84 / tw; x.font = fstr(F); tw = x.measureText(word).width; }
  var x0 = (W - tw) / 2, base = H * 0.68;
  function asc(s){ var m = x.measureText(s); return m.actualBoundingBoxAscent || 0; } function des(s){ var m = x.measureText(s); return m.actualBoundingBoxDescent || 0; }
  var xh = asc("x"), cap = asc("H"), ah = Math.max(asc("b"), asc("d"), asc("h")), dh = Math.max(des("p"), des("y"));
  var ink = css("--ink"), soft = css("--soft"), acc = css("--rose"), line = css("--line"), bg = css("--panel");
  x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = bg; x.fillRect(0, 0, W, H);
  var gl = [["baseline", base, "Baseline"], ["xheight", base - xh, "x-height"], ["cap", base - cap, "Cap height"], ["asc", base - ah, "Ascender line"], ["desc", base + dh, "Descender line"]];
  gl.forEach(function(g){ var on = g[0] === ST.part; x.strokeStyle = on ? acc : line; x.lineWidth = on ? 2.5 : 1; x.setLineDash(on ? [] : [4, 4]); x.beginPath(); x.moveTo(6, Math.round(g[1]) + 0.5); x.lineTo(W - 6, Math.round(g[1]) + 0.5); x.stroke(); });
  x.setLineDash([]);
  var lettersX = []; for (var i = 0; i < word.length; i++) lettersX.push(x0 + x.measureText(word.slice(0, i)).width);
  /* per-letter masks, in device pixels */
  var PW = cv.width, PH = cv.height, off = this._off || (this._off = document.createElement("canvas")); off.width = PW; off.height = PH; var ox = off.getContext("2d");
  function mask(i){ ox.setTransform(1, 0, 0, 1, 0, 0); ox.clearRect(0, 0, PW, PH); ox.setTransform(dpr, 0, 0, dpr, 0, 0); ox.font = fstr(F); ox.fillStyle = "#000"; ox.textBaseline = "alphabetic"; ox.textAlign = "left"; ox.fillText(word[i], lettersX[i], base); var d = ox.getImageData(0, 0, PW, PH).data, a = new Uint8Array(PW * PH), al = new Uint8Array(PW * PH), bb = [PW, PH, -1, -1]; for (var p = 0, q = 3; p < a.length; p++, q += 4){ al[p] = d[q] > 24 ? 1 : 0; if (d[q] > 110){ a[p] = 1; var px = p % PW, py = (p - px) / PW; if (px < bb[0]) bb[0] = px; if (py < bb[1]) bb[1] = py; if (px > bb[2]) bb[2] = px; if (py > bb[3]) bb[3] = py; } } return {a:a, al:al, bb:bb}; }
  function runs(m, y0, y1, x0b, x1b, need){ var out = [], cur = null; for (var cx = x0b; cx <= x1b; cx++){ var n = 0, t = 0; for (var cy = Math.round(y0); cy <= Math.round(y1); cy++){ t++; if (m.a[cy * PW + cx]) n++; } var on = t && n / t >= need; if (on){ if (!cur) cur = [cx, cx]; else cur[1] = cx; } else if (cur){ out.push(cur); cur = null; } } if (cur) out.push(cur); return out; }
  function counters(m){ var b = m.bb, x1 = Math.max(0, b[0] - 2), y1 = Math.max(0, b[1] - 2), x2 = Math.min(PW - 1, b[2] + 2), y2 = Math.min(PH - 1, b[3] + 2), w = x2 - x1 + 1, h = y2 - y1 + 1, seen = new Uint8Array(w * h), st = [];
    for (var cx = 0; cx < w; cx++){ st.push(cx, 0, cx, h - 1); } for (var cy = 0; cy < h; cy++){ st.push(0, cy, w - 1, cy); }
    while (st.length){ var yy = st.pop(), xx = st.pop(); if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; var k = yy * w + xx; if (seen[k] || m.al[(yy + y1) * PW + xx + x1]) continue; seen[k] = 1; st.push(xx + 1, yy, xx - 1, yy, xx, yy + 1, xx, yy - 1); }
    var out = []; for (var yy2 = 0; yy2 < h; yy2++) for (var xx2 = 0; xx2 < w; xx2++){ var kk = yy2 * w + xx2; if (!seen[kk] && !m.al[(yy2 + y1) * PW + xx2 + x1]) out.push((yy2 + y1) * PW + xx2 + x1); } return out; }
  var hi = new Uint8Array(PW * PH), tint = new Uint8Array(PW * PH), note = "";
  var D = dpr, bY = Math.round(base * D), xY = Math.round((base - xh) * D);
  if (ST.part === "asc"){ var mb = mask(2); for (var p = 0; p < hi.length; p++) if (mb.a[p] && p / PW < xY - 1) hi[p] = 1; }
  else if (ST.part === "desc"){ [3, 4].forEach(function(i){ var m = mask(i); for (var p = 0; p < hi.length; p++) if (m.a[p] && p / PW > bY + 1) hi[p] = 1; }); }
  else if (ST.part === "counter"){ [1, 2].forEach(function(i){ counters(mask(i)).forEach(function(p){ tint[p] = 1; }); }); }
  else if (ST.part === "stem" || ST.part === "serif"){
    var mh = mask(0), b0 = mh.bb, hh = b0[3] - b0[1], st = runs(mh, b0[1] + hh * 0.14, b0[1] + hh * 0.36, b0[0], b0[2], 0.97);
    if (ST.part === "stem"){ var s0 = st[0]; if (s0) for (var p2 = 0; p2 < hi.length; p2++){ var px = p2 % PW; if (mh.a[p2] && px >= s0[0] && px <= s0[1]) hi[p2] = 1; } }
    else {
      /* serifs: letter pixels in the top and bottom bands of the H, outside its stems. Faint edge pixels count too (alpha mask),
         so hairline serifs (Bodoni Moda) are found; very thin ones are drawn a little thicker so they can be seen. */
      var n = 0, tot = 0; for (var p3 = 0; p3 < hi.length; p3++){ if (!mh.al[p3]) continue; tot++; var qx = p3 % PW, qy = (p3 - qx) / PW; var inStem = st.some(function(r){ return qx >= r[0] - 1 && qx <= r[1] + 1; }); var band = qy <= b0[1] + hh * 0.12 || qy >= b0[3] - hh * 0.12; if (!inStem && band){ hi[p3] = 1; n++; } }
      DL.serifStat = {n:n, tot:tot, font:ST.ana};
      if (n < tot * 0.012){ note = " " + FONT[ST.ana].name + " has no serifs: it is a sans serif. Try a serif typeface from the menu."; hi = new Uint8Array(PW * PH); }
      else if (n < tot * 0.09){ var rr = Math.max(1, Math.round(1.5 * D)), h2 = new Uint8Array(PW * PH); for (var p7 = 0; p7 < hi.length; p7++){ if (!hi[p7]) continue; var x7 = p7 % PW, y7 = (p7 - x7) / PW; for (var oy = -rr; oy <= rr; oy++) for (var ox = -rr; ox <= rr; ox++){ var xx7 = x7 + ox, yy7 = y7 + oy; if (xx7 >= 0 && yy7 >= 0 && xx7 < PW && yy7 < PH) h2[yy7 * PW + xx7] = 1; } } hi = h2; note = " " + FONT[ST.ana].name + "’s serifs are hairlines: very thin, flat strokes at the top and bottom of the H. They are drawn a little thicker here so you can see them."; DL.serifStat.hair = true; }
    }
  }
  else if (ST.part === "bowl"){ var m2 = mask(2), bb2 = m2.bb, st2 = runs(m2, bb2[1] + 2, xY - (bY - xY) * 0.15, bb2[0], bb2[2], 0.9), s2 = st2[0]; if (s2) for (var p4 = 0; p4 < hi.length; p4++){ var x4 = p4 % PW, y4 = (p4 - x4) / PW; if (m2.a[p4] && x4 > s2[1] + 1 && y4 >= xY - (bY - xY) * 0.12) hi[p4] = 1; } counters(m2).forEach(function(p){ tint[p] = 2; }); }
  /* draw: counters tinted, then the letters, then the highlighted pixels in the accent color */
  function rgbOf(c){ var h = hex2rgb(c); if (h) return h; var m = /(\d+)\D+(\d+)\D+(\d+)/.exec(c); return m ? [+m[1], +m[2], +m[3]] : [200, 80, 40]; }
  var A = rgbOf(acc);
  if (tint.some ? tint.some(function(v){ return v; }) : true){ x.setTransform(1, 0, 0, 1, 0, 0); var im = x.getImageData(0, 0, PW, PH), d = im.data; for (var p5 = 0; p5 < tint.length; p5++) if (tint[p5]){ var q5 = p5 * 4, al = tint[p5] === 2 ? 0.18 : 0.38; d[q5] = d[q5] * (1 - al) + A[0] * al; d[q5 + 1] = d[q5 + 1] * (1 - al) + A[1] * al; d[q5 + 2] = d[q5 + 2] * (1 - al) + A[2] * al; } x.putImageData(im, 0, 0); x.setTransform(dpr, 0, 0, dpr, 0, 0); }
  x.font = fstr(F); x.fillStyle = ink; x.textBaseline = "alphabetic"; x.textAlign = "left";
  for (var j = 0; j < word.length; j++) x.fillText(word[j], lettersX[j], base);
  if (hi.some ? hi.some(function(v){ return v; }) : true){ x.setTransform(1, 0, 0, 1, 0, 0); var im2 = x.getImageData(0, 0, PW, PH), d2 = im2.data; for (var p6 = 0; p6 < hi.length; p6++) if (hi[p6]){ var q6 = p6 * 4; d2[q6] = A[0]; d2[q6 + 1] = A[1]; d2[q6 + 2] = A[2]; d2[q6 + 3] = 255; } x.putImageData(im2, 0, 0); x.setTransform(dpr, 0, 0, dpr, 0, 0); }
  /* labels */
  x.font = "700 12px " + BODYFONT; x.textAlign = "left";
  gl.forEach(function(g){ if (g[0] !== ST.part) return; x.fillStyle = acc; x.fillText(g[2], 8, g[1] - 5); });
  if (ST.part === "counter" || ST.part === "bowl" || ST.part === "stem" || ST.part === "serif" || ST.part === "asc" || ST.part === "desc"){ x.fillStyle = acc; x.fillText(part[1], 8, 18); }
  cv.setAttribute("aria-label", "The word Hobby in " + FONT[ST.ana].name + ", with the " + part[1].toLowerCase() + " highlighted");
  $("t-def").innerHTML = '<b>' + esc(part[1]) + '.</b> ' + esc(part[2]) + esc(note);
};
/* the PNG: whichever section is open */
Type.card = function(st, scale, fitW, aspect){
  var W = 1200, f = FONT[st.font] || FONT.opensans, s;
  if (st.sec === "anatomy"){ var a = $("t-ana"); if (a && a.width){ var Wa = 1200, Ha = aspect ? Math.round(Wa * aspect) : Math.round(Wa * a.height / a.width); s = fitW ? fitW / Wa * (scale || 1) : (scale || 1); var ca = mkCanvas(Wa * s, Ha * s), xa = ca.getContext("2d"); xa.fillStyle = css("--panel"); xa.fillRect(0, 0, ca.width, ca.height); var k = Math.min(ca.width / a.width, ca.height / a.height); xa.drawImage(a, (ca.width - a.width * k) / 2, (ca.height - a.height * k) / 2, a.width * k, a.height * k); return ca; } }
  var tmp = mkCanvas(10, 10).getContext("2d"), pad = 70, body, H;
  if (st.sec === "pair" || st.sec === "scale"){
    var hd = st.head, bd = st.body, r = st.ratio || 1.25, b = (st.base || 18) * 2 * tk(st);
    var items = st.sec === "scale" ? [["Main title", hd, 700, b * r * r * r], ["Section heading", hd, 700, b * r * r], ["Subheading", hd, 600, b * r], ["Text for reading, sized for comfort: this is the body size, and every other level is built from it.", bd, 400, b], ["Captions, notes and labels", bd, 400, b / r]]
      : [["NEIGHBORHOOD", bd, 700, 22], ["The little library on Elm Street", hd, 700, 64], ["How one wooden box of books turned strangers into neighbors.", bd, 400, 30], ["It started with a single shelf by a garden gate. Anyone could take a book or leave one. Within a month, the box needed a second shelf, and people who had lived on the same street for years began to stop and talk.", bd, 400, 26]];
    H = pad + 50; items.forEach(function(it){ H += setText(tmp, it[0], 0, 0, W - pad * 2, {font:it[1], weight:it[2], size:it[3], lh:it[3] > 40 ? 1.15 : 1.5}, true) + 22; }); H += pad;
    body = function(x){ var y = pad + 10; x.fillStyle = "#8a7563"; x.font = "600 18px " + MONOFONT; x.fillText((st.sec === "scale" ? "Type scale · ratio " + r + " · " : "Pairing · ") + FONT[hd].name + " + " + FONT[bd].name, pad, y); y += 40;
      items.forEach(function(it){ y += setText(x, it[0], pad, y, W - pad * 2, {font:it[1], weight:it[2], size:it[3], lh:it[3] > 40 ? 1.15 : 1.5, color:"#1d1410"}) + 22; }); };
  } else {
    var sc = SAMPLES[st.script] || SAMPLES.en, text = st.text || sc.text, sz = st.size * 2 * tk(st), mw = Math.min(st.measure * 2 * tk(st), W - pad * 2);
    var o = {font:f.id, weight:st.weight, size:sz, lh:st.lh, track:st.track, align:st.align, color:"#1d1410", hyph:true};
    H = pad + 150 + setText(tmp, text, 0, 0, mw, o, true) + pad + 40;
    body = function(x){ x.fillStyle = "#1d1410"; x.font = fw(f.id, 700) + " 76px " + fam(f.id); x.textAlign = "left"; x.fillText(f.script ? f.name : "Aa " + f.name, pad, pad + 60);
      x.fillStyle = "#8a7563"; x.font = "600 18px " + MONOFONT; x.fillText(f.cls + " · " + fmtN(st.size) + " " + tu(st) + " · line height " + (+st.lh).toFixed(2) + " · tracking " + st.track, pad, pad + 100);
      setText(x, text, pad, pad + 140, mw, o); };
  }
  if (aspect) H = Math.max(H, Math.round(W * aspect));
  s = fitW ? fitW / W * (scale || 1) : (scale || 1);
  var c = mkCanvas(W * s, H * s), x = c.getContext("2d"); x.scale(s, s); x.fillStyle = "#fbf7f0"; x.fillRect(0, 0, W, H); x.textBaseline = "alphabetic"; body(x); x.setTransform(1, 0, 0, 1, 0, 0); return c;
};
Type.beforeExport = function(){ return needFonts([[ST.font, ST.weight], [ST.font, 700], [ST.head, 700], [ST.head, 600], [ST.body, 400], [ST.body, 700]]); };

/* =====================================================================
   LAYOUT STUDIO and POSTER DESK: one document model, one canvas renderer (the screen and the PNG match)
   ===================================================================== */
var FORMATS = {
  a4:{name:"A4 page", w:595, h:842, print:true, note:"210 × 297 mm"},
  letter:{name:"US Letter", w:612, h:792, print:true, note:"8.5 × 11 in"},
  a5:{name:"A5 flyer", w:420, h:595, print:true, note:"148 × 210 mm"},
  card:{name:"Business card", w:252, h:144, print:true, note:"3.5 × 2 in"},
  square:{name:"Square post", w:1080, h:1080, social:true, note:"1080 × 1080 px"},
  story:{name:"Story", w:1080, h:1920, social:true, note:"1080 × 1920 px"},
  portrait:{name:"Portrait post 4:5", w:1080, h:1350, social:true, note:"1080 × 1350"},
  slide:{name:"Slide or thumbnail 16:9", w:1920, h:1080, note:"1920 × 1080"},
  phone:{name:"Phone screen", w:390, h:844, screen:"phone", note:"390 × 844 px"},
  desktop:{name:"Desktop screen", w:1440, h:900, screen:"desktop", note:"1440 × 900 px"},
  spread:{name:"Two-page spread (A4 × 2)", w:1190, h:842, print:true, pages:2, note:"420 × 297 mm"},
  icon:{name:"Icon grid", w:480, h:480, icon:24, pad:2, note:"24 × 24 units, 20 px each"}
};
/* the icon grid: a square of 24 × 24 units with a 2-unit padding (the safe area is the 20 × 20 inside it) and keylines:
   a circle 20 units across, a square 18 units, a portrait rectangle 16 × 20 and a landscape one 20 × 16, all centered.
   Its grid is the units themselves, so dragging snaps to whole units. */
function iconGrid(d){ var f = FORMATS[d.fmt] || {}; return f.icon ? {n:f.icon, pad:f.pad, u:d.w / f.icon} : null; }
function iconGridOf(n, u){ return {cols:n - 4, gutter:0, margin:2 * u, rows:n - 4, baseline:u}; }
var PATTERNS = [["sunrise", "Sunrise"], ["hills", "Hills"], ["waves", "Waves"], ["dots", "Dots"], ["stripes", "Stripes"], ["blobs", "Blobs"], ["leaves", "Leaves"], ["confetti", "Confetti"], ["mosaic", "Mosaic"]];
/* Symbols (the "＋ Symbol" block): simple pictograms drawn for this lab on a 24 × 24 grid, one color each.
   Each part is "f" (fill), "e" (fill with holes: even-odd) or "s" (a 2-unit round line) and an SVG path.
   The same paths draw the picker buttons (inline SVG) and the page and PNG (canvas Path2D). */
function CI(cx, cy, r){ return "M" + (cx - r) + " " + cy + "a" + r + " " + r + " 0 1 0 " + 2 * r + " 0a" + r + " " + r + " 0 1 0 " + -2 * r + " 0z"; }
var ICONS = [
  ["arrowR", "Arrow right", [["s", "M4 12h15M13 6l6 6-6 6"]]],
  ["arrowL", "Arrow left", [["s", "M20 12H5M11 6l-6 6 6 6"]]],
  ["arrowU", "Arrow up", [["s", "M12 20V5M6 11l6-6 6 6"]]],
  ["arrowD", "Arrow down", [["s", "M12 4v15M6 13l6 6 6-6"]]],
  ["check", "Check mark", [["s", "M4 12.5l5 5L20 6.5"]]],
  ["cross", "Cross", [["s", "M6 6l12 12M18 6L6 18"]]],
  ["plus", "Plus", [["s", "M12 5v14M5 12h14"]]],
  ["info", "Information", [["e", CI(12, 12, 10) + CI(12, 7.6, 1.5) + "M10.8 10.5h2.4v7.5h-2.4z"]]],
  ["warn", "Warning", [["e", "M12 2.5c.6 0 1.1.3 1.4.8l8.4 15.2c.6 1.1-.2 2.5-1.4 2.5H3.6c-1.2 0-2-1.4-1.4-2.5l8.4-15.2c.3-.5.8-.8 1.4-.8zM10.9 8.5h2.2l-.3 6.5h-1.6z" + CI(12, 17.6, 1.3)]]],
  ["star", "Star", [["f", "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"]]],
  ["heart", "Heart", [["f", "M12 21s-7.5-4.6-9.4-9.3C1.3 8.4 3.3 4.5 7 4.5c2.1 0 3.6 1.1 5 2.9 1.4-1.8 2.9-2.9 5-2.9 3.7 0 5.7 3.9 4.4 7.2C19.5 16.4 12 21 12 21z"]]],
  ["smile", "Smile", [["e", CI(12, 12, 10) + CI(8.6, 9.6, 1.4) + CI(15.4, 9.6, 1.4) + "M7.5 13.5h9a4.5 4.5 0 0 1-9 0z"]]],
  ["clock", "Clock", [["s", CI(12, 12, 9) + "M12 7v5l3.5 2.5"]]],
  ["calendar", "Calendar", [["e", "M4.5 5h15A1.5 1.5 0 0 1 21 6.5v13a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-13A1.5 1.5 0 0 1 4.5 5zM5 10v9h14v-9zM7 12h3v2.5H7zM11 12h3v2.5h-3zM15 12h3v2.5h-3zM7 15.5h3V18H7zM11 15.5h3V18h-3z"], ["s", "M8 2.5v4M16 2.5v4"]]],
  ["pin", "Map pin", [["e", "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" + CI(12, 9, 2.7)]]],
  ["phone", "Phone", [["f", "M6.6 2.6l2.7-.5 2 4.9-2 1.6c1.2 2.7 3.3 4.8 6 6l1.6-2 4.9 2-.5 2.7c-.2 1-1.1 1.7-2.1 1.7C10.6 18.9 5.1 13.4 4.9 4.7c0-1 .7-1.9 1.7-2.1z"]]],
  ["mail", "Mail", [["e", "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM4.4 7.5v.6l7.6 5.6 7.6-5.6v-.6z"]]],
  ["chat", "Speech bubble", [["f", "M4 3.5h16A1.5 1.5 0 0 1 21.5 5v10.5A1.5 1.5 0 0 1 20 17h-9l-5 4.5V17H4a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 4 3.5z"]]],
  ["bell", "Bell", [["f", "M12 2.5a6 6 0 0 0-6 6V13l-2 4h16l-2-4V8.5a6 6 0 0 0-6-6zM9.5 18.5h5a2.5 2.5 0 0 1-5 0z"]]],
  ["house", "House", [["f", "M12 2.5l9.5 8.5H19v10h-5v-6h-4v6H5V11H2.5z"]]],
  ["person", "Person", [["f", CI(12, 6, 3.3) + "M6 21.5V16a6 6 0 0 1 12 0v5.5z"]]],
  ["people", "People", [["f", CI(8.5, 7, 2.8) + "M3 21v-5a5.5 5.5 0 0 1 11 0v5z" + CI(16.5, 7.5, 2.4) + "M15.5 21v-5c0-1.6-.4-3-1.2-4.2a4.6 4.6 0 0 1 7.2 3.8V21z"]]],
  ["chick", "Chick", [["e", CI(13, 7.5, 4) + CI(14.3, 6.8, 0.9)], ["f", CI(11.5, 15, 6) + "M16.6 6.4l3.6 1.3-3.4 1.6z"], ["s", "M9.5 20.5v2M13.5 20.5v2"]]],
  ["paw", "Paw print", [["f", CI(6.5, 10, 2) + CI(10, 6, 2.1) + CI(14, 6, 2.1) + CI(17.5, 10, 2) + "M12 11.5c-3 0-5.5 3.7-5.5 6 0 1.6 1.4 2.5 3 2.5 1 0 1.7-.5 2.5-.5s1.5.5 2.5.5c1.6 0 3-.9 3-2.5 0-2.3-2.5-6-5.5-6z"]]],
  ["leaf", "Leaf", [["f", "M20.5 3C10.5 3 4.5 7.5 4.5 14.5c0 2 .6 3.6 1.4 4.9C14.5 19.5 20.5 13.5 20.5 3z"], ["s", "M3 21.5l9-9"]]],
  ["flower", "Flower", [["f", "M7 3l2.6 2.6L12 2.5l2.4 3.1L17 3v6a5 5 0 0 1-10 0zM12 20c-.6-3.2-3-5-6.5-5 0 3.2 2.6 5.3 6.5 5zM12 18.5c.6-3 3-4.8 6.5-4.8 0 3-2.6 5-6.5 4.8z"], ["s", "M12 13v9"]]],
  ["tree", "Tree", [["f", "M12 2l6.5 8.5h-2.8l4.3 6.5H4l4.3-6.5H5.5z"], ["s", "M12 16v6"]]],
  ["sun", "Sun", [["f", CI(12, 12, 4.5)], ["s", "M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.8 4.8l1.8 1.8M17.4 17.4l1.8 1.8M4.8 19.2l1.8-1.8M17.4 6.6l1.8-1.8"]]],
  ["moon", "Moon", [["f", "M20.5 14.5A9 9 0 1 1 9.5 3.5a7.2 7.2 0 0 0 11 11z"]]],
  ["cloud", "Cloud", [["f", "M7 19.5a4.7 4.7 0 0 1-.7-9.4 6.2 6.2 0 0 1 12 .9 4.3 4.3 0 0 1-.3 8.5z"]]],
  ["umbrella", "Umbrella", [["f", "M12 2.5a9.5 9.5 0 0 0-9.5 9.5h19A9.5 9.5 0 0 0 12 2.5z"], ["s", "M12 12v7a2 2 0 0 1-4 0"]]],
  ["drop", "Water drop", [["f", "M12 2.3S5.3 10 5.3 14.7a6.7 6.7 0 0 0 13.4 0C18.7 10 12 2.3 12 2.3z"]]],
  ["bolt", "Lightning", [["f", "M13.5 1.5L4.5 13.5h6.2L9.5 22.5l10-12.5h-6.3z"]]],
  ["cup", "Cup", [["f", "M3.5 8.5h14v5.5a5.5 5.5 0 0 1-5.5 5.5H9A5.5 5.5 0 0 1 3.5 14z"], ["s", "M17.5 10.5h1a2.5 2.5 0 0 1 0 5h-1.3M3 22h15M8 2.5c-1 1.2 1 2 0 3.5M12.5 2.5c-1 1.2 1 2 0 3.5"]]],
  ["bread", "Bread", [["e", "M5 11C3.3 10.5 2.5 9.2 2.5 8 2.5 5.2 6.5 3.5 12 3.5s9.5 1.7 9.5 4.5c0 1.2-.8 2.5-2.5 3v8.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5zM8.5 9.5l.9-.9 2.2 2.2-.9.9zM12.5 13.5l.9-.9 2.2 2.2-.9.9zM13 8.5l.9-.9 2.2 2.2-.9.9z"]]],
  ["cake", "Cake", [["f", "M4.5 11h15a1 1 0 0 1 1 1v8.5h-17V12a1 1 0 0 1 1-1zM12 2c-1 1.1-1.5 1.9-1.5 2.6a1.5 1.5 0 0 0 3 0c0-.7-.5-1.5-1.5-2.6z"], ["s", "M12 8v3M2 21.5h20"]]],
  ["apple", "Apple", [["f", "M12 7.6c-1.6-1-5.6-1.5-7 2-1.3 3.2.3 8.2 2.6 10.4 1.2 1.2 2.6 1 3.4.6.7-.3 1.3-.3 2 0 .8.4 2.2.6 3.4-.6 2.3-2.2 3.9-7.2 2.6-10.4-1.4-3.5-5.4-3-7-2zM12.6 6.6c0-2.3 1.5-3.9 3.9-4.1-.1 2.4-1.6 4-3.9 4.1z"]]],
  ["book", "Book", [["s", "M12 6.5C10 5 7 4.5 3 5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zM12 6.5v14"]]],
  ["music", "Music note", [["f", "M9 5.5l11-2.3v3L9 8.5z" + CI(6.5, 17.5, 2.7) + CI(17.5, 15.5, 2.7)], ["s", "M9 17.5V6M20 15.5V4"]]],
  ["bike", "Bicycle", [["s", CI(5.5, 16, 3.7) + CI(18.5, 16, 3.7) + "M5.5 16H11L9 8.5M5.5 16L9 8.5M9 8.5h7M16 8.5L11 16M16 8.5l2.5 7.5M16 8.5l.5-3h2.5M7 8.5h4"]]],
  ["bus", "Bus", [["e", "M5 2.5h14A1.5 1.5 0 0 1 20.5 4v14h-17V4A1.5 1.5 0 0 1 5 2.5zM6 5.5v6h12v-6z" + CI(7.5, 14.8, 1.3) + CI(16.5, 14.8, 1.3)], ["s", "M7 18v3M17 18v3"]]],
  ["camera", "Camera", [["e", "M4 6.5h3.5L9 4h6l1.5 2.5H20a1.5 1.5 0 0 1 1.5 1.5v10.5A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5V8A1.5 1.5 0 0 1 4 6.5z" + CI(12, 13, 4.3) + CI(12, 13, 2.3)]]],
  ["gift", "Gift", [["f", "M3 8h8v4H3zM13 8h8v4h-8zM4.5 13.5H11V21H4.5zM13 13.5h6.5V21H13z"], ["s", "M12 8C10.5 4.5 6.5 4 7 6.5 7.3 8 10 8 12 8zm0 0c1.5-3.5 5.5-4 5-1.5-.3 1.5-3 1.5-5 1.5z"]]],
  ["ticket", "Ticket", [["e", "M2.5 6.5h19v3.5a2 2 0 0 0 0 4v3.5h-19V14a2 2 0 0 0 0-4zM14.5 8h1.2v2h-1.2zM14.5 11h1.2v2h-1.2zM14.5 14h1.2v2h-1.2z"]]],
  ["tag", "Price tag", [["e", "M3 3h8.5l10 10-8.5 8.5-10-10z" + CI(7.6, 7.6, 1.8)]]],
  ["wrench", "Wrench", [["f", "M15.2 2.5a6 6 0 0 0-5.6 8.1l-6.8 6.8a2.3 2.3 0 0 0 3.3 3.3l6.8-6.8a6 6 0 0 0 8.1-5.6c0-.6-.1-1.1-.2-1.6l-3.4 3.4-3.1-.8-.8-3.1 3.4-3.4c-.5-.1-1-.3-1.7-.3z"]]],
  ["bulb", "Light bulb", [["f", "M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2zM9 18.5h6V20H9zM10 21h4v1.5h-4z"]]],
  ["globe", "Globe", [["s", CI(12, 12, 9.3) + "M2.7 12h18.6M12 2.7c2.6 2.6 3.9 5.7 3.9 9.3s-1.3 6.7-3.9 9.3C9.4 18.7 8.1 15.6 8.1 12S9.4 5.3 12 2.7z"]]],
  ["bag", "Shopping bag", [["f", "M4.5 8h15l-1.2 13.5H5.7z"], ["s", "M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"]]],
  ["flag", "Flag", [["f", "M6 3.5h13l-3 4.5 3 4.5H6z"], ["s", "M5 2.5v19"]]]
];
var ICON = {}; ICONS.forEach(function(i){ ICON[i[0]] = i; });
DL.ICONS = ICONS.map(function(i){ return i[0]; });
function iconSVG(id){
  var ic = ICON[id] || ICON.star;
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ic[2].map(function(p){ return p[0] === "s" ? '<path d="' + p[1] + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="' + p[1] + '" fill="currentColor"' + (p[0] === "e" ? ' fill-rule="evenodd"' : '') + '/>'; }).join("") + '</svg>';
}
var P2D = {};
function drawIcon(x, id, X, Y, W, H, color, cap, stretch){
  var ic = ICON[id] || ICON.star, k = Math.min(W, H) / 24, sq = cap === "square";
  /* stretch (Keep proportions off): the symbol fills its box, squashed or pulled out of shape, strokes and all */
  x.save(); if (stretch){ x.translate(X, Y); x.scale(W / 24, H / 24); } else { x.translate(X + (W - 24 * k) / 2, Y + (H - 24 * k) / 2); x.scale(k, k); }
  x.fillStyle = color; x.strokeStyle = color; x.lineWidth = 2; x.lineCap = sq ? "square" : "round"; x.lineJoin = sq ? "miter" : "round";
  ic[2].forEach(function(p){
    var path = null; try { path = P2D[p[1]] || (P2D[p[1]] = new Path2D(p[1])); } catch(e){}
    if (!path){ if (p[0] !== "s"){ x.globalAlpha *= 0.4; x.fillRect(2, 2, 20, 20); } return; }
    if (p[0] === "s") x.stroke(path); else x.fill(path, p[0] === "e" ? "evenodd" : "nonzero");
  });
  x.restore();
}
/* Shapes (the "＋ Shape" block). Filled shapes are drawn to fill the block's box. A line fills its box too: its length is the
   box's long side and its thickness the short side, so a tall thin box is an upright line, never a dot. An arc is a curved
   stroke with its own thickness (b.thick).
   Paths are on a 100 × 100 grid, stretched to the box. The same paths draw the picker buttons (inline SVG). */
function starPath(){ var o = []; for (var i = 0; i < 10; i++){ var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 20 : 50; o.push((50 + r * Math.cos(a)).toFixed(1) + " " + (55 + r * Math.sin(a)).toFixed(1)); } return "M" + o.join("L") + "Z"; }
var SHAPES = [
  ["rect", "Box", "M8 20h84v60H8z"],
  ["pill", "Pill", "M30 28h40a22 22 0 0 1 0 44H30a22 22 0 0 1 0-44z"],
  ["ellipse", "Circle", "M50 8a42 42 0 1 1 0 84a42 42 0 1 1 0-84z"],
  ["line", "Line", ""],
  ["triangle", "Triangle", "M50 0L100 100H0z"],
  ["diamond", "Diamond", "M50 0L100 50 50 100 0 50z"],
  ["drop", "Drop", "M50 0C62 20 100 42 100 66A50 34 0 0 1 0 66C0 42 38 20 50 0z"],
  ["star", "Star", starPath()],
  ["arc", "Arc", ""]
];
var SHAPE = {}; SHAPES.forEach(function(q){ SHAPE[q[0]] = q; });
DL.SHAPES = SHAPES.map(function(q){ return q[0]; });
function isStroke(b){ return b.shape === "line" || b.shape === "arc"; }
/* Fill: solid or none (outline only), for Arc, Triangle, Diamond, Circle, Pill and Star. An Arc is a stroke unless set to solid
   (then it is a filled half-oval, a dome); the others are solid unless set to none (then an outline of Thickness, drawn inside the box). */
var OUTLINABLE = {arc:1, triangle:1, diamond:1, ellipse:1, pill:1, star:1};
function noFill(b){ return b.kind === "shape" && OUTLINABLE[b.shape] ? (b.fillmode ? b.fillmode === "none" : b.shape === "arc") : false; }
DL.noFill = function(id){ var b = ST.doc.blocks.filter(function(o){ return o.id === id; })[0]; return !!(b && noFill(b)); };
/* Line ends (b.cap): "round" or "square". Arcs and symbols are round unless set; a Line saved before the choice existed has no
   b.cap and keeps its square ends, while a new Line gets cap "round" (Layout.setShape). A square-ended arc or symbol reaches as
   far as a round one; a Line's ends stay inside its box either way. */
function capOf(b){ return b.cap === "round" || b.cap === "square" ? b.cap : b.kind === "shape" && b.shape === "line" ? "square" : "round"; }
function hasStrokes(id){ return (ICON[id] || ICON.star)[2].some(function(p){ return p[0] === "s"; }); }
DL.capOf = capOf;
/* a Line: its box is the line (long side = length, short side = thickness). Arrowhead (b.arrow): "end" (the right end, or the
   bottom of an upright line), "both", or none. A head is 3 × the thickness long (at least 8) and as wide, its tip at the box's end. */
function arrowHead(t, L, both){ return Math.min(Math.max(3 * t, 8), (both ? L / 2 : L) * 0.9); }
DL.arrowHead = arrowHead;
function drawLineShape(x, b, X, Y, W, H){
  var hor = W >= H, L = Math.max(0.5, hor ? W : H), t = Math.max(0.5, hor ? H : W), ar = b.arrow === "end" || b.arrow === "both" ? b.arrow : "", both = ar === "both";
  var hl = ar ? arrowHead(t, L, both) : 0, hw = ar ? Math.max(hl, 1.6 * t) / 2 : 0, a = both ? hl * 0.6 : 0, c = ar ? L - hl * 0.6 : L;
  x.save();
  if (hor) x.translate(X, Y + H / 2); else { x.translate(X + W / 2, Y); x.rotate(Math.PI / 2); }
  if (c > a){ rrect(x, a, -t / 2, c - a, t, capOf(b) === "round" ? t / 2 : 0); x.fill(); }
  function head(tip, dir){ x.beginPath(); x.moveTo(tip, 0); x.lineTo(tip - dir * hl, -hw); x.lineTo(tip - dir * hl, hw); x.closePath(); x.fill(); }
  if (ar) head(L, 1);
  if (both) head(0, -1);
  x.restore();
}
function thickOf(b){ return b.shape === "line" ? r1(Math.max(0.5, Math.min(b.w, b.h || 6))) : b.thick > 0 ? b.thick : 6; }
function shapeSVG(id){
  var q = SHAPE[id] || SHAPE.rect;
  if (id === "line") return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="M12 88L88 12" stroke="currentColor" stroke-width="12" stroke-linecap="round"/></svg>';
  if (id === "arc") return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="M12 84A38 60 0 0 1 88 84" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round"/></svg>';
  return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="' + q[2] + '" fill="currentColor"/></svg>';
}
function drawShape(x, b){
  var X = b.x, Y = b.y, W = b.w, H = b.h || 10, sh = b.shape || "rect", t;
  x.fillStyle = b.fill || "#e07a4d"; x.strokeStyle = b.fill || "#e07a4d";
  if (sh === "ellipse" && !noFill(b)){ x.beginPath(); x.ellipse(X + W / 2, Y + H / 2, Math.abs(W / 2), Math.abs(H / 2), 0, 0, 7); x.fill(); }
  else if (sh === "line"){ drawLineShape(x, b, X, Y, W, H); }
  else if (OUTLINABLE[sh] && (sh === "arc" ? !noFill(b) : noFill(b))){
    var p = new Path2D();
    if (sh === "arc"){ p.ellipse(X + W / 2, Y + H, Math.max(0.5, Math.abs(W / 2)), Math.max(0.5, Math.abs(H)), 0, Math.PI, 2 * Math.PI); p.closePath(); x.fill(p); return; }
    if (sh === "ellipse") p.ellipse(X + W / 2, Y + H / 2, Math.abs(W / 2), Math.abs(H / 2), 0, 0, 7);
    else if (sh === "pill"){ var r = Math.min(W, H) / 2; p.moveTo(X + r, Y); p.lineTo(X + W - r, Y); p.arcTo(X + W, Y, X + W, Y + r, r); p.arcTo(X + W, Y + H, X + W - r, Y + H, r); p.lineTo(X + r, Y + H); p.arcTo(X, Y + H, X, Y + H - r, r); p.arcTo(X, Y, X + r, Y, r); p.closePath(); }
    else { try { p.addPath(new Path2D(SHAPE[sh][2]), new DOMMatrix([W / 100, 0, 0, H / 100, X, Y])); } catch(e){ p.rect(X, Y, W, H); } }
    /* an inner outline: the stroke is twice the Thickness, clipped to the shape, so it never grows past the box */
    x.save(); x.clip(p); x.lineWidth = 2 * thickOf(b); x.lineJoin = "miter"; x.stroke(p); x.restore();
  }
  else if (sh === "arc"){ t = thickOf(b); x.lineWidth = t; x.lineCap = capOf(b) === "square" ? "square" : "round"; x.beginPath(); x.ellipse(X + W / 2, Y + H, Math.max(0.5, W / 2 - t / 2), Math.max(0.5, H - t / 2), 0, Math.PI, 2 * Math.PI); x.stroke(); }
  else if (sh === "pill" || sh === "rect" || !SHAPE[sh] || !SHAPE[sh][2]){ rrect(x, X, Y, W, H, sh === "pill" ? Math.min(W, H) / 2 : (b.radius || 0)); x.fill(); }
  else { var path = null; try { path = P2D[SHAPE[sh][2]] || (P2D[SHAPE[sh][2]] = new Path2D(SHAPE[sh][2])); } catch(e){} x.save(); x.translate(X, Y); x.scale(W / 100, H / 100); if (path) x.fill(path); else x.fillRect(0, 0, 100, 100); x.restore(); }
}
/* rotation: b.rot in degrees, clockwise, about the block's center */
function rotOf(b){ return +b.rot || 0; }
function snapAngle(a, step){ a = Math.round(((+a % 360) + 540) % 360 - 180); if (a === -180) a = 180; return step > 1 ? (Math.round(a / step) * step === -180 ? 180 : Math.round(a / step) * step) : a; }
function bbox(b){ var h = bh(b), a = rotOf(b) * Math.PI / 180; if (!a) return {x:b.x, y:b.y, w:b.w, h:h}; var c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), ew = b.w * c + h * s, eh = b.w * s + h * c; return {x:b.x + b.w / 2 - ew / 2, y:b.y + h / 2 - eh / 2, w:ew, h:eh}; }
/* the colors of a ＋ Image pattern (b.pcol): "mine" = My palette from the Color Studio, "gray" = grays only (true neutrals),
   "custom" = a 5-step blend between two colors the learner picks (b.pcA, b.pcB). The result is stored in b.pal, which the renderer uses. */
var GRAYS = ["#ececec", "#b8b8b8", "#808080", "#4d4d4d", "#1f1f1f"];
function blend(a, b, t){ var A = hex2rgb(a) || [0, 0, 0], B = hex2rgb(b) || [255, 255, 255]; return rgb2hex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]); }
function patPal(mode, a, b){ if (mode === "gray") return GRAYS.slice(); if (mode === "custom") return [0, 0.25, 0.5, 0.75, 1].map(function(t){ return blend(a, b, t); }); return sharedPalette().slice(); }
DL.patPal = patPal;
/* generated placeholder images: shapes and patterns in the given colors, the same every time for a seed */
function drawPattern(x, kind, seed, X, Y, W, H, pal){
  var R = prng(seed * 9301 + 49297), p = pal && pal.length >= 3 ? pal : sharedPalette(), c = function(i){ return p[i % p.length]; };
  x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip(); x.translate(X, Y);
  var i, n;
  if (kind === "sunrise" || kind === "hills"){
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c(0)); g.addColorStop(1, c(3)); x.fillStyle = g; x.fillRect(0, 0, W, H);
    if (kind === "sunrise"){ x.fillStyle = c(4); x.beginPath(); x.arc(W * (0.3 + R() * 0.4), H * 0.55, Math.min(W, H) * 0.2, 0, 7); x.fill(); }
    for (n = 0; n < 3; n++){ x.fillStyle = c(1 + n); x.beginPath(); x.moveTo(0, H); var base = H * (0.55 + n * 0.14), amp = H * (0.12 - n * 0.025), ph = R() * 6, fr = 1 + R() * 2; for (i = 0; i <= 40; i++){ var tx = W * i / 40; x.lineTo(tx, base - Math.sin(i / 40 * Math.PI * fr + ph) * amp); } x.lineTo(W, H); x.closePath(); x.fill(); }
  } else if (kind === "waves"){
    x.fillStyle = c(0); x.fillRect(0, 0, W, H);
    for (n = 0; n < 6; n++){ x.fillStyle = c(1 + n % (p.length - 1)); x.beginPath(); var by = H * (0.2 + n * 0.15), am = H * 0.05, fr2 = 2 + R() * 2, ph2 = R() * 6; x.moveTo(0, H); for (i = 0; i <= 60; i++){ x.lineTo(W * i / 60, by + Math.sin(i / 60 * Math.PI * fr2 + ph2) * am); } x.lineTo(W, H); x.closePath(); x.fill(); }
  } else if (kind === "dots"){
    x.fillStyle = c(0); x.fillRect(0, 0, W, H); var s = Math.max(W, H) / 9;
    for (var yy = 0; yy < H + s; yy += s) for (var xx = (yy / s % 2) * s / 2; xx < W + s; xx += s){ x.fillStyle = c(1 + Math.floor(R() * (p.length - 1))); x.beginPath(); x.arc(xx, yy, s * (0.18 + R() * 0.16), 0, 7); x.fill(); }
  } else if (kind === "stripes"){
    x.fillStyle = c(0); x.fillRect(0, 0, W, H); x.rotate(-0.5); var sw = Math.max(W, H) / 10;
    for (i = -12; i < 24; i++){ x.fillStyle = c(1 + ((i % (p.length - 1)) + p.length - 1) % (p.length - 1)); x.fillRect(i * sw * 1.6, -H, sw, H * 4); }
  } else if (kind === "blobs" || kind === "confetti"){
    x.fillStyle = c(0); x.fillRect(0, 0, W, H);
    for (i = 0; i < (kind === "blobs" ? 7 : 70); i++){ x.fillStyle = c(1 + Math.floor(R() * (p.length - 1))); x.globalAlpha = kind === "blobs" ? 0.85 : 1; x.save(); x.translate(R() * W, R() * H); x.rotate(R() * 6);
      if (kind === "blobs"){ x.beginPath(); x.arc(0, 0, Math.min(W, H) * (0.12 + R() * 0.25), 0, 7); x.fill(); } else { var cs = Math.min(W, H) * 0.035; x.fillRect(-cs, -cs / 2.5, cs * 2, cs / 1.25); } x.restore(); }
    x.globalAlpha = 1;
  } else if (kind === "leaves"){
    x.fillStyle = c(0); x.fillRect(0, 0, W, H);
    for (i = 0; i < 26; i++){ var lx = R() * W, ly = R() * H, ls = Math.min(W, H) * (0.08 + R() * 0.1), la = R() * 6.28; x.save(); x.translate(lx, ly); x.rotate(la); x.fillStyle = c(1 + Math.floor(R() * (p.length - 1))); x.beginPath(); x.moveTo(-ls, 0); x.quadraticCurveTo(0, -ls * 0.6, ls, 0); x.quadraticCurveTo(0, ls * 0.6, -ls, 0); x.fill(); x.strokeStyle = "rgba(0,0,0,.18)"; x.lineWidth = Math.max(1, ls * 0.05); x.beginPath(); x.moveTo(-ls * 0.9, 0); x.lineTo(ls * 0.9, 0); x.stroke(); x.restore(); }
  } else {
    var cols = 8, cw = W / cols, rows = Math.ceil(H / cw);
    for (var ry = 0; ry < rows; ry++) for (var rx = 0; rx < cols; rx++){ x.fillStyle = c(Math.floor(R() * p.length)); x.fillRect(rx * cw, ry * cw, cw + 0.5, cw + 0.5); if (R() > 0.6){ x.fillStyle = c(Math.floor(R() * p.length)); x.beginPath(); if (R() > 0.5) x.arc(rx * cw + (R() > 0.5 ? cw : 0), ry * cw + (R() > 0.5 ? cw : 0), cw, 0, 7); else { x.moveTo(rx * cw, ry * cw); x.lineTo(rx * cw + cw, ry * cw + cw); x.lineTo(rx * cw, ry * cw + cw); } x.fill(); } }
  }
  x.restore();
}
function imgFor(src, cb){
  var id = src.slice(6), u = PHOTOS[id]; if (!u) return null;
  var im = IMGS[id]; if (im) return im.complete && im.naturalWidth ? im : null;
  im = IMGS[id] = new Image(); im.onload = function(){ if (cb) cb(); }; im.src = u; return null;
}
/* draw a whole document. o: {redraw (when a photo finishes loading), skipText} */
function drawDoc(x, doc, s, o){
  o = o || {};
  x.save(); x.scale(s, s);
  x.fillStyle = doc.bg || "#ffffff"; x.fillRect(0, 0, doc.w, doc.h);
  (doc.blocks || []).forEach(function(b){
    x.save(); x.globalAlpha = b.opacity == null ? 1 : b.opacity;
    var rot = rotOf(b);
    if (b.kind === "text"){ var nat = Math.max(4, setText(x, b.text, b.x, b.y, Math.max(8, b.w), b, true)); b.h = b.fh > 0 ? +b.fh : nat; }
    if (gone(b)){ if (o.over) delete o.over[b.id]; x.restore(); return; }
    if (rot){ var cx = b.x + b.w / 2, cy = b.y + (b.h || 10) / 2; x.translate(cx, cy); x.rotate(rot * Math.PI / 180); x.translate(-cx, -cy); }
    if (b.kind === "text"){ setText(x, b.text, b.x, b.y, Math.max(8, b.w), b); if (o.over){ if (setText.over) o.over[b.id] = setText.over; else delete o.over[b.id]; } }
    else if (b.kind === "image"){
      rrect(x, b.x, b.y, b.w, b.h, b.radius || 0); x.clip();
      var src = b.src || "gen:sunrise:1";
      if (/^photo:/.test(src)){ var im = imgFor(src, o.redraw); if (im){ var pc = photoBox(b, im); x.drawImage(im, pc.x, pc.y, pc.w, pc.h); } else { x.fillStyle = "#d9d2c5"; x.fillRect(b.x, b.y, b.w, b.h); x.fillStyle = "#6b5444"; x.font = "600 " + Math.max(9, Math.min(b.w, b.h) / 10) + "px " + BODYFONT; x.textAlign = "center"; x.fillText(PHOTOS[src.slice(6)] ? "Loading photo…" : "Photo not on this device", b.x + b.w / 2, b.y + b.h / 2); } }
      else { var q = src.split(":"); drawPattern(x, q[1] || "sunrise", +q[2] || 1, b.x, b.y, b.w, b.h, b.pal); }
    } else if (b.kind === "shape"){ drawShape(x, b); } else if (b.kind === "icon"){ drawIcon(x, b.icon, b.x, b.y, b.w, b.h, b.fill || "#222222", capOf(b), !!b.free); }
    x.restore();
  });
  x.restore();
}
/* a photo in its frame (crop and pan): pfit "fill" (default: covers the frame) or "fit" (the whole photo shows), pz the zoom
   (1 to 3 = 100% to 300%), px and py the position (0 to 100: 0 shows the left or top edge, 50 the middle, 100 the right or bottom) */
var PZMAX = 3;
function photoBox(b, im){
  var nw = im.naturalWidth || im.width || 1, nh = im.naturalHeight || im.height || 1, f = b.pfit === "fit" ? Math.min : Math.max;
  var k = f(b.w / nw, b.h / nh) * clamp(+b.pz || 1, 1, PZMAX), iw = nw * k, ih = nh * k;
  var px = b.px == null ? 50 : clamp(+b.px, 0, 100), py = b.py == null ? 50 : clamp(+b.py, 0, 100);
  return {x:b.x + (b.w - iw) * px / 100, y:b.y + (b.h - ih) * py / 100, w:iw, h:ih};
}
function resetCrop(b){ delete b.pfit; delete b.pz; delete b.px; delete b.py; }
DL.photoBox = function(id){ var b = ST.doc.blocks.filter(function(o){ return o.id === id; })[0], im = b && imgFor(b.src); return im ? photoBox(b, im) : null; };
function gridLines(doc){
  var ig = iconGrid(doc);
  if (ig){ var us = [], k; for (k = 0; k <= ig.n; k++) us.push(r1(k * ig.u)); return {xs:us, ys:us.slice(), cw:ig.u, rh:ig.u, m:ig.pad * ig.u, gu:0, cols:ig.n - 2 * ig.pad, rows:ig.n - 2 * ig.pad, icon:ig}; }
  var g = doc.grid || {}, W = doc.w, H = doc.h, m = g.margin || 0, gu = g.gutter || 0, cols = Math.max(1, g.cols || 1), rows = Math.max(1, g.rows || 1);
  /* a spread: the grid (Columns = columns on each page) is set on each page, mirrored, with its own margins at the fold */
  var pages = (FORMATS[doc.fmt] || {}).pages || 1, PW = W / pages;
  var cw = (PW - 2 * m - (cols - 1) * gu) / cols, rh = (H - 2 * m - (rows - 1) * gu) / rows, xs = [], ys = [], cx = [], i, pg;
  for (pg = 0; pg < pages; pg++) for (i = 0; i < cols; i++){ var c0 = pg * PW + m + i * (cw + gu); xs.push(c0); xs.push(c0 + cw); cx.push([c0, cw]); }
  for (i = 0; i < rows; i++){ ys.push(m + i * (rh + gu)); ys.push(m + i * (rh + gu) + rh); }
  return {xs:xs, ys:ys, cw:cw, rh:rh, m:m, gu:gu, cols:cols, rows:rows, colsX:cx, pages:pages, pw:PW};
}
var Layout = {id:"layout"};
Layout.init = function(){
  var p = this.poster ? (START && preset(START)) || preset("flyer-plain") : (START && preset(START));
  if (p) return {doc:p, from:START || (this.poster ? "flyer-plain" : "")};
  var pal = sharedPalette();
  return {doc:{fmt:"a5", w:420, h:595, bg:"#fbf7f0", grid:{cols:6, gutter:10, margin:28, rows:8, baseline:12}, blocks:[
    {id:"b1", kind:"image", x:28, y:28, w:364, h:250, src:"gen:sunrise:4", pal:pal, radius:0},
    {id:"b2", kind:"text", x:28, y:300, w:364, text:"Your headline here", font:"jost", weight:700, size:34, lh:1.1, color:"#1d1410", align:"left"},
    {id:"b3", kind:"text", x:28, y:350, w:239, text:"Drag the blocks around. They snap to the grid’s columns and rows. Tap a block to change its words, typeface, size and color.", font:"opensans", weight:400, size:12, lh:1.45, color:"#3a2a20", align:"left"}
  ]}, from:""};
};
/* view toggles (Grid, Snap, Bleed and trim, Safe area…): the free studios remember them; a task starts with the defaults
   (Grid, Snap and Device frame on, the rest off) and keeps its own while it stays open, so an overlay never carries over
   from one lesson's task to the next */
var VIEWDEF = {grid:true, snap:true, frame:true};
function viewStore(){ var L = lst(); if (!TASK) return L.view; if (!L.tview || L.tview.id !== TASK.id){ L.tview = {id:TASK.id}; ICA.save(true); } return L.tview; }
Layout.mount = function(root){
  var self = this, V = viewStore(); self.root = root; self.sel = null; self.disp = {};
  self.view = {grid:V.grid !== false, base:!!V.base, thirds:!!V.thirds, print:!!V.print, safe:!!V.safe, squint:false, frame:V.frame !== false, snap:V.snap !== false};
  var gallery = this.poster ? '<section class="dl-panel dl-presets"><div class="dl-ph"><h2>Start from</h2><span class="small muted">Replaces the page (Undo brings it back)</span></div><div class="dl-pres" id="l-pres">' + (window.DLAB_PRESETS || []).map(function(p){ return '<button type="button" class="dl-pre" data-preset="' + p.id + '"><canvas width="160" height="160" data-prev="' + p.id + '" aria-hidden="true"></canvas><span class="tx"><b>' + esc(p.name) + '</b><span class="small">' + esc(p.blurb) + '</span></span></button>'; }).join("") + '</div></section>' : '';
  root.innerHTML = gallery + '<div class="dl-lay">' +
    '<div class="dl-stagecol">' +
      '<div class="dl-viewbar" role="group" aria-label="View">' +
        [["grid", "Grid"], ["snap", "Snap"], ["base", "Baseline"], ["thirds", "Thirds"], ["print", "Bleed and trim"], ["safe", "Safe area"], ["frame", "Device frame"], ["squint", "Squint test"]].map(function(v){ return '<button type="button" class="dl-vb dl-onoff" data-view="' + v[0] + '" aria-pressed="false"><span class="dl-vbk" aria-hidden="true"></span><span><span class="dl-vbn">' + v[1] + '</span><span class="dl-vbs" aria-hidden="true">: off</span></span></button>'; }).join("") +
      '</div>' +
      '<div class="dl-mat" id="l-mat"><div class="dl-frame" id="l-frame"><div class="dl-browserbar" aria-hidden="true"><i></i><i></i><i></i><span></span></div><div class="dl-page" id="l-page"><canvas id="l-cv" role="img" aria-label="Your design"></canvas><canvas id="l-ov" aria-hidden="true"></canvas><div class="dl-kb" id="l-kb" role="group" aria-label="Blocks on the page"></div><span class="sr-only" id="l-kbhelp">Arrow keys move it; hold Shift for bigger steps. The [ and ] keys turn it. Enter opens its settings. Delete removes it. Escape lets go of it.</span><div class="dl-selbox" id="l-sel" hidden><span class="dl-hdl r" data-h="r" aria-hidden="true"></span><span class="dl-hdl b" data-h="b" aria-hidden="true"></span><span class="dl-hdl br" data-h="br" aria-hidden="true"></span><span class="dl-rotstem" aria-hidden="true"></span><span class="dl-hdl rot" data-h="rot" aria-hidden="true" title="Drag to rotate"></span></div></div></div></div>' +
      '<div class="dl-zoom" role="group" aria-label="Zoom"><span class="small">Zoom</span><button type="button" class="btn small" data-zoom="out" aria-label="Zoom out">−</button><output id="l-zo" aria-live="polite">100%</output><button type="button" class="btn small" data-zoom="in" aria-label="Zoom in">+</button><button type="button" class="btn small" data-zoom="fit">Fit</button></div>' +
      '<p class="dl-olap" id="l-olap" role="status" hidden></p>' +
      '<p class="small muted dl-hint" id="l-hint"></p>' +
      '<div class="dl-add" role="group" aria-label="Add to the page"><button class="btn small" data-add="head">＋ Heading</button><button class="btn small" data-add="text">＋ Text</button><button class="btn small" data-add="image">＋ Image</button><button class="btn small" data-add="shape">＋ Shape</button><button class="btn small" data-add="icon">＋ Symbol</button><label class="btn small dl-file">📷 Your photo<input type="file" id="l-file" accept="image/*"></label></div>' +
    '</div>' +
    '<div class="dl-insp" id="l-insp"></div>' +
  '</div>' +
  '<div class="dl-peek dl-cpeek" id="l-peek" aria-hidden="true" hidden><span class="dl-peekl">Your photo in its frame</span><canvas id="l-peekc"></canvas></div>';
  qa("[data-view]", root).forEach(function(b){ b.onclick = function(){ var k = b.getAttribute("data-view"); self.view[k] = !self.view[k]; var L = viewStore(); if (k !== "squint") L[k] = self.view[k]; ICA.save(true); self.viewUI(); self.draw(); }; });
  qa("[data-add]", root).forEach(function(b){ b.onclick = function(){ self.add(b.getAttribute("data-add")); }; });
  $("l-file").onchange = function(){ var f = this.files && this.files[0]; if (f) self.addPhoto(f); this.value = ""; };
  if (this.poster) $("l-pres").addEventListener("click", function(e){ var b = e.target.closest("[data-preset]"); if (!b) return; var d = preset(b.getAttribute("data-preset")); if (!d) return; ST.doc = d; ST.from = b.getAttribute("data-preset"); self.sel = null; self.set(ST); commit(); toast("Started from: " + b.querySelector("b").textContent + ". Undo goes back."); });
  this.zoom = 1;
  qa("[data-zoom]", root).forEach(function(b){ b.onclick = function(){ var k = b.getAttribute("data-zoom"), Z = ZOOMS, z = self.zoom, i;
    if (k === "fit") z = 1; else if (k === "in"){ for (i = 0; i < Z.length && Z[i] <= z + 0.001; i++); z = Z[Math.min(i, Z.length - 1)]; } else { for (i = Z.length - 1; i >= 0 && Z[i] >= z - 0.001; i--); z = Z[Math.max(i, 0)]; }
    self.setZoom(z); }; });
  this.bindStage(); this.bindZoom();
  var kb = $("l-kb");
  kb.addEventListener("focusin", function(e){ var k = e.target.closest("[data-kb]"); if (!k || !ST) return; var id = k.getAttribute("data-kb"); if (self.sel !== id){ self.sel = id; self.selUI(); self.inspector(); self.blocksUI(); } });
  kb.addEventListener("click", function(e){ var k = e.target.closest("[data-kb]"); if (k) self.openSettings(k.getAttribute("data-kb")); });
  this.ro = function(){ clearTimeout(self.rt); self.rt = setTimeout(function(){ self.fit(); self.draw(); }, 80); }; window.addEventListener("resize", this.ro);
  this.kd = function(e){ self.key(e); }; document.addEventListener("keydown", this.kd);
  /* on a phone the Crop settings sit far below the page: a copy of the selected photo and what is around it stays at the top while they are on screen */
  this.sc = function(){ if (self.pr) return; self.pr = requestAnimationFrame(function(){ self.pr = null; self.peekUI(); }); }; window.addEventListener("scroll", this.sc, {passive:true});
  this.fontsLoaded = function(){ clearTimeout(self.ft); self.ft = setTimeout(function(){ self.draw(); self.presetThumbs(); }, 40); };
};
var ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2];
/* zoom: 100% = the whole page fits the screen; 50% to 200%. Buttons, Ctrl + mouse wheel (or a trackpad pinch), and a two-finger pinch on touch screens */
Layout.setZoom = function(z){
  this.zoom = Math.round(clamp(z, 0.5, 2) * 100) / 100;
  var o = $("l-zo"); if (o) o.textContent = Math.round(this.zoom * 100) + "%";
  qa("[data-zoom]", this.root).forEach(function(b){ var k = b.getAttribute("data-zoom"); b.disabled = false; if (k === "in") b.disabled = this.zoom >= 2; if (k === "out") b.disabled = this.zoom <= 0.5; }, this);
  this.fit(); this.draw();
};
Layout.bindZoom = function(){
  var self = this, mat = $("l-mat"), pinch = null, raf = null, want = 1;
  function dist(t){ var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY; return Math.sqrt(dx * dx + dy * dy) || 1; }
  function later(z){ want = z; if (raf) return; raf = requestAnimationFrame(function(){ raf = null; self.setZoom(want); }); }
  mat.addEventListener("touchstart", function(e){ if (e.touches.length === 2){ e.preventDefault(); if (self.cancelDrag) self.cancelDrag(); pinch = {d0:dist(e.touches), z0:self.zoom}; } }, {passive:false});
  mat.addEventListener("touchmove", function(e){ if (pinch && e.touches.length === 2){ e.preventDefault(); later(pinch.z0 * dist(e.touches) / pinch.d0); } }, {passive:false});
  mat.addEventListener("touchend", function(e){ if (pinch && e.touches.length < 2) pinch = null; });
  mat.addEventListener("wheel", function(e){ if (!e.ctrlKey) return; e.preventDefault(); later(self.zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1)); }, {passive:false});
};
Layout.destroy = function(){ window.removeEventListener("resize", this.ro); document.removeEventListener("keydown", this.kd); window.removeEventListener("scroll", this.sc); };
/* the crop peek (phones and narrow windows, like the Type Studio's preview copy): shown when a photo's Crop settings are on screen
   and the photo itself is mostly out of sight. It draws the photo's frame and a little around it, with the frame outlined. */
Layout.peekUI = function(redraw){
  var pk = $("l-peek"), cr = $("l-crop"), pg = $("l-page"); if (!pk || !ST || CUR !== this) return;
  var b = this.sel && this.find(this.sel), show = false;
  if (b && cr && pg && b.kind === "image" && window.innerWidth < 980){
    var tb = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0, a = pg.getBoundingClientRect(), c = cr.getBoundingClientRect(), bb = bbox(b), sc = this.scale;
    var top = a.top + bb.y * sc, bot = top + bb.h * sc, vis = Math.max(0, Math.min(bot, window.innerHeight) - Math.max(top, tb)) / Math.max(1, bot - top);
    show = vis < 0.5 && c.top < window.innerHeight - 60 && c.bottom > tb + 120;
    pk.style.top = tb + "px";
  }
  var was = !pk.hidden; if (pk.hidden === show) pk.hidden = !show;
  if (show && (redraw || !was)) this.peekDraw(b);
};
Layout.peekDraw = function(b){
  var cv = $("l-peekc"), self = this; if (!cv) return;
  var d = ST.doc, bb = bbox(b), pad = Math.max(bb.w, bb.h) * 0.12, rx = Math.max(0, bb.x - pad), ry = Math.max(0, bb.y - pad), rw = Math.min(d.w, bb.x + bb.w + pad) - rx, rh = Math.min(d.h, bb.y + bb.h + pad) - ry;
  var W = Math.max(120, window.innerWidth - 32), H = Math.max(90, Math.min(window.innerHeight * 0.3, 260)), k = Math.min(W / rw, H / rh), dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(rw * k * dpr); cv.height = Math.round(rh * k * dpr); cv.style.width = Math.round(rw * k) + "px"; cv.style.height = Math.round(rh * k) + "px";
  var x = cv.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.translate(-rx * k * dpr, -ry * k * dpr);
  drawDoc(x, d, k * dpr, {redraw:function(){ self.peekUI(true); }});
  x.save(); x.scale(k * dpr, k * dpr); var rot = rotOf(b); if (rot){ x.translate(b.x + b.w / 2, b.y + b.h / 2); x.rotate(rot * Math.PI / 180); x.translate(-b.x - b.w / 2, -b.y - b.h / 2); }
  x.strokeStyle = "#2f7de1"; x.lineWidth = 2 / k; x.setLineDash([6 / k, 4 / k]); x.strokeRect(b.x, b.y, b.w, b.h); x.restore();
};
Layout.set = function(){ var self = this; if (this.sel && !this.find(this.sel)) this.sel = null; this.viewUI(); this.fit(); this.draw(); this.inspector(); this.presetThumbs(); needFonts(this.fontList()).then(function(){ self.draw(); self.inspector(true); }); };
Layout.fontList = function(){ var out = []; (ST.doc.blocks || []).forEach(function(b){ if (b.kind !== "text") return; out.push([b.font, b.weight, !!b.italic]); if (b.bold1 && boldW(b.font, b.weight)) out.push([b.font, boldW(b.font, b.weight), !!b.italic]); }); return out; };
Layout.beforeExport = function(){ return needFonts(this.fontList()); };
Layout.find = function(id){ return (ST.doc.blocks || []).filter(function(b){ return b.id === id; })[0] || null; };
Layout.presetThumbs = function(){
  if (!this.poster) return;
  qa("[data-prev]", this.root).forEach(function(c){ var d = preset(c.getAttribute("data-prev")); if (!d) return; var N = 160, m = 10, s = Math.min((N - 2 * m) / d.w, (N - 2 * m) / d.h), x = c.getContext("2d"); x.clearRect(0, 0, N, N); x.save(); x.translate((N - d.w * s) / 2, (N - d.h * s) / 2); x.shadowColor = "rgba(0,0,0,.35)"; x.shadowBlur = 6; x.fillStyle = d.bg; x.fillRect(0, 0, d.w * s, d.h * s); x.shadowBlur = 0; drawDoc(x, d, s); x.restore(); });
};
Layout.viewUI = function(){
  var f = FORMATS[ST.doc.fmt] || {}, v = this.view;
  qa("[data-view]", this.root).forEach(function(b){ var k = b.getAttribute("data-view"), show = k === "print" ? !!f.print : k === "safe" ? !!(f.social || f.print) : k === "frame" ? !!f.screen : true; b.hidden = !show; b.setAttribute("aria-pressed", String(!!v[k])); if (k === "safe") b.querySelector(".dl-vbn").textContent = f.print ? "Safe area" : "Safe zones"; var on = b.querySelector(".dl-vbs"); if (on) on.textContent = v[k] ? ": on" : ": off"; });
  var fr = $("l-frame"); fr.className = "dl-frame" + (f.screen && v.frame ? " " + f.screen : "");
  $("l-page").classList.toggle("bleed", !!(f.print && v.print));
  $("l-cv").style.filter = v.squint ? "blur(" + Math.max(3, Math.round(this.scale * Math.min(ST.doc.w, ST.doc.h) / 70)) + "px)" : "";
  $("l-hint").textContent = v.squint ? "Squint test: the page is blurred so you see shapes and contrast, not words. What stands out first? Is that what should?" : f.print && (v.print || v.safe) ? (v.print ? "Red band: bleed, printed past the edge and cut off. Red dashed line: the trim (the cut). " : "") + (v.safe ? "Green dashed line: the safe area. Keep words and key pictures inside it; the shaded edge may be trimmed off." : "Turn on Safe area for the green safe line.") : f.social && v.safe ? "Shaded: a rule-of-thumb area where apps often place buttons, names and captions. Keep key words out of it." : f.pages > 1 ? "Two A4 pages side by side. The dashed line in the middle is the fold: keep words and faces away from it, because the binding swallows them. Pictures may cross it. Columns are set on each page." : iconGrid(ST.doc) && v.grid ? "Icon grid: 24 × 24 units. Build one icon from shapes and symbols inside the pink safe area; size it to the blue keylines. Blocks snap to whole units. Turn Grid off to see the icon plain." : "Drag blocks to move them. Drag a blue square handle to resize, or the round handle above a block to rotate it. With a keyboard: press Tab until a block on the page has an outline, then use the arrow keys to move it (Shift for bigger steps) and [ or ] to turn it by 15°.";
};
Layout.fit = function(){
  var mat = $("l-mat"), page = $("l-page"), d = ST.doc; if (!mat) return;
  var f = FORMATS[d.fmt] || {}, framed = f.screen && this.view.frame, pad = framed ? (f.screen === "phone" ? 34 : 26) : (parseFloat(getComputedStyle(mat).paddingLeft) || 28);
  var availW = Math.max(160, mat.clientWidth - pad * 2), availH = Math.max(260, Math.min(window.innerHeight * (window.innerWidth < 700 ? 0.62 : 0.74), 900) - (framed && f.screen === "desktop" ? 28 : 0));
  var z = this.zoom || 1, s = Math.min(availW / d.w, availH / d.h) * z; this.scale = s;
  mat.classList.toggle("zoomed", z > 1); mat.style.maxHeight = z > 1 ? Math.round(availH + pad * 2 + (framed ? 60 : 0)) + "px" : "";
  var cw = Math.round(d.w * s), ch = Math.round(d.h * s), dpr = Math.min(2.5, window.devicePixelRatio || 1);
  page.style.width = cw + "px"; page.style.height = ch + "px";
  var b = f.print ? 9 * s : 0; page.style.setProperty("--bleed", b + "px"); page.style.setProperty("--pbg", d.bg || "#fff");
  ["l-cv", "l-ov"].forEach(function(id){ var c = $(id); c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr); c.style.width = cw + "px"; c.style.height = ch + "px"; });
  this.dpr = dpr;
};
/* guides: the pink snap lines while a block is dragged */
Layout.draw = function(guides){
  if (!ST || CUR !== this || !$("l-cv") || !ST.doc) return; var self = this;
  if (Math.round(ST.doc.w * this.scale) !== $("l-page").clientWidth) this.fit();
  var cv = $("l-cv"), x = cv.getContext("2d"), s = this.scale * this.dpr;
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height);
  var doc = ST.doc, disp = this.disp;
  /* while a block eases toward its snapped place, it is drawn from a copy at its eased position (only the moving blocks are copied) */
  if (Object.keys(disp).length){ doc = shallow(ST.doc); doc.blocks = ST.doc.blocks.map(function(b){ var q = disp[b.id]; if (!q) return b; var c = shallow(b); c.x = q.x; c.y = q.y; return c; }); }
  drawDoc(x, doc, s, {redraw:function(){ self.draw(); }, over:this.over || (this.over = {})});
  if (doc !== ST.doc) ST.doc.blocks.forEach(function(b, i){ if (b.kind === "text" && doc.blocks[i] !== b) b.h = doc.blocks[i].h; });
  this.overlay(guides); this.selUI(); this.peekUI(true); this.blocksUI();
};
function shallow(o){ var c = {}; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) c[k] = o[k]; return c; }
/* the keyboard's way onto the page: one invisible button over each block, in reading order (top to bottom, then left to right).
   Tab reaches them; the focused one is outlined and selected, so arrow keys, [ ] and Delete act on it (Layout.key), and Enter
   opens its settings. Screen readers hear each block's kind and name. Pointer events pass through them to the canvas. */
Layout.blocksUI = function(){
  var kb = $("l-kb"); if (!kb || !ST || !ST.doc) return; var self = this, s = this.scale || 1, bl = ST.doc.blocks || [];
  var list = bl.map(function(b, i){ return {b:b, i:i, r:bbox(b)}; }).sort(function(p, q){ return (Math.round(p.r.y) - Math.round(q.r.y)) || (p.r.x - q.r.x) || (p.i - q.i); });
  var names = list.map(function(p, n){ var b = p.b; return KINDNAME[b.kind] + " " + (n + 1) + " of " + list.length + ": " + layerName(b) + (gone(b) ? " (hidden)" : ""); });
  var skey = list.map(function(p, n){ return p.b.id + "\u0001" + names[n]; }).join("\u0002");
  if (skey !== this._kbs || kb.children.length !== list.length){
    var had = document.activeElement && kb.contains(document.activeElement) ? document.activeElement.getAttribute("data-kb") : null;
    this._kbs = skey;
    kb.innerHTML = list.map(function(p, n){ return '<button type="button" class="dl-kbb" data-kb="' + p.b.id + '" aria-describedby="l-kbhelp" aria-label="' + esc(names[n]) + '"></button>'; }).join("");
    if (had){ var f = kb.querySelector('[data-kb="' + had + '"]'); if (f) try { f.focus({preventScroll:true}); } catch(e){} }
  }
  qa(".dl-kbb", kb).forEach(function(el, n){ var b = list[n].b, h = bh(b), st = el.style, a = rotOf(b);
    st.left = b.x * s + "px"; st.top = b.y * s + "px"; st.width = Math.max(6, b.w * s) + "px"; st.height = Math.max(6, h * s) + "px"; st.transform = a ? "rotate(" + a + "deg)" : "";
    el.setAttribute("aria-pressed", String(b.id === self.sel)); });
};
Layout.overlay = function(guides){
  var ov = $("l-ov"), x = ov.getContext("2d"), s = this.scale * this.dpr, d = ST.doc, v = this.view, f = FORMATS[d.fmt] || {};
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, ov.width, ov.height); x.setTransform(s, 0, 0, s, 0, 0);
  var lw = 1 / s, G = gridLines(d);
  if (v.grid && G.icon) drawKeylines(x, d, G.icon, lw);
  else if (v.grid){
    x.fillStyle = "rgba(224,80,110,.09)"; G.colsX.forEach(function(c){ x.fillRect(c[0], G.m, c[1], d.h - 2 * G.m); });
    for (var pg = 0; pg < G.pages; pg++){ var px0 = pg * G.pw;
      x.strokeStyle = "rgba(224,80,110,.55)"; x.lineWidth = lw; x.setLineDash([]); x.strokeRect(px0 + G.m, G.m, G.pw - 2 * G.m, d.h - 2 * G.m);
      x.strokeStyle = "rgba(224,80,110,.35)"; G.ys.forEach(function(y){ x.beginPath(); x.moveTo(px0 + G.m, y); x.lineTo(px0 + G.pw - G.m, y); x.stroke(); }); }
  }
  /* a spread's center fold: always shown (a guide, not printed in the PNG); a soft shadow and a dashed line */
  if (G.pages > 1){ for (var fp = 1; fp < G.pages; fp++){ var fx = fp * G.pw, fw = Math.min(24, G.pw * 0.04), gr = x.createLinearGradient(fx - fw, 0, fx + fw, 0);
    gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.5, "rgba(0,0,0,.14)"); gr.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = gr; x.fillRect(fx - fw, 0, 2 * fw, d.h);
    x.setLineDash([6 * lw * (this.dpr || 1), 4 * lw * (this.dpr || 1)]); x.lineWidth = 1.5 * lw; x.strokeStyle = "rgba(60,60,90,.8)"; x.beginPath(); x.moveTo(fx, 0); x.lineTo(fx, d.h); x.stroke(); x.setLineDash([]); } }
  if (v.base && d.grid.baseline > 2){ x.strokeStyle = "rgba(40,140,200,.35)"; x.lineWidth = lw; for (var y = G.m + d.grid.baseline; y < d.h - G.m; y += d.grid.baseline){ for (var bp = 0; bp < (G.pages || 1); bp++){ x.beginPath(); x.moveTo(bp * G.pw + G.m, y); x.lineTo((bp + 1) * G.pw - G.m, y); x.stroke(); } } }
  if (v.thirds){ x.strokeStyle = "rgba(255,255,255,.9)"; x.lineWidth = 3 * lw; x.setLineDash([]); [1, 2].forEach(function(k){ x.beginPath(); x.moveTo(d.w * k / 3, 0); x.lineTo(d.w * k / 3, d.h); x.moveTo(0, d.h * k / 3); x.lineTo(d.w, d.h * k / 3); x.stroke(); }); x.strokeStyle = "rgba(20,20,20,.7)"; x.lineWidth = lw; [1, 2].forEach(function(k){ x.beginPath(); x.moveTo(d.w * k / 3, 0); x.lineTo(d.w * k / 3, d.h); x.moveTo(0, d.h * k / 3); x.lineTo(d.w, d.h * k / 3); x.stroke(); }); x.fillStyle = "rgba(20,20,20,.75)"; var dotR = 4 / this.scale; [1, 2].forEach(function(a){ [1, 2].forEach(function(b){ x.beginPath(); x.arc(d.w * a / 3, d.h * b / 3, dotR, 0, 7); x.fill(); }); }); }
  if (f.print && v.print){ x.setLineDash([6 * lw * (this.dpr || 1), 4 * lw * (this.dpr || 1)]); x.lineWidth = 1.5 * lw; x.strokeStyle = "rgba(200,30,30,.9)"; x.strokeRect(0, 0, d.w, d.h); x.setLineDash([]); }
  if ((f.social || f.print) && v.safe){
    x.fillStyle = f.print ? "rgba(30,30,60,.14)" : "rgba(30,30,60,.28)";
    if (d.fmt === "story"){ x.fillRect(0, 0, d.w, d.h * 0.13); x.fillRect(0, d.h * 0.8, d.w, d.h * 0.2); }
    else if (f.social){ var m = d.w * 0.06; x.fillRect(0, 0, d.w, m); x.fillRect(0, d.h - m, d.w, m); x.fillRect(0, m, m, d.h - 2 * m); x.fillRect(d.w - m, m, m, d.h - 2 * m); }
    else { x.fillRect(0, 0, d.w, 14); x.fillRect(0, d.h - 14, d.w, 14); x.fillRect(0, 14, 14, d.h - 28); x.fillRect(d.w - 14, 14, 14, d.h - 28); }
  }
  /* print: Safe area is the green dashed line 14 pt inside the trim (on a white line, so it shows on dark pages too) */
  if (f.print && v.safe){ var sd = 6 * lw * (this.dpr || 1); x.setLineDash([]); x.lineWidth = 3 * lw; x.strokeStyle = "rgba(255,255,255,.85)"; x.strokeRect(14, 14, d.w - 28, d.h - 28);
    x.setLineDash([sd, sd * 2 / 3]); x.lineWidth = 1.5 * lw; x.strokeStyle = "rgba(20,150,70,1)"; x.strokeRect(14, 14, d.w - 28, d.h - 28); x.setLineDash([]); }
  /* overlap warning: a white line under a red dashed one, so it shows on light and dark pages */
  var olw = lw * (this.dpr || 1), seen = {}; overlaps(d).forEach(function(pr){ pr.forEach(function(o){ if (seen[o.id]) return; seen[o.id] = 1; var p = 3 * olw, q = bbox(o);
    x.setLineDash([]); x.lineWidth = 4 * olw; x.strokeStyle = "rgba(255,255,255,.9)"; x.strokeRect(q.x - p, q.y - p, q.w + 2 * p, q.h + 2 * p);
    x.setLineDash([7 * olw, 4 * olw]); x.lineWidth = 2.5 * olw; x.strokeStyle = "#d42a1e"; x.strokeRect(q.x - p, q.y - p, q.w + 2 * p, q.h + 2 * p); }); });
  x.setLineDash([]);
  spills(d).forEach(function(p){ var b = p[0]; x.save(); if (rotOf(b)){ x.translate(b.x + b.w / 2, b.y + b.fh / 2); x.rotate(rotOf(b) * Math.PI / 180); x.translate(-b.x - b.w / 2, -b.y - b.fh / 2); }
    x.fillStyle = "rgba(212,42,30,.22)"; x.fillRect(b.x, b.y + b.fh, b.w, p[1] - b.fh); x.lineWidth = 2.5 * olw; x.strokeStyle = "rgba(255,255,255,.9)"; x.beginPath(); x.moveTo(b.x, b.y + b.fh); x.lineTo(b.x + b.w, b.y + b.fh); x.stroke(); x.lineWidth = 1.5 * olw; x.strokeStyle = "#d42a1e"; x.stroke(); x.restore(); });
  if (guides && guides.length){ x.strokeStyle = "#e2338a"; x.lineWidth = 1.5 * lw; guides.forEach(function(g){ x.beginPath(); if (g[0] === "x"){ x.moveTo(g[1], 0); x.lineTo(g[1], d.h); } else { x.moveTo(0, g[1]); x.lineTo(d.w, g[1]); } x.stroke(); }); }
};
/* the icon grid overlay: shaded padding, every unit, the center lines and diagonals, and the four keyline shapes */
function drawKeylines(x, d, ig, lw){
  var u = ig.u, W = d.w, p = ig.pad * u, i, c = W / 2;
  x.fillStyle = "rgba(224,80,110,.10)"; x.fillRect(0, 0, W, p); x.fillRect(0, W - p, W, p); x.fillRect(0, p, p, W - 2 * p); x.fillRect(W - p, p, p, W - 2 * p);
  x.setLineDash([]); x.lineWidth = lw; x.strokeStyle = "rgba(90,110,140,.28)";
  for (i = 1; i < ig.n; i++){ x.beginPath(); x.moveTo(i * u, 0); x.lineTo(i * u, W); x.moveTo(0, i * u); x.lineTo(W, i * u); x.stroke(); }
  x.strokeStyle = "rgba(90,110,140,.5)"; x.beginPath(); x.moveTo(c, 0); x.lineTo(c, W); x.moveTo(0, c); x.lineTo(W, c); x.moveTo(p, p); x.lineTo(W - p, W - p); x.moveTo(W - p, p); x.lineTo(p, W - p); x.stroke();
  x.strokeStyle = "rgba(224,80,110,.75)"; x.lineWidth = 1.5 * lw; x.strokeRect(p, p, W - 2 * p, W - 2 * p);
  x.strokeStyle = "rgba(30,130,200,.8)"; x.lineWidth = 1.5 * lw;
  x.beginPath(); x.arc(c, c, 10 * u, 0, 2 * Math.PI); x.stroke();
  x.beginPath(); x.arc(c, c, 4 * u, 0, 2 * Math.PI); x.stroke();
  x.strokeRect(3 * u, 3 * u, 18 * u, 18 * u); x.strokeRect(4 * u, 2 * u, 16 * u, 20 * u); x.strokeRect(2 * u, 4 * u, 20 * u, 16 * u);
}
DL.gridLines = function(){ return gridLines(ST.doc); };
Layout.selUI = function(){
  var b = this.sel && this.find(this.sel), box = $("l-sel"); if (!box) return;
  if (!b){ box.hidden = true; return; }
  var s = this.scale, q = this.disp[b.id] || b; box.hidden = false;
  var W = b.w * s, H = (b.h || 10) * s, pw = Math.max(4, W), ph = Math.max(4, H);
  box.style.left = (q.x * s + (W - pw) / 2) + "px"; box.style.top = (q.y * s + (H - ph) / 2) + "px"; box.style.width = pw + "px"; box.style.height = ph + "px";
  box.style.transform = rotOf(b) ? "rotate(" + rotOf(b) + "deg)" : "";
  box.classList.toggle("txt", b.kind === "text"); box.classList.toggle("icon", b.kind === "icon");
  box.classList.toggle("thin", b.kind === "shape" && b.shape === "line"); box.classList.toggle("gone", gone(b));
};
/* pointer: tap selects, drag moves (snapping to the grid), handles resize */
Layout.bindStage = function(){
  var self = this, page = $("l-page"), drag = null;
  function pt(e){ var r = page.getBoundingClientRect(); return {x:(e.clientX - r.left) / self.scale, y:(e.clientY - r.top) / self.scale}; }
  function on(b, p){ var pad = 6 / self.scale, h = b.h || 10, a = -rotOf(b) * Math.PI / 180, dx = p.x - (b.x + b.w / 2), dy = p.y - (b.y + h / 2), lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a); return Math.abs(lx) <= b.w / 2 + pad && Math.abs(ly) <= h / 2 + pad; }
  function hit(p){ var bl = ST.doc.blocks || []; for (var i = bl.length - 1; i >= 0; i--) if (!gone(bl[i]) && on(bl[i], p)) return bl[i]; return null; }
  /* what a tap picks: the block that is already selected, if the finger is on it (so it can be dragged); else a shape that
     holds the text under the finger (a button, a bar); else the top block */
  function pick(p){ var cur = self.sel && self.find(self.sel); if (cur && on(cur, p)) return cur; var t = hit(p); return (t && holderOf(t)) || t; }
  var lastTap = {t:0, x:0, y:0};
  /* on touch screens, stop the page scrolling only when the finger starts on a block or a handle */
  page.addEventListener("touchstart", function(e){ var t = e.touches[0]; if (!t) return; if (e.target.closest(".dl-hdl") || hit(pt(t))) e.preventDefault(); }, {passive:false});
  /* a pen (Surface, iPad) pans the page like a finger, and it sends no touchstart to stop that. A pen hovers before it
     touches, so while one is over the page it turns panning off (CSS .pen); fingers still scroll past empty parts of the page */
  function penNear(e){ if (e.pointerType === "pen") page.classList.add("pen"); }
  page.addEventListener("pointerover", penNear);
  page.addEventListener("pointerleave", function(e){ if (e.pointerType === "pen" && !drag) page.classList.remove("pen"); });
  page.addEventListener("pointerdown", function(e){
    penNear(e);
    if (!ST || e.button > 0) return;
    var p = pt(e), h = e.target.closest(".dl-hdl"), b = h ? self.find(self.sel) : pick(p);
    if (!b){ self.sel = null; self.selUI(); self.inspector(); return; }
    var wasSel = self.sel === b.id;
    if (!wasSel){ self.sel = b.id; self.inspector(); }
    /* a mouse or pen click puts keyboard focus on the block too, so arrow keys and Delete work on it next */
    if (e.pointerType !== "touch"){ self.blocksUI(); var kbb = $("l-kb") && $("l-kb").querySelector('[data-kb="' + b.id + '"]'); if (kbb && document.activeElement !== kbb) try { kbb.focus({preventScroll:true}); } catch(x){} }
    var pan = !h && wasSel && self.panPhoto && b.kind === "image" && /^photo:/.test(b.src || "") && imgFor(b.src);
    if (pan){ var pb = photoBox(b, pan); drag = {id:b.id, mode:"pan", p0:p, pb:pb, px0:b.px == null ? 50 : +b.px, py0:b.py == null ? 50 : +b.py, rot:rotOf(b), moved:false, pt:p, kids:[]}; try { page.setPointerCapture(e.pointerId); } catch(x){} e.preventDefault(); return; }
    var kids = !h ? movers(b).map(function(k){ return {id:k.id, x:k.x, y:k.y}; }) : [];
    drag = {id:b.id, mode:h ? h.getAttribute("data-h") : "move", p0:p, b0:{x:b.x, y:b.y, w:b.w, h:b.h || 10, rot:rotOf(b)}, moved:false, shift:e.shiftKey, wasSel:wasSel, kids:kids, pt:p};
    try { page.setPointerCapture(e.pointerId); } catch(x){} self.selUI(); e.preventDefault();
  });
  /* a pen or a fast mouse sends many moves per frame: only the newest one is worked out, once per frame */
  var mvE = null, mvF = 0;
  function flushMove(){ mvF = 0; var e = mvE; mvE = null; if (e && drag) move(e); }
  page.addEventListener("pointermove", function(e){ if (!drag) return; mvE = {clientX:e.clientX, clientY:e.clientY, shiftKey:e.shiftKey}; if (!mvF) mvF = requestAnimationFrame(flushMove); });
  function move(e){
    var b = self.find(drag.id); if (!b) return;
    var p = pt(e), dx = p.x - drag.p0.x, dy = p.y - drag.p0.y; if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 2 / self.scale) return; drag.moved = true;
    if (drag.mode === "pan"){
      var ra0 = drag.rot * Math.PI / 180, ldx0 = dx * Math.cos(ra0) + dy * Math.sin(ra0), ldy0 = -dx * Math.sin(ra0) + dy * Math.cos(ra0), ex0 = b.w - drag.pb.w, ey0 = b.h - drag.pb.h;
      if (Math.abs(ex0) > 0.5) b.px = Math.round(clamp(drag.px0 + ldx0 * 100 / ex0, 0, 100));
      if (Math.abs(ey0) > 0.5) b.py = Math.round(clamp(drag.py0 + ldy0 * 100 / ey0, 0, 100));
      self.draw(); ["px", "py"].forEach(function(k){ var el = $("l-" + k); if (el && b[k] != null){ el.value = b[k]; el.nextElementSibling.textContent = b[k]; } }); return;
    }
    var guides = [], thr = 9 / self.scale, G = gridLines(ST.doc), d = ST.doc, snapOn = self.view.snap;
    var XS = [0, d.w, d.w / 2].concat(G.xs), YS = [0, d.h, d.h / 2].concat(G.ys);
    if (self.view.base && d.grid.baseline > 2) for (var y = G.m; y < d.h - G.m; y += d.grid.baseline) YS.push(y);
    function sn(v, list){ var best = null; list.forEach(function(t){ if (Math.abs(t - v) <= thr && (best === null || Math.abs(t - v) < Math.abs(best - v))) best = t; }); return best; }
    if (drag.mode === "move"){
      var nx = drag.b0.x + dx, ny = drag.b0.y + dy, bw = b.w, bh = b.h || 10, bb = bbox(b), ex = bb.w / 2, ey = bb.h / 2;
      if (snapOn){
        var cands = [[nx + bw / 2 - ex, bw / 2 - ex], [nx + bw / 2, bw / 2], [nx + bw / 2 + ex, bw / 2 + ex]], bx = null;
        cands.forEach(function(c){ var t = sn(c[0], XS); if (t !== null && (bx === null || Math.abs(t - c[0]) < Math.abs(bx[0] - bx[2]))) bx = [t, c[1], c[0]]; });
        if (bx){ nx = bx[0] - bx[1]; guides.push(["x", bx[0]]); }
        var cy = [[ny + bh / 2 - ey, bh / 2 - ey], [ny + bh / 2, bh / 2], [ny + bh / 2 + ey, bh / 2 + ey]], by = null;
        cy.forEach(function(c){ var t = sn(c[0], YS); if (t !== null && (by === null || Math.abs(t - c[0]) < Math.abs(by[0] - by[2]))) by = [t, c[1], c[0]]; });
        if (by){ ny = by[0] - by[1]; guides.push(["y", by[0]]); }
      }
      var snapped = (b.x !== Math.round(nx * 10) / 10 || b.y !== Math.round(ny * 10) / 10) && guides.length;
      b.x = Math.round(nx * 10) / 10; b.y = Math.round(ny * 10) / 10;
      /* a button's or bar's words move with it */
      drag.kids.forEach(function(k){ var t = self.find(k.id); if (t){ t.x = r1(k.x + b.x - drag.b0.x); t.y = r1(k.y + b.y - drag.b0.y); } });
      if (snapped && !self.lastSnap) buzz(); self.lastSnap = guides.length > 0;
    } else if (drag.mode === "rot"){
      var c0x = drag.b0.x + drag.b0.w / 2, c0y = drag.b0.y + drag.b0.h / 2, ang = Math.atan2(p.y - c0y, p.x - c0x) * 180 / Math.PI + 90;
      ang = snapAngle(ang, snapOn && !e.shiftKey ? 15 : 1);
      if (ang !== rotOf(b)){ b.rot = ang; if (ang % 90 === 0 && !self.lastSnap) buzz(); }
      self.lastSnap = ang % 90 === 0; self.draw(); self.rotUI(); return;
    } else {
      var nw = drag.b0.w, nh = drag.b0.h, ra = drag.b0.rot * Math.PI / 180;
      if (ra){ var ldx = dx * Math.cos(ra) + dy * Math.sin(ra), ldy = -dx * Math.sin(ra) + dy * Math.cos(ra); dx = ldx; dy = ldy; snapOn = false; }
      if (/r/.test(drag.mode)){ nw = Math.max(b.kind === "shape" && b.shape === "line" ? 2 : 12, drag.b0.w + dx); if (snapOn){ var t = sn(b.x + nw, XS); if (t !== null){ nw = t - b.x; guides.push(["x", t]); } } }
      if (/b/.test(drag.mode) && b.kind !== "text" && b.kind !== "icon"){ nh = Math.max(b.kind === "shape" && b.shape === "line" ? 2 : 6, drag.b0.h + dy); if (snapOn){ var t2 = sn(b.y + nh, YS); if (t2 !== null){ nh = t2 - b.y; guides.push(["y", t2]); } } }
      if (/b/.test(drag.mode) && b.kind === "icon" && b.free){ nh = Math.max(6, drag.b0.h + dy); }
      if (b.kind === "icon" && !b.free){ nw = nh = Math.max(12, drag.mode === "r" ? nw : drag.mode === "b" ? nh : Math.max(drag.b0.w + dx, drag.b0.h + dy)); }
      b.w = Math.round(nw * 10) / 10; if (b.kind !== "text") b.h = Math.round(nh * 10) / 10;
      /* a rotated block keeps its top-left corner where it is on the page */
      if (ra){ var hh = b.kind === "text" ? drag.b0.h : b.h, c = Math.cos(ra), sn2 = Math.sin(ra), tlx = drag.b0.x + drag.b0.w / 2 + (-drag.b0.w / 2) * c - (-drag.b0.h / 2) * sn2, tly = drag.b0.y + drag.b0.h / 2 + (-drag.b0.w / 2) * sn2 + (-drag.b0.h / 2) * c;
        var ncx = tlx - ((-b.w / 2) * c - (-hh / 2) * sn2), ncy = tly - ((-b.w / 2) * sn2 + (-hh / 2) * c); b.x = r1(ncx - b.w / 2); b.y = r1(ncy - hh / 2); }
    }
    self.animTo(b, guides);
  }
  function end(){
    if (mvF){ cancelAnimationFrame(mvF); flushMove(); }
    if (!drag) return; var d0 = drag, moved = drag.moved; drag = null; self.lastSnap = false; self.disp = {}; self.draw(); self.overlay();
    if (moved){ commit(); self.inspector(true); lastTap.t = 0; return; }
    /* a tap without a drag: a second tap on a button or bar selects its words; a double-tap also opens the Words box */
    var now = Date.now(), dbl = now - lastTap.t < 400 && Math.abs(d0.pt.x - lastTap.x) + Math.abs(d0.pt.y - lastTap.y) < 14 / self.scale;
    lastTap = {t:dbl ? 0 : now, x:d0.pt.x, y:d0.pt.y};
    var b = self.find(d0.id), t = hit(d0.pt), word = t && t.kind === "text" ? t : null;
    if (word && b && b !== word && holderOf(word) === b && (d0.wasSel || dbl)){ if (dbl) self.editText(word.id); else { self.sel = word.id; self.selUI(); self.inspector(); self.tapHint(); } return; }
    if (dbl && b && b.kind === "text"){ self.editText(b.id); return; }
    self.tapHint();
  }
  /* the browser took the gesture over (it began to scroll or zoom): the block goes back where it was */
  page.addEventListener("pointerup", end); page.addEventListener("pointercancel", function(){ if (self.cancelDrag) self.cancelDrag(); });
  page.addEventListener("lostpointercapture", end);
  /* a second finger means a pinch: put the block back and stop the drag */
  self.cancelDrag = function(){ if (mvF){ cancelAnimationFrame(mvF); mvF = 0; mvE = null; } if (!drag) return; self.lastSnap = false; if (drag.mode === "pan"){ var pb0 = self.find(drag.id); if (pb0){ pb0.px = drag.px0; pb0.py = drag.py0; } drag = null; self.draw(); return; } drag.kids.forEach(function(k){ var t = self.find(k.id); if (t){ t.x = k.x; t.y = k.y; } }); var b = self.find(drag.id); if (b){ b.x = drag.b0.x; b.y = drag.b0.y; b.w = drag.b0.w; if (b.kind !== "text") b.h = drag.b0.h; if (drag.b0.rot) b.rot = drag.b0.rot; else delete b.rot; } drag = null; self.disp = {}; self.draw(); };
  page.addEventListener("dblclick", function(e){ var b = hit(pt(e)); if (b && b.kind === "text") self.editText(b.id); });
};
/* select a text block and put the cursor in its Words box */
Layout.editText = function(id){
  var b = this.find(id); if (!b || b.kind !== "text") return;
  this.sel = id; this.selUI(); this.inspector();
  var t = $("l-text"); if (t){ try { t.focus({preventScroll:true}); } catch(e){ t.focus(); } try { t.select(); } catch(e){} try { t.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"center"}); } catch(e){} }
};
/* smooth snapping: the drawn block eases toward its (snapped) position */
Layout.animTo = function(b, guides){
  var self = this;
  if (reduced()){ self.disp = {}; self.draw(guides); return; }
  var q = self.disp[b.id] || (self.disp[b.id] = {x:b.x, y:b.y});
  self.guides = guides;
  if (self.raf) return;
  (function step(){
    var bb = self.find(b.id), q2 = self.disp[b.id]; if (!bb || !q2){ self.raf = null; return; }
    q2.x += (bb.x - q2.x) * 0.5; q2.y += (bb.y - q2.y) * 0.5;
    if (Math.abs(bb.x - q2.x) < 0.3 && Math.abs(bb.y - q2.y) < 0.3){ q2.x = bb.x; q2.y = bb.y; }
    self.draw(self.guides);
    if (q2.x !== bb.x || q2.y !== bb.y) self.raf = requestAnimationFrame(step); else self.raf = null;
  })();
};
Layout.key = function(e){
  if (!ST || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return; var t = e.target, tag = t && t.tagName;
  /* the keyboard is on a block that Esc let go of: a key that acts on a block selects it again */
  var kb0 = t && t.closest && t.closest("[data-kb]");
  if (kb0 && this.sel !== kb0.getAttribute("data-kb") && /^(Arrow|Delete|Backspace|\[|\]|\{|\})/.test(e.key)){ this.sel = kb0.getAttribute("data-kb"); this.selUI(); this.inspector(); this.blocksUI(); }
  if (!this.sel) return;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
  /* Delete and Backspace remove a block only when the keyboard is on the page or in Layers, never from some other button */
  var onStage = !t || t === document.body || !!(t.closest && (t.closest("#l-page") || t.closest("[data-layer]")));
  if (!$("l-page") || !document.body.contains($("l-page"))) return;
  var b = this.find(this.sel); if (!b) return; var st = e.shiftKey ? 10 : 1;
  if (/^Arrow/.test(e.key) && movers(b).length){ var ddx = e.key === "ArrowLeft" ? -st : e.key === "ArrowRight" ? st : 0, ddy = e.key === "ArrowUp" ? -st : e.key === "ArrowDown" ? st : 0; movers(b).forEach(function(t){ t.x += ddx; t.y += ddy; }); }
  if (e.key === "ArrowLeft") b.x -= st; else if (e.key === "ArrowRight") b.x += st; else if (e.key === "ArrowUp") b.y -= st; else if (e.key === "ArrowDown") b.y += st;
  else if (e.key === "[" || e.key === "]" || e.key === "{" || e.key === "}"){ var stp = e.shiftKey ? 1 : 15, dir = e.key === "]" || e.key === "}" ? 1 : -1, cur = rotOf(b); b.rot = snapAngle(e.shiftKey ? cur + dir : (Math.round(cur / 15) * 15 === cur ? cur + dir * 15 : (dir > 0 ? Math.ceil(cur / 15) : Math.floor(cur / 15)) * 15), stp); if (!b.rot) delete b.rot; this.rotUI(); }
  else if (e.key === "Delete" || e.key === "Backspace"){ if (!onStage) return; e.preventDefault(); var kf = t && t.closest && t.closest("[data-kb]"); this.remove(); if (kf){ var nx = $("l-kb") && $("l-kb").querySelector(".dl-kbb"); if (nx) try { nx.focus({preventScroll:true}); } catch(x){} } return; }
  else if (e.key === "Escape"){ this.sel = null; this.selUI(); this.inspector(); this.blocksUI(); return; }
  else return;
  e.preventDefault(); this.draw(); var self = this; clearTimeout(this.kt); this.kt = setTimeout(function(){ commit(); self.inspector(true); }, 350);
};
/* on a narrow screen the block's settings sit below the page, out of sight: point to them */
Layout.tapHint = function(){
  var h = $("l-hint"), ins = $("l-insp"), b = this.sel && this.find(this.sel); if (!h || !ins) return;
  if (!b){ this.viewUI(); return; }
  var below = ins.getBoundingClientRect().top > window.innerHeight - 40;
  if (!below){ this.viewUI(); return; }
  h.innerHTML = 'Selected: ' + KINDNAME[b.kind].toLowerCase() + '. <button type="button" class="btn small" id="l-jump">Edit it ↓</button>';
  var self = this; $("l-jump").onclick = function(){ self.openSettings(b.id); };
};
/* Edit it ↓, or Enter on a block: scroll to its settings and put the keyboard on the first one (the Words box for text) */
Layout.openSettings = function(id){
  var b = this.find(id), ins = $("l-insp"); if (!b || !ins) return;
  if (b.kind === "text"){ this.editText(id); return; }
  if (this.sel !== id){ this.sel = id; this.selUI(); this.inspector(); }
  ins.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"});
  var f = ins.querySelector("button[data-pat], button[data-shape], button[data-icon]") || ins.querySelector("button"); if (f) setTimeout(function(){ try { f.focus({preventScroll:true}); } catch(e){} }, reduced() ? 0 : 400);
};
/* where a new block goes: the first free spot, scanning down the page from the top margin (left column first, then the
   other columns), where it overlaps nothing but page-sized backgrounds and keeps a gutter from its neighbors. If no spot is
   free, it goes where it covers least: shapes and pictures count a little (text over them reads as a background), words and
   symbols count fully, and the block added last counts most, so two new blocks never land on top of each other. */
function freeSpot(d, b, last){
  var G = gridLines(d), gap = Math.max(4, G.gu || 0), h = bh(b), W = d.w, H = d.h, m = G.m;
  var others = (d.blocks || []).filter(function(o){ return o !== b && !gone(o) && !((o.kind === "shape" || o.kind === "image") && o.w * bh(o) >= 0.5 * W * H); });
  var boxes = others.map(function(o){ var r = bbox(o); r.k = o === last ? 5000 : o.kind === "text" || o.kind === "icon" ? 1000 : 1; return r; });
  function cover(x, y, g){ var t = 0; boxes.forEach(function(o){ var ix = Math.min(x + b.w + g, o.x + o.w + g) - Math.max(x, o.x), iy = Math.min(y + h + g, o.y + o.h + g) - Math.max(y, o.y); if (ix > 0 && iy > 0) t += ix * iy * o.k; }); return t; }
  var step = Math.max(2, (d.grid && d.grid.baseline) || Math.round(Math.min(W, H) * 0.01)), xs = [m], ys = [], best = null;
  for (var c = 1; c < G.cols; c++){ var cx = Math.round(m + c * (G.cw + G.gu)); if (cx + b.w <= W - m + 0.5) xs.push(cx); }
  for (var y = m; y + h <= H - m + 0.5; y += step) ys.push(y);
  if (!ys.length) ys.push(Math.max(0, Math.min(m, H - h)));
  for (var i = 0; i < xs.length; i++) for (var j = 0; j < ys.length; j++) if (!cover(xs[i], ys[j], gap)) return [Math.round(xs[i]), Math.round(ys[j])];
  for (var i2 = 0; i2 < xs.length; i2++) for (var j2 = 0; j2 < ys.length; j2++){ var sc = cover(xs[i2], ys[j2], 0); if (!best || sc < best[2] - 1e-6) best = [xs[i2], ys[j2], sc]; }
  return [Math.round(best[0]), Math.round(best[1])];
}
DL.freeSpot = function(b){ return freeSpot(ST.doc, b); };
Layout.add = function(kind){
  var d = ST.doc, G = gridLines(d), s = Math.min(d.w, d.h), pal = sharedPalette(), pair = lst().pair || {}, b = {id:uid()};
  var x0 = G.m, w0 = Math.min(d.w - 2 * G.m, (G.cw + G.gu) * Math.max(1, Math.ceil(G.cols * 0.66)) - G.gu);
  if (kind === "head"){ b.kind = "text"; b.text = "A clear headline"; b.font = pair.head || "jost"; b.weight = 700; b.size = Math.round(s * 0.075); b.lh = 1.1; b.color = "#1d1410"; b.align = "left"; }
  else if (kind === "text"){ b.kind = "text"; b.text = "Body text. Tap this block, then write your own words in the box beside the page."; b.font = pair.body || "opensans"; b.weight = 400; b.size = Math.max(8, Math.round(s * 0.03)); b.lh = 1.45; b.color = "#2e2420"; b.align = "left"; }
  else if (kind === "image"){ b.kind = "image"; b.src = "gen:" + PATTERNS[Math.floor(Math.random() * PATTERNS.length)][0] + ":" + Math.floor(Math.random() * 999); b.pal = pal.slice(); b.pcol = "mine"; b.radius = 0; b.h = Math.round(w0 * 0.62); }
  else if (kind === "icon"){ b.kind = "icon"; b.icon = "star"; b.fill = newFill(); b.h = Math.round(s * 0.16); }
  else { b.kind = "shape"; b.shape = "rect"; b.fill = newFill(); b.radius = 0; b.h = Math.round(s * 0.12); }
  b.x = Math.round(x0); b.w = kind === "icon" ? b.h : Math.round(kind === "shape" ? w0 / 2 : w0);
  /* on the icon grid, new shapes, pictures and symbols are whole units in size */
  if (G.icon && b.kind !== "text"){ var U = G.icon.u; b.w = Math.max(U, Math.round(b.w / U) * U); b.h = b.kind === "icon" ? b.w : Math.max(U, Math.round(b.h / U) * U); }
  if (b.kind === "text") b.h = Math.max(4, setText(mkCanvas(10, 10).getContext("2d"), b.text, 0, 0, Math.max(8, b.w), b, true));
  var spot = freeSpot(d, b, (this.lastAdd && this.find(this.lastAdd)) || d.blocks[d.blocks.length - 1]); b.x = spot[0]; b.y = spot[1];
  this.lastAdd = b.id;
  /* a new shape goes behind every text block and symbol, so it never hides words; Bring forward puts it on top */
  var behind = -1; if (kind === "shape") d.blocks.some(function(o, i){ if (o.kind === "text" || o.kind === "icon"){ behind = i; return true; } return false; });
  if (behind > -1) d.blocks.splice(behind, 0, b); else d.blocks.push(b);
  this.sel = b.id; this.draw(); commit(); this.inspector(); buzz(); this.tapHint();
  if (behind > -1) toast("Shape added behind your text. To put it on top, tap ↑ Bring forward.");
  needFonts(this.fontList()).then(this.draw.bind(this));
};
Layout.addPhoto = function(file, into){
  var self = this;
  readImage(file, function(img){
    if (!ST || CUR !== self) return;
    var mx = 1600, s = Math.min(1, mx / Math.max(img.width, img.height)), c = mkCanvas(img.width * s, img.height * s); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    var data; try { data = c.toDataURL("image/jpeg", 0.85); } catch(e){ toast("This photo couldn’t be read."); return; }
    var id = "p" + Date.now().toString(36); PHOTOS[id] = data;
    var tgt = into && self.find(into);
    if (tgt && tgt.kind === "image"){ tgt.src = "photo:" + id; }
    else { var d = ST.doc, G = gridLines(d), w = Math.min(d.w - 2 * G.m, d.w * 0.6), b = {id:uid(), kind:"image", src:"photo:" + id, x:Math.round(G.m), y:Math.round(G.m), w:Math.round(w), h:Math.round(w * c.height / c.width), radius:0}; d.blocks.push(b); self.sel = b.id; }
    self.draw(); commit(); self.inspector(); toast("Photo added. It stays on this device.");
  });
};
/* new shapes and symbols are filled with color 2 of My palette; a line instead gets LINE_T units and a neutral color */
var LINE_T = 2;
function newFill(){ return sharedPalette()[1] || "#e07a4d"; }
function chroma(hex){ var c = hex2rgb(hex) || [0, 0, 0]; return Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]); }
function neutralOf(pal, bg){
  var ok = (pal || []).filter(function(c){ return hex2rgb(c) && contrast(c, bg || "#ffffff") >= 3; }).sort(function(a, b){ return chroma(a) - chroma(b) || contrast(b, bg || "#ffffff") - contrast(a, bg || "#ffffff"); });
  return ok.length && chroma(ok[0]) <= 90 ? normHex(ok[0]) : contrast("#4d4d4d", bg || "#ffffff") >= 3 ? "#4d4d4d" : "#d9d9d9";
}
DL.neutralOf = neutralOf; DL.LINE_T = LINE_T;
/* change a shape's kind: a line becomes thin along its longer side; a thin line turned into a filled shape gets some height back */
Layout.setShape = function(b, sh){
  if (!SHAPE[sh] || !b) return; var was = b.shape || "rect", cx = b.x + b.w / 2, cy = b.y + (b.h || 10) / 2, d = ST.doc;
  b.shape = sh;
  var t0 = Math.max(2, Math.round(Math.min(d.w, d.h) * 0.008));
  if (sh === "arc" && !(b.thick > 0)) b.thick = t0;
  /* a new line is a thin rule (2 units) in a quiet color: the most neutral color of My palette that still shows on the page
     (3 : 1 or more against the page background), unless the shape was given its own color */
  if (sh === "line" && was !== "line"){ b.cap = "round"; if (b.w >= b.h) b.h = LINE_T; else b.w = LINE_T; if (!b.fill || b.fill.toLowerCase() === newFill().toLowerCase()) b.fill = neutralOf(sharedPalette(), d.bg); }
  else if (sh === "line" && Math.min(b.w, b.h) > t0){ if (b.w >= b.h) b.h = t0; else b.w = t0; }
  else if (was === "line" || Math.min(b.w, b.h) < 12){ var L = Math.max(b.w, b.h); if (b.w >= b.h) b.h = Math.round(sh === "arc" ? L / 2 : L * 0.6); else b.w = Math.round(L * 0.6); }
  b.x = r1(cx - b.w / 2); b.y = r1(cy - b.h / 2);
  this.draw(); commit(); this.inspector(); this.olapUI();
};
Layout.remove = function(){ var id = this.sel; if (!id) return; ST.doc.blocks = ST.doc.blocks.filter(function(b){ return b.id !== id; }); this.sel = null; this.draw(); commit(); this.inspector(); };
Layout.setFormat = function(k){
  var f = FORMATS[k], d = ST.doc; if (!f || d.fmt === k) return;
  reformat(d, f);
  if (f.icon) d.grid = iconGridOf(f.icon, f.w / f.icon);
  else if ((FORMATS[d.fmt] || {}).icon){ var mn = Math.min(f.w, f.h); d.grid = {cols:f.screen === "phone" ? 4 : 6, gutter:Math.round(mn * 0.025), margin:Math.round(mn * 0.06), rows:8, baseline:Math.max(4, Math.round(mn * 0.02))}; }
  else { var sm = Math.min(f.w / d.w, f.h / d.h); d.grid.margin = Math.round(d.grid.margin * sm); d.grid.gutter = Math.round(d.grid.gutter * sm); d.grid.baseline = Math.max(4, Math.round(d.grid.baseline * sm)); }
  d.fmt = k; d.w = f.w; d.h = f.h; this.viewUI(); this.fit(); this.draw(); commit(); this.inspector();
};
/* Changing Format: positions move with the page (x by its width, y by its height), but nothing is stretched out of shape.
   Circles, stars, triangles, diamonds, drops, arcs, symbols with Keep proportions and photos keep their width-to-height
   ratio: they are scaled evenly (by the smaller of the two page changes) around their own center, and words on such a
   shape stay with it. Boxes, pills and lines (bands and bars) stretch with the page, as before. Text keeps its shape too:
   its size changes evenly, never below a readable size for the new format (MINTEXT). */
var ROUND = {ellipse:1, star:1, triangle:1, diamond:1, drop:1, arc:1};
function keepsRatio(b){ return b.kind === "icon" ? !b.free : b.kind === "shape" ? !!ROUND[b.shape] : b.kind === "image" ? /^photo:/.test(b.src || "") : false; }
function minText(f){ return f.print ? 6 : f.screen ? 12 : Math.max(12, Math.round(Math.min(f.w, f.h) * 0.02)); }
DL.keepsRatio = function(id){ var b = ST && (ST.doc.blocks || []).filter(function(x){ return x.id === id; })[0]; return !!(b && keepsRatio(b)); };
DL.minText = function(k){ return FORMATS[k] ? minText(FORMATS[k]) : 0; };
function reformat(d, f){
  var sx = f.w / d.w, sy = f.h / d.h, sm = Math.min(sx, sy), min = minText(f);
  /* words that sit on a shape that keeps its ratio move with that shape, not with the page */
  var on = {}; d.blocks.forEach(function(t){ var hb = t.kind === "text" ? holderOf(t, d) : null; if (hb && keepsRatio(hb)) on[t.id] = hb; });
  var c0 = {}; d.blocks.forEach(function(b){ c0[b.id] = {x:b.x + b.w / 2, y:b.y + bh(b) / 2}; });
  function even(b, k){ b.w = r1(b.w * k); if (b.h != null && b.kind !== "text") b.h = r1(b.h * k); if (b.thick > 0) b.thick = r1(Math.max(0.5, b.thick * k)); if (b.radius > 0) b.radius = r1(b.radius * k); }
  /* the drawn height follows the size (the next draw measures it exactly) */
  function textSize(b, k){ var s0 = b.size, s1 = Math.max(Math.min(min, s0), s0 * k); b.size = r1(s1); if (b.fh > 0) b.fh = r1(b.fh * s1 / s0); if (b.h != null) b.h = r1(b.h * s1 / s0); return s1 / s0; }
  d.blocks.forEach(function(b){
    var hb = on[b.id];
    if (hb){ var hc = c0[hb.id], tc = c0[b.id], ts = textSize(b, sm); b.w = r1(b.w * Math.max(sm, ts));
      b.x = r1(hc.x * sx + (tc.x - hc.x) * sm - b.w / 2); b.y = r1(hc.y * sy + (tc.y - hc.y) * sm - bh(b) / 2); return; }
    if (keepsRatio(b)){ var c = c0[b.id]; even(b, sm); b.x = r1(c.x * sx - b.w / 2); b.y = r1(c.y * sy - bh(b) / 2); return; }
    b.x = r1(b.x * sx); b.y = r1(b.y * sy);
    if (b.kind === "text"){ var r = textSize(b, sm); b.w = r1(b.w * Math.max(sx, r)); return; }
    b.w = r1(b.w * sx); b.h = r1(b.h * sy); if (b.thick > 0) b.thick = r1(Math.max(0.5, b.thick * sm)); if (b.radius > 0) b.radius = r1(b.radius * sm);
  });
}
var KINDNAME = {text:"Text block", image:"Image block", shape:"Shape", icon:"Symbol"};
function layerName(x){ return x.kind === "text" ? String(x.text).split("\n")[0].slice(0, 40) || "(empty text)" : x.kind === "image" ? (/^photo:/.test(x.src) ? "Your photo" : "Picture: " + (x.src || "").split(":")[1]) : x.kind === "icon" ? "Symbol: " + (ICON[x.icon] || ICON.star)[1] : "Shape: " + (SHAPE[x.shape] || SHAPE.rect)[1]; }
function normHex(v){ var c = hex2rgb(v); return c ? rgb2hex(c) : null; }
/* a color choice: My palette (from the Color Studio), basic colors, colors already on this page, and a custom color (native picker + hex code) */
function colorPicker(attr, cur, label){
  var mine = sharedPalette().map(function(c){ return c.toLowerCase(); }), basic = ["#ffffff", "#f5efe6", "#777777", "#222222", "#111111"].filter(function(c){ return mine.indexOf(c) < 0; }), seen = mine.concat(basic), page = [];
  JSON.stringify(ST.doc).replace(/"(?:color|fill|bg)":"(#[0-9a-fA-F]{6})"/g, function(m, c){ c = c.toLowerCase(); if (seen.indexOf(c) < 0 && page.indexOf(c) < 0) page.push(c); return m; });
  var curL = String(cur || "").toLowerCase();
  function row(name, list){ return list.length ? '<div class="dl-swrow"><span class="small muted">' + name + '</span><div class="dl-swl" role="group" aria-label="' + esc(label + ': ' + name) + '">' + list.map(function(c){ return '<button type="button" data-' + attr + '="' + c + '" style="background:' + c + '" aria-label="' + c + '" aria-pressed="' + (curL === c) + '"></button>'; }).join("") + '</div></div>' : ''; }
  return '<div class="dl-colors" data-cp="' + attr + '">' + row("My palette (from the Color Studio)", mine) + row("Basic colors", basic) + row("Used on this page", page.slice(0, 8)) +
    '<div class="dl-cust"><span class="small muted">Custom color</span><div class="dl-custin"><input type="color" data-' + attr + 'c value="' + esc(normHex(cur) || "#000000") + '" aria-label="' + esc(label) + ': pick a custom color"><input type="text" data-' + attr + 'x value="' + esc((normHex(cur) || "").toUpperCase()) + '" maxlength="7" spellcheck="false" autocomplete="off" placeholder="#5A3A22" aria-label="' + esc(label) + ': custom color code, like #5A3A22"></div></div></div>';
}
Layout.inspector = function(soft){
  var box = $("l-insp"); if (!box || !ST) return; var self = this, d = ST.doc, b = this.sel && this.find(this.sel);
  /* a "soft" refresh (after typing, dragging or nudging) updates numbers and names in place: rebuilding the panel
     would swap the buttons under the person's finger and swallow their next tap */
  if (soft && box.getAttribute("data-for") === String(this.sel || "")){ this.softSync(); return; }
  box.setAttribute("data-for", String(this.sel || ""));
  var unit = unitOf(), sw = function(attr, cur){ return colorPicker(attr, cur, attr === "bgc" ? "Background" : attr === "tc" ? "Text color" : "Fill"); };
  var h = "";
  if (b){
    h += '<section class="dl-panel"><div class="dl-ph"><h2>' + KINDNAME[b.kind] + '</h2><div class="row dl-lyb"><button class="btn small" id="l-dup" title="A copy 10 down and 10 to the right of this one">⧉ Duplicate</button><button class="btn small" id="l-dupin" title="A copy exactly on top of this one, selected so you can drag it">⧉ Duplicate in place</button><button class="btn small" id="l-back" title="Move it one layer back, behind the block under it">↓ Send backward</button><button class="btn small" id="l-fwd" title="Move it one layer forward, on top of the block above it">↑ Bring forward</button><button type="button" class="btn small dl-hide" id="l-hide" aria-pressed="' + gone(b) + '" title="Hide the block without deleting it. It stays in Layers.">' + EYE + '<span>Hide</span></button><button class="btn small" id="l-del" aria-label="Delete block">🗑 Delete</button></div></div>';
    var capRow = '<div class="dl-fl" id="l-caprow"' + (b.kind === "icon" && !hasStrokes(b.icon) ? ' hidden' : '') + '><span class="small">Line ends</span><div class="seg3" role="group" aria-label="Line ends">' + [["round", "Round"], ["square", "Square"]].map(function(c){ return '<button type="button" data-cap="' + c[0] + '" aria-pressed="' + (capOf(b) === c[0]) + '">' + c[1] + '</button>'; }).join("") + '</div></div>';
    var kids = b.kind === "shape" ? contentsOf(b) : [], hold = b.kind === "text" ? holderOf(b) : null;
    if (b.kind === "shape") h += '<div class="dl-kids" id="l-kids"' + (kids.length ? '' : ' hidden') + '>' + kidsHTML(kids) + '</div>';
    var mates = groupOf(b);
    if (mates.length > 1) h += '<div class="dl-kids dl-grp" id="l-grp"><span class="small muted">Part of a group of ' + mates.length + ' blocks, added from a saved version. Dragging any of them moves the whole group.</span><label class="dl-sl"><span>Group size</span><input type="range" id="l-gsize" min="20" max="300" step="5" value="100"><output>100%</output></label><button type="button" class="btn small" id="l-ungroup">Ungroup</button></div>';
    if (hold) h += '<div class="dl-kids"><span class="small muted">This text is on a shape.</span><button type="button" class="btn small" data-selblock="' + hold.id + '">Select the shape behind (' + esc(layerName(hold).replace(/^Shape: /, "")) + ')</button></div>';
    if (b.kind === "text"){
      h += '<label class="dl-fl"><span class="small">Words</span><textarea id="l-text" rows="3">' + esc(b.text) + '</textarea></label>' +
        '<label class="dl-fl"><span class="small">Typeface</span><select id="l-font">' + (lst().pair ? '<optgroup label="Your pair">' + [lst().pair.head, lst().pair.body].filter(function(v, i, a){ return FONT[v] && a.indexOf(v) === i; }).map(function(id){ return '<option value="' + id + '">' + esc(FONT[id].name) + '</option>'; }).join("") + '</optgroup>' : '') + '<optgroup label="All typefaces">' + fontOpts(b.font, FONTS) + '</optgroup></select></label>' +
        '<div class="dl-sls">' +
          '<label class="dl-sl"><span>Size</span><input type="range" id="l-size" min="4" max="' + Math.round(Math.max(d.w, d.h) * 0.2) + '" step="0.5" value="' + b.size + '"><output>' + b.size + ' ' + unit + '</output></label>' +
          '<label class="dl-sl"><span>Weight</span><input type="range" id="l-weight" min="' + FONT[b.font].w[0] + '" max="' + FONT[b.font].w[1] + '" step="' + (FONT[b.font].step || 50) + '" value="' + fw(b.font, b.weight) + '"' + (FONT[b.font].w[0] === FONT[b.font].w[1] ? ' disabled' : '') + '><output>' + fw(b.font, b.weight) + '</output></label>' +
          '<label class="dl-sl"><span>Line height</span><input type="range" id="l-lh" min="0.8" max="2.4" step="0.05" value="' + (b.lh || 1.3) + '"><output>' + (+b.lh || 1.3).toFixed(2) + '</output></label>' +
          '<label class="dl-sl"><span>Tracking</span><input type="range" id="l-track" min="-60" max="400" step="5" value="' + (b.track || 0) + '"><output>' + (b.track || 0) + '</output></label>' +
        '</div>' +
        '<div class="dl-alg"><div class="seg3" role="group" aria-label="Alignment">' + [["left", "Left"], ["center", "Center"], ["right", "Right"], ["justify", "Justify"]].map(function(a){ return '<button type="button" data-al="' + a[0] + '" aria-pressed="' + ((b.align || "left") === a[0]) + '">' + a[1] + '</button>'; }).join("") + '</div><label class="small dl-chk"><input type="checkbox" id="l-caps"' + (b.caps ? ' checked' : '') + '> CAPITALS</label><label class="small dl-chk"' + (hasItalic(b.font) ? '' : ' title="This typeface has no italic file in the lab"') + '><input type="checkbox" id="l-ital"' + (b.italic && hasItalic(b.font) ? ' checked' : '') + (hasItalic(b.font) ? '' : ' disabled') + '> <i>Italic</i></label><label class="small dl-chk" title="' + (boldW(b.font, b.weight) ? 'The words before the first line break are bold, like a heading. Press Enter after them.' : esc(FONT[b.font].name) + ' has no bolder weight in the lab') + '"><input type="checkbox" id="l-bold1"' + (b.bold1 && boldW(b.font, b.weight) ? ' checked' : '') + (boldW(b.font, b.weight) ? '' : ' disabled') + '> <b>Bold first line</b></label><label class="small dl-chk" title="Off: lines break only between words. On: a word too long for the block is split with a hyphen."><input type="checkbox" id="l-hyph"' + (b.hyph ? ' checked' : '') + '> Hyphens</label></div>' +
        '<p class="small muted dl-itnote">' + (hasItalic(b.font) ? '<i>Italic</i> uses ' + esc(FONT[b.font].name) + '’s own italic letters (a true italic).' : 'Italic: ' + esc(FONT[b.font].name) + ' has no italic file here, so the lab keeps it upright rather than fake a slant. For true italics, choose ' + FONTS.filter(function(f){ return f.it; }).map(function(f){ return f.name; }).join(" or ") + '.') + '</p>' +
        '<p class="small muted dl-itnote">' + (boldW(b.font, b.weight) ? '<b>Bold first line</b> makes the words before the first line break bolder, like a heading that starts a paragraph: type the heading, press Enter, then the paragraph.' : '<b>Bold first line</b>: ' + esc(FONT[b.font].name) + ' has no bolder weight here' + (fw(b.font, b.weight) > 400 ? ' than ' + fw(b.font, b.weight) : '') + '. Choose a lighter Weight or another typeface.') + '</p>' +
        '<div class="dl-fl"><span class="small">Color</span>' + sw("tc", b.color) + '</div>' +
        '<p class="small dl-cr" id="l-cr" aria-live="polite"></p>';
    } else if (b.kind === "image"){
      var cur = (b.src || "").split(":");
      h += '<div class="dl-fl"><span class="small">Placeholder picture</span><div class="dl-pats" role="group" aria-label="Pattern">' + PATTERNS.map(function(p){ return '<button type="button" data-pat="' + p[0] + '" aria-pressed="' + (cur[0] === "gen" && cur[1] === p[0]) + '">' + p[1] + '</button>'; }).join("") + '</div></div>' +
        '<div class="dl-fl"><span class="small">Pattern colors</span><div class="seg3 dl-pcol" role="group" aria-label="Pattern colors">' + [["mine", "My palette"], ["gray", "Grays only"], ["custom", "Custom"]].map(function(m){ return '<button type="button" data-pcol="' + m[0] + '" aria-pressed="' + (b.pcol === m[0]) + '">' + m[1] + '</button>'; }).join("") + '</div>' +
          (b.pcol === "custom" ? '<div class="dl-pcc">' + [["pcA", "Color 1"], ["pcB", "Color 2"]].map(function(k){ var v = normHex(b[k[0]]) || "#000000"; return '<label class="dl-pci"><span class="small muted">' + k[1] + '</span><input type="color" data-pcc="' + k[0] + '" value="' + v + '" aria-label="' + k[1] + ': pick a color"><input type="text" data-pcx="' + k[0] + '" value="' + v.toUpperCase() + '" maxlength="7" spellcheck="false" autocomplete="off" aria-label="' + k[1] + ': color code, like #5A3A22"></label>'; }).join("") + '</div>' : '') +
          '<p class="small muted">' + (b.pcol === "gray" ? 'Black, white and grays only: no hue at all.' : b.pcol === "custom" ? 'The pattern blends from Color 1 to Color 2. Two grays make a gray pattern; two shades of one hue make a calm one.' : b.pcol === "mine" ? 'Your latest palette from the Color Studio.' : 'The picture’s own colors. Choose an option to change them.') + '</p></div>' +
        (/^photo:/.test(b.src || "") ? '<div class="dl-fl dl-crop" id="l-crop"><span class="small">Crop</span>' +
          '<div class="seg3" role="group" aria-label="Fit / Fill">' + [["fill", "Fill the frame"], ["fit", "Fit the whole photo"]].map(function(m){ return '<button type="button" data-pfit="' + m[0] + '" aria-pressed="' + ((b.pfit || "fill") === m[0]) + '">' + m[1] + '</button>'; }).join("") + '</div>' +
          '<div class="dl-sls"><label class="dl-sl"><span>Zoom photo</span><input type="range" id="l-pz" min="100" max="' + PZMAX * 100 + '" step="5" value="' + Math.round((+b.pz || 1) * 100) + '"><output>' + Math.round((+b.pz || 1) * 100) + '%</output></label>' +
          '<label class="dl-sl"><span>Position X</span><input type="range" id="l-px" min="0" max="100" step="1" value="' + (b.px == null ? 50 : b.px) + '"><output>' + (b.px == null ? 50 : b.px) + '</output></label>' +
          '<label class="dl-sl"><span>Position Y</span><input type="range" id="l-py" min="0" max="100" step="1" value="' + (b.py == null ? 50 : b.py) + '"><output>' + (b.py == null ? 50 : b.py) + '</output></label></div>' +
          '<div class="row"><button type="button" class="btn small" id="l-pan" aria-pressed="' + !!self.panPhoto + '">✋ Drag photo in frame' + (self.panPhoto ? ': on' : ': off') + '</button><button type="button" class="btn small" id="l-pcrop">Reset crop</button></div>' +
          '<p class="small muted">Fill covers the frame and crops the edges; Fit shows the whole photo (it sets Zoom photo back to 100% and centers the photo). Zoom in, then choose what to keep with Position X and Y, or turn on ✋ Drag photo in frame and drag the photo with a finger or the mouse.</p></div>' : '') +
        '<div class="row"><button class="btn small" id="l-reseed">🎲 New variation</button><label class="btn small dl-file">📷 Use your photo<input type="file" id="l-file2" accept="image/*"></label></div>' +
        '<div class="dl-sls"><label class="dl-sl"><span>Corners</span><input type="range" id="l-rad" min="0" max="' + Math.round(Math.min(b.w, b.h) / 2) + '" step="1" value="' + (b.radius || 0) + '"><output>' + (b.radius || 0) + '</output></label></div>';
    } else if (b.kind === "icon"){
      h += '<div class="dl-fl"><span class="small">Symbol</span><div class="dl-icons" role="group" aria-label="Choose a symbol">' + ICONS.map(function(i){ return '<button type="button" data-icon="' + i[0] + '" aria-pressed="' + (b.icon === i[0]) + '" aria-label="' + esc(i[1]) + '" title="' + esc(i[1]) + '">' + iconSVG(i[0]) + '</button>'; }).join("") + '</div></div>' +
        '<p class="small muted">Want an emoji instead? Add a text block and type or paste one (🐔 ⏰). Emoji look different on each phone and computer, so the same design can change. These symbols look the same everywhere.</p>' +
        '<div class="dl-sls"><label class="dl-sl"><span>Size</span><input type="range" id="l-isize" min="12" max="' + Math.round(Math.min(d.w, d.h)) + '" step="1" value="' + Math.round(b.w) + '"><output>' + Math.round(b.w) + ' ' + unit + '</output></label></div>' +
        '<label class="small dl-chk"><input type="checkbox" id="l-keep"' + (b.free ? '' : ' checked') + '> Keep proportions</label><p class="small muted dl-keepn">' + (b.free ? 'Off: drag the handles or type Width and Height to stretch the symbol. A stretched logo or symbol looks wrong: use this only to show that mistake.' : 'On: the symbol keeps its shape. Turn it off only to show what a stretched (distorted) symbol looks like.') + '</p>' +
        '<div class="dl-fl"><span class="small">Color</span>' + sw("fc", b.fill) + '</div>' + capRow +
        '<p class="small dl-cr" id="l-cr" aria-live="polite"></p>';
    } else {
      var shp = SHAPE[b.shape] ? b.shape : "rect", mxL = Math.round(Math.max(d.w, d.h) * 1.5), mxT = Math.max(64, Math.round(Math.min(d.w, d.h) * 0.08));
      h += '<div class="dl-fl"><span class="small">Shape</span><div class="dl-shapes" role="group" aria-label="Shape">' + SHAPES.map(function(a){ return '<button type="button" data-shape="' + a[0] + '" aria-pressed="' + (shp === a[0]) + '">' + shapeSVG(a[0]) + '<span>' + a[1] + '</span></button>'; }).join("") + '</div></div>' +
        '<div class="dl-fl"><span class="small">Fill</span>' + sw("fc", b.fill) + '</div>';
      if (shp === "line") h += '<div class="dl-fl"><span class="small">Direction</span><div class="seg3" role="group" aria-label="Direction"><button type="button" data-ldir="across" aria-pressed="' + (b.w >= b.h) + '">↔ Across</button><button type="button" data-ldir="up" aria-pressed="' + (b.w < b.h) + '">↕ Up and down</button></div></div>' +
        '<div class="dl-sls"><label class="dl-sl"><span>Length</span><input type="range" id="l-len" min="4" max="' + mxL + '" step="1" value="' + Math.round(Math.max(b.w, b.h)) + '"><output>' + Math.round(Math.max(b.w, b.h)) + ' ' + unit + '</output></label>' +
        '<label class="dl-sl"><span>Thickness</span><input type="range" id="l-thick" min="1" max="' + mxT + '" step="0.5" value="' + thickOf(b) + '"><output>' + thickOf(b) + ' ' + unit + '</output></label></div>' + capRow +
        '<div class="dl-fl"><span class="small">Arrowhead</span><div class="seg3" role="group" aria-label="Arrowhead">' + [["none", "None"], ["end", "End"], ["both", "Both"]].map(function(a){ return '<button type="button" data-arrow="' + a[0] + '" aria-pressed="' + ((b.arrow === "end" || b.arrow === "both" ? b.arrow : "none") === a[0]) + '">' + a[1] + '</button>'; }).join("") + '</div></div>' +
        '<p class="small muted">The <b>End</b> arrowhead is on the right end (the bottom end of an upright line). To point it the other way, set <b>Angle °</b> to 180.</p>';
      else if (shp === "arc") h += '<div class="dl-sls"><label class="dl-sl"><span>Thickness</span><input type="range" id="l-thick" min="1" max="' + mxT + '" step="0.5" value="' + thickOf(b) + '"><output>' + thickOf(b) + ' ' + unit + '</output></label></div>' + capRow + '<p class="small muted">An arc is the top half of an oval. Make it wider, taller or flatter with the handles, and turn it with Rotate.</p>';
      if (OUTLINABLE[shp]){ var nf = noFill(b); h += '<div class="dl-fl"><span class="small">Fill or outline</span><div class="seg3" role="group" aria-label="Fill or outline">' + [["solid", "Fill: solid"], ["none", "Fill: none (outline only)"]].map(function(a){ return '<button type="button" data-fillmode="' + a[0] + '" aria-pressed="' + ((nf ? "none" : "solid") === a[0]) + '">' + a[1] + '</button>'; }).join("") + '</div></div>' +
        (shp !== "arc" && nf ? '<div class="dl-sls"><label class="dl-sl"><span>Thickness</span><input type="range" id="l-thick" min="1" max="' + mxT + '" step="0.5" value="' + thickOf(b) + '"><output>' + thickOf(b) + ' ' + unit + '</output></label></div>' : '') +
        '<p class="small muted">' + (shp === "arc" ? 'Fill: none draws the arc as a curved line of its Thickness. Fill: solid fills the half-oval (a dome).' : 'Fill: none draws only the outline, with its own Thickness, inside the box: a ring, a frame, a chain link.') + '</p>'; }
      if (shp === "rect") h += '<div class="dl-sls"><label class="dl-sl"><span>Corners</span><input type="range" id="l-rad" min="0" max="' + Math.round(Math.min(b.w, b.h) / 2) + '" step="1" value="' + (b.radius || 0) + '"><output>' + (b.radius || 0) + '</output></label></div>';
    }
    h += '<div class="dl-sls"><label class="dl-sl"><span>Opacity</span><input type="range" id="l-op" min="0" max="1" step="0.05" value="' + (b.opacity == null ? 1 : b.opacity) + '"><output>' + Math.round((b.opacity == null ? 1 : b.opacity) * 100) + '%</output></label>' +
      '<label class="dl-sl"><span>Rotate</span><input type="range" id="l-rot" min="-180" max="180" step="15" value="' + rotOf(b) + '" aria-valuetext="' + rotOf(b) + ' degrees"><output>' + rotOf(b) + '°</output></label></div>';
    h += '<div class="dl-nums">' + [["x", "X"], ["y", "Y"], ["w", "Width"]].concat(b.kind === "icon" && !b.free ? [] : [["h", "Height"]]).concat([["rot", "Angle °"]]).map(function(n){ return '<label><span class="small">' + n[1] + '</span><input type="number" data-num="' + n[0] + '" value="' + r1(n[0] === "rot" ? rotOf(b) : b[n[0]]) + '" step="1" inputmode="decimal"' + (n[0] === "rot" ? ' min="-180" max="180"' : '') + '></label>'; }).join("") + '</div>' +
      (b.kind === "text" ? '<label class="small dl-chk dl-hauto"><input type="checkbox" id="l-hauto"' + (b.fh > 0 ? '' : ' checked') + '> Auto height (the box grows with the words)</label><p class="small muted dl-hnote">Type a <b>Height</b> to fix the box, for example to a multiple of 8. If the words don’t fit, a warning shows under the page and the spill is shaded red.</p>' : '') +
      '<div class="dl-room"><button type="button" class="btn small" id="l-room">↧ Make room below</button><span class="small muted">Moves the blocks under this one down, so nothing overlaps it.</span></div></section>';
  } else {
    h += '<section class="dl-panel dl-nosel"><p class="small muted">Tap a block on the page to edit it, or add one below the page.</p></section>';
  }
  var g = d.grid;
  h += '<section class="dl-panel"><h2>Page and grid</h2>' +
    '<label class="dl-fl"><span class="small">Format</span><select id="l-fmt">' + Object.keys(FORMATS).map(function(k){ return '<option value="' + k + '"' + (k === d.fmt ? ' selected' : '') + '>' + FORMATS[k].name + ' (' + FORMATS[k].note + ')</option>'; }).join("") + '</select></label>' +
    '<div class="dl-fl"><span class="small">Background</span>' + sw("bgc", d.bg) + '</div>' +
    (iconGrid(d) ? '<p class="small muted" id="l-icongrid">The page is 24 × 24 units (1 unit = ' + r1(iconGrid(d).u) + ' px), and blocks snap to whole units. Keep the icon inside the pink line: the shaded 2-unit edge is padding. The blue keylines are guides for size: round shapes fill the circle, square ones the square, tall ones the upright rectangle and wide ones the flat one, so icons in a set look the same size.</p></section>' :
    '<div class="dl-sls">' + [["cols", "Columns", 1, 12, 1], ["gutter", "Gutter", 0, Math.round(Math.min(d.w, d.h) * 0.08), 1], ["margin", "Margin", 0, Math.round(Math.min(d.w, d.h) * 0.2), 1], ["rows", "Rows", 1, 16, 1], ["baseline", "Baseline", 4, Math.round(Math.min(d.w, d.h) * 0.06), 1]].map(function(q){ var u = q[0] === "cols" || q[0] === "rows" ? "" : " " + unit; return '<label class="dl-sl"><span>' + q[1] + '</span><input type="range" data-grid="' + q[0] + '" data-u="' + u + '" min="' + q[2] + '" max="' + q[3] + '" step="' + q[4] + '" value="' + g[q[0]] + '"><output>' + g[q[0]] + u + '</output></label>'; }).join("") + '</div>' +
    '<p class="small muted">' + ((FORMATS[d.fmt] || {}).pages > 1 ? 'On a spread, Columns counts the columns on each page; each page has its own margins at the fold. ' : '') + 'Columns hold the content; gutters are the gaps between them; margins frame the page. The baseline grid is a fine rhythm for lines of text. ' + (unit === "pt" ? 'Print sizes are in points (pt): 72 points make an inch.' : 'Screen sizes are in pixels (px).') + '</p></section>');
  h += '<section class="dl-panel"><h2>Layers</h2><ol class="dl-layers" reversed>' + d.blocks.slice().reverse().map(function(x){ return '<li' + (gone(x) ? ' class="off"' : '') + '><button type="button" data-layer="' + x.id + '" aria-pressed="' + (x.id === self.sel) + '"><span class="k">' + (x.kind === "text" ? "T" : x.kind === "image" ? "▣" : x.kind === "icon" ? "★" : "■") + '</span><span class="n">' + esc(layerName(x)) + '</span></button><button type="button" class="dl-hide" data-hide="' + x.id + '" aria-pressed="' + gone(x) + '" aria-label="Hide ' + esc(layerName(x)) + '">' + EYE + '<span>Hide</span></button></li>'; }).join("") + '</ol>' + (d.blocks.length ? '' : '<p class="small muted">The page is empty. Add a heading, text, an image, a shape or a symbol.</p>') + '</section>';
  box.innerHTML = h;
  this.bindInsp(); this.contrastNote(); this.olapUI(); this.peekUI(true);
};
Layout.hideUI = function(){
  var box = $("l-insp"); if (!box) return; var self = this;
  qa("[data-hide]", box).concat(qa("#l-hide", box)).forEach(function(x){ var bl = self.find(x.getAttribute("data-hide") || self.sel); if (!bl) return; x.setAttribute("aria-pressed", String(gone(bl))); var li = x.closest("li"); if (li) li.classList.toggle("off", gone(bl)); });
};
/* the "✎ Edit text" buttons of the selected shape: rebuilt on every refresh (after typing, dragging, undo), so they stay while the shape is selected */
function kidsHTML(kids){ return kids.length ? '<span class="small muted">Text on this shape:</span>' + kids.map(function(k){ return '<button type="button" class="btn small" data-edittext="' + k.id + '">✎ Edit text: “' + esc(String(k.text).split("\n")[0].slice(0, 24) || "(empty text)") + '”</button>'; }).join("") : ''; }
Layout.kidsUI = function(){
  var self = this, el = $("l-kids"), b = this.sel && this.find(this.sel); if (!el || !b || b.kind !== "shape") return;
  var kids = contentsOf(b), html = kidsHTML(kids);
  if (el.innerHTML !== html){ var f = document.activeElement && el.contains(document.activeElement) ? document.activeElement.getAttribute("data-edittext") : null; el.innerHTML = html; if (f){ var fb = el.querySelector('[data-edittext="' + f + '"]'); if (fb) fb.focus(); } }
  el.hidden = !kids.length;
  qa("[data-edittext]", el).forEach(function(x){ x.onclick = function(){ self.editText(x.getAttribute("data-edittext")); }; });
};
Layout.softSync = function(){
  var box = $("l-insp"); if (!box) return; this.syncNums(); this.kidsUI(); this.contrastNote(); this.olapUI(); this.hideUI();
  qa("[data-layer]", box).forEach(function(x){ var bl = this.find(x.getAttribute("data-layer")), n = x.querySelector(".n"); if (bl && n) n.textContent = layerName(bl); }, this);
  var b = this.sel && this.find(this.sel), is = $("l-isize"); if (b && is && document.activeElement !== is){ is.value = Math.round(b.w); is.nextElementSibling.textContent = Math.round(b.w) + " " + unitOf(); }
};
/* overlaps worth a warning: something lies on top of a text block or a symbol (a shape or picture under text is a background, so that's fine) */
function bh(b){ return b.h || 10; }
/* a block that isn't there: Hide is on, or Opacity is 0%. It stays in Layers (and can be selected there), but the page and the
   PNG don't draw it, taps go through it, and overlap warnings, contrast checks and Make room below leave it out. */
function gone(b){ return !!(b && (b.hide || (b.opacity != null && +b.opacity <= 0))); }
var EYE = '<svg class="eye" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path class="slash" d="M4 4l16 16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
function overlaps(doc){
  var bl = doc.blocks || [], out = [];
  for (var i = 0; i < bl.length; i++) for (var j = i + 1; j < bl.length; j++){
    var a = bl[i], c = bl[j]; if ((a.kind !== "text" && a.kind !== "icon") || gone(a) || gone(c)) continue;
    var A = bbox(a), C = bbox(c), ix = Math.min(A.x + A.w, C.x + C.w) - Math.max(A.x, C.x), iy = Math.min(A.y + A.h, C.y + C.h) - Math.max(A.y, C.y);
    if (ix > 1 && iy > 1) out.push([a, c]);
  }
  return out;
}
/* a text block "sits on" a shape (a button's pill, a top bar, a badge) when the shape is under it in the layers, holds the
   whole text block, and is not a page-sized background (at most 8 times the text's area and 40% of the page).
   Tapping such a text selects the shape first; a second tap, a double-tap or "✎ Edit text" selects the words. */
function holderOf(t, doc){
  doc = doc || ST.doc; if (!t || t.kind !== "text") return null;
  var bl = doc.blocks, T = bbox(t), ta = Math.max(1, T.w * T.h);
  for (var j = bl.indexOf(t) - 1; j >= 0; j--){ var o = bl[j]; if (o.kind !== "shape" || isStroke(o) || gone(o)) continue; var O = bbox(o), oa = O.w * O.h;
    if (oa > 8 * ta || oa > 0.4 * doc.w * doc.h) continue;
    if (T.x >= O.x - 2 && T.y >= O.y - 2 && T.x + T.w <= O.x + O.w + 2 && T.y + T.h <= O.y + O.h + 2) return o;
    /* words wider (or, wrapped, taller) than their shape still belong to it: their center is on the shape, and the shape is
       not a small dot under a big heading (at least 15% of the words' area) */
    var tcx = T.x + T.w / 2, tcy = T.y + T.h / 2;
    if (tcx >= O.x - 2 && tcx <= O.x + O.w + 2 && tcy >= O.y - 2 && tcy <= O.y + O.h + 2 && oa >= 0.15 * ta) return o; }
  return null;
}
function contentsOf(sh, doc){ doc = doc || ST.doc; return (doc.blocks || []).filter(function(t){ return t.kind === "text" && holderOf(t, doc) === sh; }); }
/* a group (blocks added together with "Add to this page"): the other blocks with the same grp */
function groupOf(b, doc){ doc = doc || ST.doc; return b && b.grp ? (doc.blocks || []).filter(function(o){ return o.grp === b.grp; }) : b ? [b] : []; }
/* the blocks that move with b: a shape's words, and the rest of b's group (and their words) */
function movers(b){
  var out = [], seen = {}; seen[b.id] = 1;
  function add(o){ if (!seen[o.id]){ seen[o.id] = 1; out.push(o); } }
  groupOf(b).forEach(function(o){ add(o); if (o.kind === "shape") contentsOf(o).forEach(add); });
  return out;
}
DL.groupOf = function(id){ var b = ST && (ST.doc.blocks || []).filter(function(x){ return x.id === id; })[0]; return groupOf(b).map(function(o){ return o.id; }); };
DL.holderOf = function(id){ var b = ST && (ST.doc.blocks || []).filter(function(x){ return x.id === id; })[0], h = b && holderOf(b); return h ? h.id : null; };
/* the lines a text block is set in (for checks): the same wrap the page and the PNG use */
DL.lines = function(id){ var b = ST && ST.doc && (ST.doc.blocks || []).filter(function(x){ return x.id === id; })[0]; if (!b || b.kind !== "text") return null; var x = mkCanvas(10, 10).getContext("2d"); setText(x, b.text, 0, 0, Math.max(8, b.w), b, true); return {lines:setText.lines.slice(), over:setText.over}; };
/* a text block with a typed Height (fh) whose words need more room: [block, the height the words need]. The words are never
   cut off: they spill below the box, the spill is shaded red on the page (not in the PNG), and a warning says what to change. */
var MCX = null;
function textNeed(b){ MCX = MCX || mkCanvas(10, 10).getContext("2d"); return Math.max(4, setText(MCX, b.text, 0, 0, Math.max(8, b.w), b, true)); }
function spills(doc){ return (doc.blocks || []).filter(function(b){ return b.kind === "text" && b.fh > 0 && !gone(b); }).map(function(b){ return [b, textNeed(b)]; }).filter(function(p){ return p[1] > p[0].fh + 0.5; }); }
DL.spills = function(){ return ST && ST.doc ? spills(ST.doc).map(function(p){ return [p[0].id, r1(p[1])]; }) : []; };
DL.overlaps = function(){ return ST && ST.doc ? overlaps(ST.doc).map(function(p){ return [p[0].id, p[1].id]; }) : []; };
Layout.olapUI = function(){
  var el = $("l-olap"); if (!el || !ST) return; var o = overlaps(ST.doc);
  var ids = {}; o.forEach(function(p){ ids[p[0].id] = ids[p[1].id] = 1; }); var n = Object.keys(ids).length;
  var over = this.over || {}, wide = (ST.doc.blocks || []).filter(function(b){ return b.kind === "text" && over[b.id] && !gone(b); }), msg = [];
  if (o.length) msg.push('<span aria-hidden="true">⚠</span> <b>Blocks overlap.</b> ' + n + ' blocks have a red dashed outline. Drag a block away, or select the upper block and tap <b>↧ Make room below</b>.');
  if (wide.length) msg.push('<span aria-hidden="true">⚠</span> <b>A word is wider than its block:</b> “' + esc(over[wide[0].id]) + '”. Make the text smaller or the block wider' + (wide[0].hyph ? '.' : ', or turn on <b>Hyphens</b> to split long words.'));
  var sp = spills(ST.doc), u = unitOf();
  if (sp.length) msg.push('<span aria-hidden="true">⚠</span> <b>The words don’t fit the Height</b> of ' + (sp.length === 1 ? '“' + esc(layerName(sp[0][0]).slice(0, 30)) + '”' : sp.length + ' text blocks') + ': they need ' + r1(sp[0][1]) + ' ' + u + ', and the box is ' + r1(sp[0][0].fh) + ' ' + u + '. The spill is shaded red. Make the Height bigger, the words shorter or smaller, or turn on <b>Auto height</b>.');
  el.hidden = !msg.length;
  el.innerHTML = msg.join("<br>");
};
/* push the blocks under b down, all together, until they clear its bottom edge (one undo step) */
Layout.makeRoom = function(b){
  var d = ST.doc, gap = Math.max(4, (d.grid && d.grid.gutter) || 8), bottom = b.y + bh(b);
  var hits = d.blocks.filter(function(o){ return o !== b && !gone(o) && o.y > b.y + 0.5 && o.x < b.x + b.w && o.x + o.w > b.x && o.y < bottom + gap - 0.5; });
  if (!hits.length){ toast("Nothing under this block needs to move."); return; }
  var top = Math.min.apply(null, hits.map(function(o){ return o.y; })), shift = r1(bottom + gap - top), n = 0, out = false;
  d.blocks.forEach(function(o){ if (o !== b && o.y >= top - 0.01){ o.y = r1(o.y + shift); n++; if (o.y + bh(o) > d.h + 0.5) out = true; } });
  this.draw(); commit(); this.softSync();
  toast(out ? "Moved " + n + " blocks down. Some now go past the bottom of the page: make something smaller." : "Moved " + n + (n === 1 ? " block" : " blocks") + " down to make room. Undo goes back.");
};
function unitOf(){ return ST && ST.doc && (FORMATS[ST.doc.fmt] || {}).print ? "pt" : "px"; }
Layout.syncNums = function(){ var b = this.sel && this.find(this.sel); if (!b) return; qa("[data-num]", $("l-insp")).forEach(function(i){ var k = i.getAttribute("data-num"); if (document.activeElement !== i) i.value = r1(k === "rot" ? rotOf(b) : b[k]); }); this.rotUI(); };
/* the Rotate slider, its readout and the Angle box follow the block (after a handle drag or [ ]) */
Layout.rotUI = function(){ var b = this.sel && this.find(this.sel), el = $("l-rot"); if (!b || !el) return; var a = rotOf(b); if (document.activeElement !== el) el.value = a; el.setAttribute("aria-valuetext", a + " degrees"); el.nextElementSibling.textContent = a + "°"; var n = $("l-insp").querySelector('[data-num="rot"]'); if (n && document.activeElement !== n) n.value = a; };
/* the colors a reader actually sees for a text block or symbol: the page, then every filled shape under its center (lowest
   first), each laid over what is behind it at its Opacity; then the text or symbol itself at its Opacity over all that.
   (A 25% blue tint over white is a pale blue; black text at 50% is a mid gray.) mixed: some Opacity below 100% counted. */
function seenColors(doc, b){
  var bl = doc.blocks || [], i0 = bl.indexOf(b), under = normHex(doc.bg) || "#ffffff", mixed = false, cx = b.x + b.w / 2, cy = b.y + bh(b) / 2;
  if (gone(b)) return null;
  bl.forEach(function(o, i){ if (i >= i0 || gone(o) || o.kind !== "shape" || !normHex(o.fill) || noFill(o) || o.shape === "line") return; if (cx >= o.x && cx <= o.x + o.w && cy >= o.y && cy <= o.y + bh(o)){ var a = o.opacity == null ? 1 : +o.opacity; if (a < 1) mixed = true; under = blend(under, o.fill, clamp(a, 0, 1)); } });
  var col = normHex(b.kind === "icon" ? b.fill : b.color); if (!col) return null;
  var ab = b.opacity == null ? 1 : +b.opacity; if (ab < 1){ mixed = true; col = blend(under, col, clamp(ab, 0, 1)); }
  return {fg:col, bg:under, mixed:mixed};
}
DL.seen = function(id){ var b = ST && (ST.doc.blocks || []).filter(function(x){ return x.id === id; })[0], c = b && seenColors(ST.doc, b); return c ? {fg:c.fg, bg:c.bg, mixed:c.mixed, r:contrast(c.fg, c.bg)} : null; };
Layout.contrastNote = function(){
  var b = this.sel && this.find(this.sel), el = $("l-cr"); if (!b || !el || (b.kind !== "text" && b.kind !== "icon")) return;
  if (gone(b)){ el.innerHTML = '<span aria-hidden="true">👁</span> Hidden' + (b.hide ? '' : ' (Opacity 0%)') + ': not checked for contrast, and not in the PNG.'; el.className = "small dl-cr"; return; }
  var sc = seenColors(ST.doc, b); if (!sc){ el.textContent = ""; return; }
  var col = sc.fg, under = sc.bg, see = sc.mixed ? ' <span class="dl-crsee">Opacity counted: you see <span class="dl-crsw" style="background:' + col + '" aria-hidden="true"></span>' + col.toUpperCase() + ' on <span class="dl-crsw" style="background:' + under + '" aria-hidden="true"></span>' + under.toUpperCase() + '.</span>' : '';
  if (b.kind === "icon"){ var ri = contrast(col, under); el.innerHTML = (ri >= 3 ? "✓" : "⚠") + " Contrast with what’s behind it: <b>" + ratioTxt(ri) + " : 1</b> " + (ri >= 3 ? "(passes: symbols need 3 : 1)" : "(symbols need 3 : 1)") + see; el.className = "small dl-cr " + (ri >= 3 ? "ok" : "warn"); return; }
  /* WCAG large text: 24 CSS px, or 18.66 px bold. Print formats are measured in points, where that is 18 pt, or 14 pt bold. */
  var pt = !!(FORMATS[ST.doc.fmt] || {}).print, r = contrast(col, under), big = pt ? b.size >= 18 || (b.size >= 14 && b.weight >= 700) : b.size >= 24 || (b.size >= 18.66 && b.weight >= 700), need = big ? 3 : 4.5;
  el.innerHTML = (r >= need ? "✓" : "⚠") + " Contrast with what’s behind it: <b>" + ratioTxt(r) + " : 1</b> " + (r >= need ? "(passes AA" + (big ? " for large text" : "") + ")" : "(AA needs " + need + " : 1" + (big ? " for large text" : "") + ")") + see;
  el.className = "small dl-cr " + (r >= need ? "ok" : "warn");
};
Layout.bindInsp = function(){
  var self = this, box = $("l-insp"), b = this.sel && this.find(this.sel), d = ST.doc;
  function live(){ self.draw(); self.contrastNote(); self.olapUI(); }
  /* one color control: swatches, the native picker and the hex box stay in step; each finished choice is one undo step */
  function colorBind(attr, setv){
    var wrap = box.querySelector('[data-cp="' + attr + '"]'); if (!wrap) return;
    var pk = wrap.querySelector("[data-" + attr + "c]"), hx = wrap.querySelector("[data-" + attr + "x]");
    function show(v, from){ qa("[data-" + attr + "]", wrap).forEach(function(y){ y.setAttribute("aria-pressed", String(y.getAttribute("data-" + attr) === v)); }); if (from !== pk) pk.value = v; if (from !== hx) hx.value = v.toUpperCase(); }
    function apply(v, from, done){ v = normHex(v); if (!v) return false; setv(v); show(v, from); live(); if (done) commit(); return true; }
    qa("[data-" + attr + "]", wrap).forEach(function(x){ x.onclick = function(){ apply(x.getAttribute("data-" + attr), x, true); }; });
    pk.oninput = function(){ apply(pk.value, pk, false); }; pk.onchange = function(){ apply(pk.value, pk, true); };
    hx.oninput = function(){ if (/^#?[0-9a-f]{6}$/i.test(hx.value.trim())) apply(hx.value.trim(), hx, false); };
    hx.onchange = function(){ if (!apply(hx.value.trim(), hx, true)){ toast("Type a color code like #5A3A22"); hx.value = (normHex(pk.value) || "").toUpperCase(); } else hx.value = normHex(hx.value.trim()).toUpperCase(); };
    hx.onkeydown = function(e){ if (e.key === "Enter"){ e.preventDefault(); hx.onchange(); } };
  }
  function rng(id, k, fmt){ var el = $(id); if (!el || !b) return; el.oninput = function(){ b[k] = +el.value; el.nextElementSibling.textContent = fmt ? fmt(+el.value) : el.value; live(); }; el.onchange = function(){ commit(); }; }
  if (b){
    $("l-del").onclick = function(){ self.remove(); };
    if ($("l-ungroup")) $("l-ungroup").onclick = function(){ groupOf(b).forEach(function(o){ delete o.grp; }); commit(); self.inspector(); toast("Ungrouped: each block moves on its own now."); };
    /* Group size: the whole group grows or shrinks evenly around its center (never stretched) */
    var gs = $("l-gsize"); if (gs){ var base = groupOf(b).map(function(o){ return JSON.parse(JSON.stringify(o)); }), gx0 = Infinity, gy0 = Infinity, gx1 = -Infinity, gy1 = -Infinity;
      base.forEach(function(o){ var r = bbox(o); gx0 = Math.min(gx0, r.x); gy0 = Math.min(gy0, r.y); gx1 = Math.max(gx1, r.x + r.w); gy1 = Math.max(gy1, r.y + r.h); });
      var gcx = (gx0 + gx1) / 2, gcy = (gy0 + gy1) / 2;
      gs.oninput = function(){ var k = +gs.value / 100; gs.nextElementSibling.textContent = gs.value + "%";
        base.forEach(function(o0){ var o = self.find(o0.id); if (!o) return; o.x = r1(gcx + (o0.x - gcx) * k); o.y = r1(gcy + (o0.y - gcy) * k); o.w = r1(Math.max(1, o0.w * k));
          if (o0.h != null && o.kind !== "text") o.h = r1(Math.max(1, o0.h * k)); if (o0.size != null) o.size = r1(Math.max(1, o0.size * k)); if (o0.fh > 0) o.fh = r1(o0.fh * k); if (o0.thick > 0) o.thick = r1(Math.max(0.5, o0.thick * k)); if (o0.radius > 0) o.radius = r1(o0.radius * k); });
        live(); self.syncNums(); };
      gs.onchange = function(){ commit(); self.inspector(); self.olapUI(); }; }
    self.kidsUI();
    qa("[data-selblock]", box).forEach(function(x){ x.onclick = function(){ self.sel = x.getAttribute("data-selblock"); self.selUI(); self.inspector(); }; });
    /* ⧉ Duplicate: the copy lands 10 down and 10 right; ⧉ Duplicate in place: exactly on top, selected, ready to drag */
    function dup(off){ var c = JSON.parse(JSON.stringify(b)); c.id = uid(); delete c.grp; c.x += off; c.y += off; d.blocks.splice(d.blocks.indexOf(b) + 1, 0, c); self.sel = c.id; self.draw(); commit(); self.inspector(); if (!off) toast("Copy made on top of the original. Drag it to move it."); }
    $("l-dup").onclick = function(){ dup(10); };
    $("l-dupin").onclick = function(){ dup(0); };
    qa("[data-cap]", box).forEach(function(x){ x.onclick = function(){ b.cap = x.getAttribute("data-cap"); qa("[data-cap]", box).forEach(function(y){ y.setAttribute("aria-pressed", String(y === x)); }); live(); commit(); }; });
    qa("[data-arrow]", box).forEach(function(x){ x.onclick = function(){ var v = x.getAttribute("data-arrow"); if (v === "none") delete b.arrow; else b.arrow = v; qa("[data-arrow]", box).forEach(function(y){ y.setAttribute("aria-pressed", String(y === x)); }); live(); commit(); }; });
    $("l-fwd").onclick = function(){ var i = d.blocks.indexOf(b); if (i < d.blocks.length - 1){ d.blocks.splice(i, 1); d.blocks.splice(i + 1, 0, b); self.draw(); commit(); self.inspector(); } };
    $("l-back").onclick = function(){ var i = d.blocks.indexOf(b); if (i > 0){ d.blocks.splice(i, 1); d.blocks.splice(i - 1, 0, b); self.draw(); commit(); self.inspector(); } };
    if (b.kind === "text"){
      $("l-text").oninput = function(){ b.text = this.value; live(); clearTimeout(self.tt); self.tt = setTimeout(function(){ commit(); }, 600); };
      $("l-text").onblur = function(){ commit(); self.softSync(); };
      $("l-font").value = b.font; $("l-font").onchange = function(){ b.font = this.value; b.weight = fw(b.font, b.weight); needFonts([[b.font, b.weight]]).then(live); live(); commit(); self.inspector(); };
      rng("l-size", "size", function(v){ return v + " " + unitOf(); }); rng("l-lh", "lh", function(v){ return v.toFixed(2); }); rng("l-track", "track");
      var wv = $("l-weight"); wv.oninput = function(){ b.weight = +wv.value; wv.nextElementSibling.textContent = wv.value; needFonts([[b.font, b.weight]]).then(live); live(); }; wv.onchange = commit;
      qa("[data-al]", box).forEach(function(x){ x.onclick = function(){ b.align = x.getAttribute("data-al"); qa("[data-al]", box).forEach(function(y){ y.setAttribute("aria-pressed", String(y === x)); }); live(); commit(); }; });
      $("l-caps").onchange = function(){ b.caps = this.checked; live(); commit(); };
      $("l-ital").onchange = function(){ if (this.checked) b.italic = true; else delete b.italic; needFonts([[b.font, b.weight, !!b.italic]]).then(live); live(); commit(); };
      $("l-bold1").onchange = function(){ if (this.checked) b.bold1 = true; else delete b.bold1; needFonts(self.fontList()).then(live); live(); commit(); };
      $("l-hyph").onchange = function(){ if (this.checked) b.hyph = true; else delete b.hyph; live(); commit(); };
      colorBind("tc", function(v){ b.color = v; });
    } else if (b.kind === "image"){
      qa("[data-pat]", box).forEach(function(x){ x.onclick = function(){ var q = (b.src || "").split(":"); b.src = "gen:" + x.getAttribute("data-pat") + ":" + (q[0] === "gen" ? q[2] || 1 : 1); if (!b.pal) b.pal = patPal(b.pcol || "mine", b.pcA, b.pcB); live(); commit(); self.inspector(); }; });
      $("l-reseed").onclick = function(){ var q = (b.src || "gen:sunrise:1").split(":"); if (q[0] !== "gen") q = ["gen", "blobs", "1"]; b.src = "gen:" + q[1] + ":" + Math.floor(Math.random() * 9999); live(); commit(); };
      qa("[data-pcol]", box).forEach(function(x){ x.onclick = function(){ var m = x.getAttribute("data-pcol");
        if (m === "custom" && !(normHex(b.pcA) && normHex(b.pcB))){ var p0 = b.pal && b.pal.length ? b.pal : sharedPalette(); b.pcA = normHex(p0[p0.length - 1]) || "#1d3b3a"; b.pcB = normHex(p0[0]) || "#f3e2c7"; if (b.pcA === b.pcB) b.pcB = "#ffffff"; }
        b.pcol = m; b.pal = patPal(m, b.pcA, b.pcB); if (!/^gen:/.test(b.src || "")) b.src = "gen:stripes:3";
        live(); commit(); self.inspector(); toast(m === "gray" ? "Pattern in grays only" : m === "custom" ? "Pattern in your two colors" : "Pattern in My palette"); }; });
      qa("[data-pcc], [data-pcx]", box).forEach(function(i){ var k = i.getAttribute("data-pcc") || i.getAttribute("data-pcx"), lab = i.closest(".dl-pci");
        function apply(v, done){ v = normHex(v); if (!v) return false; b[k] = v; b.pal = patPal("custom", b.pcA, b.pcB); var c = lab.querySelector("[data-pcc]"), t = lab.querySelector("[data-pcx]"); if (c !== i) c.value = v; if (t !== i) t.value = v.toUpperCase(); live(); if (done) commit(); return true; }
        if (i.type === "color"){ i.oninput = function(){ apply(i.value, false); }; i.onchange = function(){ apply(i.value, true); }; }
        else { i.oninput = function(){ if (/^#?[0-9a-f]{6}$/i.test(i.value.trim())) apply(i.value.trim(), false); }; i.onchange = function(){ if (!apply(i.value.trim(), true)){ toast("Type a color code like #5A3A22"); i.value = (normHex(b[k]) || "").toUpperCase(); } }; i.onkeydown = function(e){ if (e.key === "Enter"){ e.preventDefault(); i.onchange(); } }; }
      });
      $("l-file2").onchange = function(){ var f = this.files && this.files[0]; if (f) self.addPhoto(f, b.id); this.value = ""; };
      if ($("l-crop")){
        qa("[data-pfit]", box).forEach(function(x){ x.onclick = function(){ var m = x.getAttribute("data-pfit"); if (m === "fit"){ b.pfit = "fit"; delete b.pz; delete b.px; delete b.py; } else delete b.pfit; live(); commit(); self.inspector(); }; });
        var pz = $("l-pz"); pz.oninput = function(){ var v = +pz.value / 100; if (v > 1) b.pz = v; else delete b.pz; pz.nextElementSibling.textContent = pz.value + "%"; live(); }; pz.onchange = function(){ commit(); };
        ["px", "py"].forEach(function(k){ var el = $("l-" + k); el.oninput = function(){ b[k] = +el.value; el.nextElementSibling.textContent = el.value; live(); }; el.onchange = function(){ commit(); }; });
        $("l-pan").onclick = function(){ self.panPhoto = !self.panPhoto; self.inspector(); toast(self.panPhoto ? "Drag the photo to choose what shows in its frame" : "Dragging moves the whole block again"); };
        $("l-pcrop").onclick = function(){ resetCrop(b); live(); commit(); self.inspector(); toast("The crop is reset. The photo fills its frame and is centered."); };
      }
      rng("l-rad", "radius");
    } else if (b.kind === "icon"){
      qa("[data-icon]", box).forEach(function(x){ x.onclick = function(){ b.icon = x.getAttribute("data-icon"); qa("[data-icon]", box).forEach(function(y){ y.setAttribute("aria-pressed", String(y === x)); }); var cr = $("l-caprow"); if (cr) cr.hidden = !hasStrokes(b.icon); live(); commit(); self.softSync(); }; });
      var isz = $("l-isize"); isz.oninput = function(){ var v = +isz.value, cx = b.x + b.w / 2, cy = b.y + b.h / 2; if (b.free){ b.h = r1(b.h * v / Math.max(1, b.w)); b.w = v; } else b.w = b.h = v; b.x = r1(cx - v / 2); b.y = r1(cy - v / 2); isz.nextElementSibling.textContent = v + " " + unitOf(); live(); self.syncNums(); }; isz.onchange = function(){ commit(); self.olapUI(); };
      colorBind("fc", function(v){ b.fill = v; });
      $("l-keep").onchange = function(){ if (this.checked){ var cy = b.y + b.h / 2; delete b.free; b.h = b.w; b.y = r1(cy - b.h / 2); } else b.free = true; live(); self.selUI(); commit(); self.inspector(); };
    } else {
      qa("[data-shape]", box).forEach(function(x){ x.onclick = function(){ self.setShape(b, x.getAttribute("data-shape")); }; });
      qa("[data-fillmode]", box).forEach(function(x){ x.onclick = function(){ var m = x.getAttribute("data-fillmode"); if ((b.shape === "arc" ? "none" : "solid") === m) delete b.fillmode; else b.fillmode = m; if (m === "none" && !(b.thick > 0)) b.thick = Math.max(2, Math.round(Math.min(d.w, d.h) * 0.008)); live(); commit(); self.inspector(); }; });
      colorBind("fc", function(v){ b.fill = v; });
      rng("l-rad", "radius");
      /* a line: its thickness is the short side of its box, its length the long side; both keep the line's center */
      var th = $("l-thick"); if (th){ th.oninput = function(){ var t = +th.value; if (b.shape !== "line") b.thick = t; else { if (b.w >= b.h){ b.y = r1(b.y + b.h / 2 - t / 2); b.h = t; } else { b.x = r1(b.x + b.w / 2 - t / 2); b.w = t; } } th.nextElementSibling.textContent = t + " " + unitOf(); live(); self.syncNums(); self.selUI(); }; th.onchange = function(){ commit(); }; }
      var ln = $("l-len"); if (ln){ ln.oninput = function(){ var L = +ln.value; if (b.w >= b.h){ b.x = r1(b.x + b.w / 2 - L / 2); b.w = L; } else { b.y = r1(b.y + b.h / 2 - L / 2); b.h = L; } ln.nextElementSibling.textContent = L + " " + unitOf(); live(); self.syncNums(); self.selUI(); }; ln.onchange = function(){ commit(); }; }
      qa("[data-ldir]", box).forEach(function(x){ x.onclick = function(){ var up = x.getAttribute("data-ldir") === "up"; if (up !== (b.w < b.h)){ var cx = b.x + b.w / 2, cy = b.y + b.h / 2, w = b.w; b.w = b.h; b.h = w; b.x = r1(cx - b.w / 2); b.y = r1(cy - b.h / 2); } live(); commit(); self.inspector(); }; });
    }
    rng("l-op", "opacity", function(v){ self.hideUI(); return Math.round(v * 100) + "%"; });
    var rt = $("l-rot"); rt.oninput = function(){ var a = snapAngle(+rt.value, 1); if (a) b.rot = a; else delete b.rot; self.rotUI(); live(); self.selUI(); }; rt.onchange = function(){ commit(); };
    /* typed numbers. A shape's words (a button's label, a bar's title) move with it, exactly as when it is dragged.
       A text block's Height fixes its box (fh); Auto height lets the words set it again. */
    qa("[data-num]", box).forEach(function(i){ i.onchange = function(){ var v = parseFloat(i.value); if (isNaN(v)) return; var k = i.getAttribute("data-num");
      if (k === "rot"){ v = snapAngle(v, 1); if (v) b.rot = v; else delete b.rot; }
      else if (k === "x" || k === "y"){ var dv = v - b[k]; movers(b).forEach(function(t){ t[k] = r1(t[k] + dv); }); b[k] = v; }
      else if (k === "h" && b.kind === "text"){ b.fh = Math.max(4, v); b.h = b.fh; var ha = $("l-hauto"); if (ha) ha.checked = false; }
      else b[k] = (k === "w" || k === "h") ? Math.max(b.kind === "shape" && b.shape === "line" ? 1 : 4, v) : v;
      if (b.kind === "icon" && k === "w" && !b.free) b.h = b[k]; live(); self.selUI(); commit(); self.softSync(); }; });
    var hau = $("l-hauto"); if (hau) hau.onchange = function(){ if (this.checked) delete b.fh; else b.fh = Math.ceil(bh(b)); live(); self.selUI(); commit(); self.softSync(); };
    $("l-room").onclick = function(){ self.makeRoom(b); };
  }
  $("l-fmt").onchange = function(){ self.setFormat(this.value); };
  colorBind("bgc", function(v){ d.bg = v; $("l-page").style.setProperty("--pbg", v); });
  qa("[data-grid]", box).forEach(function(i){ i.oninput = function(){ d.grid[i.getAttribute("data-grid")] = +i.value; i.nextElementSibling.textContent = i.value + (i.getAttribute("data-u") || ""); self.overlay(); }; i.onchange = commit; });
  /* 👁 Hide (in the block's buttons and on each layer): on hides the block, off shows it again (at 100% if its Opacity was 0%) */
  qa("[data-hide], #l-hide", box).forEach(function(x){ x.onclick = function(){ var hb = self.find(x.getAttribute("data-hide") || self.sel); if (!hb) return; var was = gone(hb);
    if (was){ delete hb.hide; if (hb.opacity != null && +hb.opacity <= 0) delete hb.opacity; } else hb.hide = true;
    self.draw(); commit(); self.inspector(); var nb = $("l-insp").querySelector(x.id === "l-hide" ? "#l-hide" : '[data-hide="' + hb.id + '"]'); if (nb) try { nb.focus({preventScroll:true}); } catch(e){ nb.focus(); }
    toast(was ? "Shown again" : "Hidden. It stays in Layers: tap Hide there to show it again."); }; });
  qa("[data-layer]", box).forEach(function(x){ x.onclick = function(){ var id = x.getAttribute("data-layer"); self.sel = id; self.selUI(); self.inspector(); var nb = $("l-insp").querySelector('[data-layer="' + id + '"]'); if (nb) try { nb.focus({preventScroll:true}); } catch(e){ nb.focus(); } self.tapHint(); }; });
};
/* the PNG (and thumbnails, and the before/after): the document drawn by the same renderer */
Layout.card = function(st, scale, fitW, aspect){
  var d = st.doc, s = fitW ? fitW / d.w * (scale || 1) : (scale || 1), W = d.w * s, H = aspect ? fitW * aspect * (scale || 1) : d.h * s;
  if (aspect){ var k = Math.min(W / d.w, H / d.h); s = k; }
  var c = mkCanvas(fitW && aspect ? fitW * (scale || 1) : W, H), x = c.getContext("2d");
  if (aspect){ x.fillStyle = "#d9d2c5"; x.fillRect(0, 0, c.width, c.height); x.translate((c.width - d.w * s) / 2, (c.height - d.h * s) / 2); }
  drawDoc(x, d, s); return c;
};
var Poster = Object.create(Layout); Poster.id = "poster"; Poster.poster = true;
Layout.poster = false;

var STUDIO = {color:Color, type:Type, layout:Layout, poster:Poster};
DL.state = function(){ return ST; }; DL.studio = function(){ return CUR; }; DL.tool = function(){ return TOOL; };

/* =====================================================================
   START
   ===================================================================== */
document.addEventListener("keydown", function(e){
  if (!(e.ctrlKey || e.metaKey) || e.altKey) return; var k = (e.key || "").toLowerCase(), t = e.target, tag = t && t.tagName;
  if (tag === "INPUT" && /^(text|number|search)$/.test(t.type) || tag === "TEXTAREA") return;
  if (k === "z" && !e.shiftKey){ e.preventDefault(); undo(); } else if ((k === "z" && e.shiftKey) || k === "y"){ e.preventDefault(); redo(); }
});
/* Escape closes the panel the keyboard is in (help, Add a color, Compare two versions, Start from a saved version…) and
   puts the keyboard back on the button that opened it. The name field after ☆ Save handles its own Escape. */
document.addEventListener("keydown", function(e){
  if (e.key !== "Escape" || e.defaultPrevented) return; var a = document.activeElement;
  function inside(id){ var el = $(id); return el && !el.hidden && a && el.contains(a) ? el : null; }
  function back(id){ var el = $(id); if (el) try { el.focus({preventScroll:true}); } catch(x){} }
  var hp = $("dl-help");
  if (hp && hp.open && a && hp.contains(a)){ e.preventDefault(); hp.open = false; back("dl-helpbtn"); return; }
  if (inside("c-addf")){ e.preventDefault(); $("c-addx").click(); back("c-add"); return; }
  if (inside("dl-vcmp")){ e.preventDefault(); var s2 = VCMP && (document.querySelector('[data-vcmp="' + VCMP[1] + '"]') || document.querySelector('[data-vcmp="' + VCMP[0] + '"]')); vcmpClose(); if (s2) try { s2.focus({preventScroll:true}); } catch(x){} return; }
  if (inside("dl-fromgo")){ e.preventDefault(); $("dl-fromno").click(); back("dl-fromsel"); return; }
});
window.addEventListener("hashchange", function(){ lsFlush(); if (ST) saveNow(); render(); });
window.addEventListener("pagehide", function(){ lsFlush(); if (ST) saveNow(); });
/* the sticky toolbar never covers "Compare two versions" or the before/after wipe: while an open compare panel reaches the
   band where the toolbar sticks, the toolbar lets go and scrolls away with the page (it sticks again once the panel is past) */
function barGuard(){
  var b = document.querySelector(".dl-bar"); if (!b) return;
  if (!b.classList.contains("dl-unstuck")) b._top = parseFloat(getComputedStyle(b).top) || 0;
  var top = b._top || 0, band = top + b.offsetHeight + 8, hit = false;
  qa(".dl-cmpc").forEach(function(p){ if (p.hidden) return; var r = p.getBoundingClientRect(); if (r.height && r.top < band && r.bottom > top - 8) hit = true; });
  b.classList.toggle("dl-unstuck", hit);
}
var guardF = 0; function guardSoon(){ if (!guardF) guardF = requestAnimationFrame(function(){ guardF = 0; barGuard(); }); }
window.addEventListener("scroll", guardSoon, {passive:true}); window.addEventListener("resize", guardSoon);
if (typeof MutationObserver === "function") new MutationObserver(guardSoon).observe(document.documentElement, {subtree:true, childList:true, attributes:true, attributeFilter:["hidden"]});
DL.barGuard = barGuard;
DL.start = function(){
  ICA.base = "../"; document.documentElement.classList.add("dl-body");
  bar = ICA.topbar("Design Lab"); app = document.getElementById("app");
  return dbOpen().then(render);
};
})();

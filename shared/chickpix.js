/* IT CHICK Academy · shared pixel art for the chick's world (ChickPix).
   Factored out of shared/intro.js ("The way to school") so the intro and the Chick Code lab (shared/chickcode.js) draw
   with the same palette, sprites and tiles: a 160 x 120 canvas of 8 x 6 tiles, 20 px each, everything drawn in code.
   Use: ChickPix.use(ctx, map) once per canvas / map, then call the painters (grass, pathTile, bush, tree, pond...). */
(function(){
"use strict";
var W = 160, H = 120, T = 20;
var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
var C = {K:"#3b2419", F:"#8c5c3e", Y:"#ffd65c", y:"#ecaa3e", O:"#f28434", P:"#f6968c", W:"#fffcf0",
  g1:"#a9d18e", g2:"#9fca85", gd:"#7fb26c", gl:"#c6e4ab",
  p1:"#f0e2c4", pe:"#dcc59c", pd:"#c4a77c", pl:"#fff6e0",
  bd:"#3f7a46", bm:"#5e9e58", bl:"#86c072", bs:"#b9e19c", trunk:"#8c5c3e",
  wd:"#5b93c6", wm:"#86b9e0", wl:"#cfe7f7",
  wall:"#f8edd8", wall2:"#ead8b8", roof:"#7a3f2c", roof2:"#94523a", roof3:"#5e2f21", win:"#9cc0d8", win2:"#cfe3ef", door:"#8c5c3e", door2:"#6e4630", pot:"#d9644a",
  fp:"#f6968c", fl:"#c0a8cc", fw:"#fffcf0", fc:"#ffd65c",
  H:"#4a2e24", h:"#6b4535", S:"#f8dcc8", s:"#ecbfa6", E:"#2b1a12", Cr:"#f6ead2", c:"#e2cfae", V:"#3e2a22", v:"#5a3e32", T:"#8a5a3c", t:"#6e4630", L:"#4a2e24", B:"#5a3328", b:"#7a4a3a", M:"#d9a640"};

/* ---------- sprites (strings, one character per pixel) ---------- */
var CHICK = [
"........KK.K........",
".......KYYKYK.......",
"........KYYK........",
"......KKKYYKKK......",
"....KKYYYYYYYYKK....",
"...KYYYYYYYYYYYYK...",
"..KYYYYYYYYYYYYYYK..",
"..KYYFFFYYYYFFFYYK..",
".KYYFWKYFFFFWKYFYYK.",
".KYYFYKYFYYFYKYFYYK.",
".KPYYFFFYOOYFFFYYPK.",
"KYKYYYYYYOOYYYYYYKYK",
".KYKYYYYYYYYYYYYYKYK",
"..KKYYYYYYYYYYYYKK..",
"..KYYYYYYYYYYYYYYK..",
"..KyYYYYYYYYYYYYyK..",
"...KyYYYYYYYYYYyK...",
"....KyyYYYYYYyyK....",
".....KKKKKKKKKK.....",
"......KOK..KOK......"];
/* Mugi, standing: dark hair, round glasses, cream shirt, dark knit vest, wide brown trousers, mustard socks, loafers. Single-letter palette keys; "Cr" is written as "C" here. Shoulder-length hair; no bag (brown on brown did not read). */
var MUGI = [
".......KKKKKK.......",
".....KKHHHHHHKK.....",
"....KHHhhHHHHHHK....",
"...KHHhHHHHHHHHHK...",
"...KHHHHHHHHHHHHK...",
"..KHHHHHHHHHHHHHHK..",
"..KHHHSHHHHSSHHHHK..",
"..KHHSSSSSSSSSSHHK..",
"..KHSFFFSSSSFFFSHK..",
"..KHFSESFFFFSESFHK..",
"..KHFSESFSSFSESFHK..",
"..KHSFFFSSSSFFFSHK..",
"..KHHPSSSssSSSPHHK..",
"..KHHHSSSSSSSSHHHK..",
".KHHHHKSSSSSSKHHHHK.",
".KHHHKCCWCCWCCKHHHK.",
"..KHKCCVVVVVVCCKHK..",
"...KCCVVvVVvVVCCK...",
"...KCCVVVVVVVVCCK...",
"...KSCVVVVVVVVCSK...",
"....KcVVVVVVVVcK....",
"....KTTTTTTTTTTK....",
"....KTTTTTTTTTTK....",
"....KTTTTtTTTTTK....",
"...KTTTTTtTTTTTTK...",
"...KTTTTKtKTTTTTK...",
"..KTTTTTK.KTTTTTTK..",
"..KTTTTTK.KTTTTTTK..",
"..KKKKKKK.KKKKKKKK..",
"....KMMK...KMMK.....",
"...KLLLLK.KLLLLK....",
"...KKKKKK.KKKKKK...."];
function variant(base, edits){ var g = base.slice(); edits.forEach(function(e){ var r = g[e[0]].split(""); for (var i = 0; i < e[2].length; i++) if (e[2][i] !== "_") r[e[1] + i] = e[2][i]; g[e[0]] = r.join(""); }); return g; }
var CHICK_STEP = variant(CHICK, [[19, 6, "..KOK.KOK..."]]);
var CHICK_HAPPY = variant(CHICK, [[8, 5, "WKY"], [9, 5, "KYK"], [8, 12, "WKY"], [9, 12, "KYK"]]);
var CHICK_WINGS = variant(CHICK_HAPPY, [[9, 0, "K"], [10, 0, "KY"], [9, 19, "K"], [10, 18, "YK"], [11, 0, ".K"], [11, 18, "K."]]);
var CHICK_BONK = variant(CHICK, [[8, 5, "YKY"], [9, 5, "KYK"], [8, 12, "YKY"], [9, 12, "KYK"]]);

function sprite(rows){
  var c = document.createElement("canvas"); c.width = rows[0].length; c.height = rows.length; var x = c.getContext("2d");
  rows.forEach(function(r, j){ for (var i = 0; i < r.length; i++){ var k = r[i]; if (k === ".") continue; var col = k === "C" ? C.Cr : C[k]; if (!col) continue; x.fillStyle = col; x.fillRect(i, j, 1, 1); } });
  return c;
}
var SP = {};
function sprites(){
  if (SP.chick) return;
  SP.chick = sprite(CHICK); SP.step = sprite(CHICK_STEP); SP.happy = sprite(CHICK_HAPPY); SP.wings = sprite(CHICK_WINGS); SP.bonk = sprite(CHICK_BONK);
  SP.mugi = sprite(MUGI);
}

/* ---------- tiles, drawn with a tiny pixel pen ---------- */
var g, lvlRef = {map: []};
function px(x, y, w, h, c){ g.fillStyle = c; g.fillRect(x, y, w || 1, h || 1); }
function inE(x, y, rx, ry){ return (x*x)/(rx*rx) + (y*y)/(ry*ry) <= 1.02; }
function blob(cx, cy, rx, ry, fill, line){
  for (var y = -ry; y <= ry; y++) for (var x = -rx; x <= rx; x++){
    if (!inE(x, y, rx, ry)) continue;
    var edge = !inE(x+1, y, rx, ry) || !inE(x-1, y, rx, ry) || !inE(x, y+1, rx, ry) || !inE(x, y-1, rx, ry);
    px(cx + x, cy + y, 1, 1, edge && line ? line : fill);
  }
}
function shadow(cx, cy, rx, ry){ g.globalAlpha = .22; blob(cx, cy, rx, ry, C.K); g.globalAlpha = 1; }
function hash(a, b){ var h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function grass(X, Y, s){
  px(X, Y, T, T, C.g1);
  for (var by = 0; by < T; by += 4) for (var bx = 0; bx < T; bx += 4) if (hash(X + bx + s, Y + by) < .32) px(X + bx, Y + by, 4, 4, C.g2);
  for (var i = 0; i < 3; i++){ var a = 2 + Math.floor(hash(X + i, Y + s) * 15), b = 3 + Math.floor(hash(Y + i * 3, X + s) * 14);
    px(X + a, Y + b, 1, 1, C.gd); px(X + a + 2, Y + b, 1, 1, C.gd); px(X + a + 1, Y + b + 1, 1, 1, C.gd); px(X + a + 1, Y + b - 1, 1, 1, C.gl); }
}
function pathTile(X, Y, s, open){   // open = [up, right, down, left]: true where the next tile is also path
  px(X, Y, T, T, C.p1);
  for (var i = 0; i < 3; i++){ var a = 3 + Math.floor(hash(X + i * 5, Y + s) * 13), b = 3 + Math.floor(hash(Y + i * 7, X) * 13); px(X + a, Y + b, 2, 1, C.pl); px(X + a + 1, Y + b + 1, 1, 1, C.pe); }
  var e = [[X, Y, T, 2, X, Y, 1, 0], [X + T - 2, Y, 2, T, X + T - 1, Y, 0, 1], [X, Y + T - 2, T, 2, X, Y + T - 1, 1, 0], [X, Y, 2, T, X, Y, 0, 1]];
  for (var k = 0; k < 4; k++){
    if (open[k]) continue; var q = e[k];
    px(q[0], q[1], q[2], q[3], C.pe); px(q[4], q[5], q[6] ? T : 1, q[7] ? T : 1, C.pd);
    for (var j = 2; j < T - 2; j += 4){ var off = Math.floor(hash(X + j, Y + k) * 2); if (q[6]) px(X + j + off, q[5] + (k === 0 ? 1 : -1) * 0, 2, 1, C.g1); else px(q[4] + (k === 3 ? 0 : 0), Y + j + off, 1, 2, C.g1); }
  }
  // rounded outside corners
  if (!open[0] && !open[3]){ px(X, Y, 3, 1, C.g1); px(X, Y + 1, 1, 2, C.g1); px(X + 1, Y + 1, 1, 1, C.pd); }
  if (!open[0] && !open[1]){ px(X + T - 3, Y, 3, 1, C.g1); px(X + T - 1, Y + 1, 1, 2, C.g1); px(X + T - 2, Y + 1, 1, 1, C.pd); }
  if (!open[2] && !open[3]){ px(X, Y + T - 1, 3, 1, C.g1); px(X, Y + T - 3, 1, 2, C.g1); px(X + 1, Y + T - 2, 1, 1, C.pd); }
  if (!open[2] && !open[1]){ px(X + T - 3, Y + T - 1, 3, 1, C.g1); px(X + T - 1, Y + T - 3, 1, 2, C.g1); px(X + T - 2, Y + T - 2, 1, 1, C.pd); }
}
function bush(X, Y){
  shadow(X + 10, Y + 16, 8, 2);
  blob(X + 10, Y + 11, 8, 6, C.bd, C.K); blob(X + 9, Y + 10, 6, 4, C.bm); blob(X + 7, Y + 8, 3, 2, C.bl);
  px(X + 6, Y + 7, 1, 1, C.bs); px(X + 12, Y + 9, 1, 1, C.bl); px(X + 14, Y + 11, 1, 1, C.bm); px(X + 4, Y + 12, 1, 1, C.bm);
}
function tree(X, Y){
  shadow(X + 10, Y + 18, 7, 2);
  px(X + 8, Y + 12, 4, 7, C.trunk); px(X + 8, Y + 12, 1, 7, C.K); px(X + 11, Y + 12, 1, 7, C.K); px(X + 9, Y + 13, 1, 4, "#a8744f");
  blob(X + 10, Y + 8, 9, 7, C.bd, C.K); blob(X + 9, Y + 7, 7, 5, C.bm); blob(X + 7, Y + 5, 4, 3, C.bl); px(X + 5, Y + 4, 2, 1, C.bs); px(X + 13, Y + 9, 1, 1, C.bl);
}
function flowers(X, Y, s){
  grass(X, Y, s);
  [[4, 5, C.fp], [13, 3, C.fl], [9, 12, C.fw], [15, 14, C.fp]].forEach(function(f){
    var x = X + f[0], y = Y + f[1]; px(x, y + 3, 1, 2, C.bd); px(x - 1, y + 1, 3, 1, f[2]); px(x, y, 1, 3, f[2]); px(x, y + 1, 1, 1, C.fc);
  });
}
function puddle(X, Y, s, open, t){
  pathTile(X, Y, s, open);
  blob(X + 10, Y + 11, 8, 5, C.wm, C.K); blob(X + 10, Y + 12, 6, 3, C.wd);
  px(X + 5, Y + 9, 4, 1, C.wl); px(X + 7, Y + 10, 2, 1, C.wl); px(X + 12, Y + 14, 3, 1, C.wl);
  if (!RM && Math.floor(t / 700) % 3 === 0) px(X + 14, Y + 9, 1, 1, C.W);
}
/* one irregular puddle over every "p" tile, drawn once per map as metaballs: each tile adds a soft blob, and wherever the
   blobs add up past 1 is water. That gives one organic shape with a single outline, deeper water in the middle, and glints. */
var pondCache = {};
function pond(t){
  var key = lvlRef.map.join("");
  if (!(key in pondCache)){
    var balls = [];
    lvlRef.map.forEach(function(r, y){ for (var x = 0; x < r.length; x++) if (r[x] === "p"){
      balls.push([x * T + 10 + (hash(x, y) - .5) * 3, y * T + 10 + (hash(y, x) - .5) * 2, 7.5 + hash(x + 7, y) * 1.5]);
      if (r[x + 1] === "p") balls.push([x * T + 20, y * T + 10 + (hash(x, y + 9) - .5) * 3, 6.5]);                         // smooth the join to the right
      if (lvlRef.map[y + 1] && lvlRef.map[y + 1][x] === "p") balls.push([x * T + 10 + (hash(x + 9, y) - .5) * 3, y * T + 20, 6.5]);   // and below
    } });
    if (!balls.length){ pondCache[key] = null; return; }
    var field = function(x, y){ var f = 0; balls.forEach(function(b){ var dx = (x - b[0]) / 1.15, dy = y - b[1]; f += b[2] * b[2] / (dx * dx + dy * dy + 1); }); return f; };
    var c = document.createElement("canvas"); c.width = W; c.height = H; var q = c.getContext("2d"), inside = function(x, y){ return field(x, y) > 1.15; };
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++){
      if (!inside(x, y)) continue;
      var edge = !inside(x + 1, y) || !inside(x - 1, y) || !inside(x, y + 1) || !inside(x, y - 1), f = field(x, y);
      q.fillStyle = edge ? C.K : f > 2.6 ? C.wd : f > 1.6 && !inside(x, y - 2) ? C.wl : C.wm; q.fillRect(x, y, 1, 1);
    }
    balls.forEach(function(b){ q.fillStyle = C.wl; q.fillRect(Math.round(b[0]) - 5, Math.round(b[1]) - 3, 4, 1); });
    pondCache[key] = {c:c, balls:balls};
  }
  var P = pondCache[key]; if (!P) return;
  g.drawImage(P.c, 0, 0);
  if (!RM) P.balls.forEach(function(b, i){ if (Math.floor(t / 650 + i * 1.7) % 4 === 0) px(Math.round(b[0]) + 4, Math.round(b[1]) - 1, 1, 1, C.W); });
}
function building(X, Y, w, h){   // the Academy: cream walls, tiled roof, a < > sign with the chick, windows, door, two potted plants
  var wy = Y + 9;
  px(X, wy, w, h - 9, C.wall);
  for (var r = wy + 4; r < Y + h - 3; r += 5) for (var c = X + 1 + ((r / 5) % 2) * 4; c < X + w - 2; c += 9) px(c, r, 4, 1, C.wall2);
  px(X, Y + h - 3, w, 3, C.wall2); px(X, wy, 1, h - 9, C.K); px(X + w - 1, wy, 1, h - 9, C.K); px(X, Y + h - 1, w, 1, C.K);
  for (var i = 0; i < 10; i++){ var rx = X - 3 + i, rw = w + 6 - i * 2; px(rx, wy - i, rw, 1, i % 3 === 0 ? C.roof3 : i % 3 === 1 ? C.roof : C.roof2); px(rx, wy - i, 1, 1, C.K); px(rx + rw - 1, wy - i, 1, 1, C.K); }
  px(X - 3, wy, w + 6, 1, C.K); px(X + 7, Y - 1, w - 14, 1, C.K);
  var sx = X + w / 2 - 10, sy = wy + 2;
  px(sx, sy, 20, 9, C.W); px(sx, sy, 20, 1, C.K); px(sx, sy + 8, 20, 1, C.K); px(sx, sy, 1, 9, C.K); px(sx + 19, sy, 1, 9, C.K);
  [[3, 4], [4, 3], [4, 5], [5, 2], [5, 6]].forEach(function(p){ px(sx + p[0], sy + p[1], 1, 1, C.F); });
  [[16, 4], [15, 3], [15, 5], [14, 2], [14, 6]].forEach(function(p){ px(sx + p[0], sy + p[1], 1, 1, C.F); });
  px(sx + 8, sy + 2, 4, 5, C.Y); px(sx + 8, sy + 3, 1, 1, C.K); px(sx + 11, sy + 3, 1, 1, C.K); px(sx + 9, sy + 4, 2, 1, C.O); px(sx + 9, sy + 1, 1, 1, C.Y);
  for (var k = 0; k < 2; k++){ var wx = X + 5 + k * (w - 16);
    px(wx, wy + 13, 6, 7, C.win); px(wx + 1, wy + 14, 2, 2, C.win2); px(wx, wy + 13, 6, 1, C.K); px(wx, wy + 19, 6, 1, C.K); px(wx, wy + 13, 1, 7, C.K); px(wx + 5, wy + 13, 1, 7, C.K); px(wx + 3, wy + 14, 1, 5, C.K); px(wx - 1, wy + 20, 8, 1, C.wall2); }
  var dx = X + w / 2 - 5; px(dx, Y + h - 13, 10, 12, C.door); px(dx + 5, Y + h - 12, 1, 11, C.door2); px(dx, Y + h - 13, 10, 1, C.K); px(dx, Y + h - 13, 1, 12, C.K); px(dx + 9, Y + h - 13, 1, 12, C.K); px(dx + 3, Y + h - 7, 1, 1, C.Y); px(dx + 6, Y + h - 7, 1, 1, C.Y);
  [dx - 6, dx + 12].forEach(function(px0){ px(px0, Y + h - 5, 4, 4, C.pot); px(px0, Y + h - 5, 4, 1, C.K); blob(px0 + 2, Y + h - 8, 3, 3, C.bm, C.K); px(px0 + 1, Y + h - 9, 1, 1, C.bl); });
}
function goal(X, Y, t){
  var on = RM || Math.floor(t / 300) % 2;
  px(X + 9, Y + 3, 2, 14, on ? C.W : C.Y); px(X + 3, Y + 9, 14, 2, on ? C.W : C.Y); px(X + 7, Y + 7, 6, 6, C.Y); px(X + 8, Y + 8, 4, 4, C.W);
  if (on){ px(X + 4, Y + 4, 1, 1, C.Y); px(X + 15, Y + 15, 1, 1, C.Y); } else { px(X + 15, Y + 4, 1, 1, C.Y); px(X + 4, Y + 15, 1, 1, C.Y); }
}

/* a barley grain lying on the path (Chick Code: things to pick up and count) */
function grain(X, Y, t){
  var b = RM ? 0 : (Math.floor(t / 450) % 2);
  shadow(X + 10, Y + 15, 3, 1);
  px(X + 8, Y + 7 - b, 4, 7, C.K); px(X + 7, Y + 9 - b, 6, 3, C.K);
  px(X + 9, Y + 8 - b, 2, 5, C.M); px(X + 8, Y + 10 - b, 4, 1, C.M); px(X + 9, Y + 8 - b, 1, 2, C.Y);
  px(X + 10, Y + 4 - b, 1, 3, C.K); px(X + 12, Y + 5 - b, 1, 2, C.K); px(X + 7, Y + 5 - b, 1, 2, C.K);
}
/* a wound ball of yarn (Dec 2026), for Coop Corners, the Dye Shed and the Arcade home: a round ball with a soft dark-brown
   outline, wound strands as bands in two crossing directions (a lighter and a darker shade of the yarn's color), a small
   highlight, and a short loose thread end at the bottom right. Two sizes: 12 x 12 (Coop Corners) and 10 x 10 (the Dye Shed).
   K outline, A the yarn color, L lighter strand, D darker strand, d shadow strand, H highlight, T the thread end. */
var YARN12 = ["...KKKKK....", "..KLDLLDK...", ".KLHDLDLAK..", "KLLLDADLALK.", "KDDDDADLAAK.", "KLLAAADLAAK.", "KDDDDDAAAdK.",
  "KLLLLLAdAdK.", ".KAAAAAAdK..", "..KLAddAKT..", "...KKKKK.T..", "..........TT"];
var YARN10 = ["..KKKKK...", ".KDLDLAK..", "KLHLDLADK.", "KLLLDLADK.", "KDDDADADK.", "KLLLDDAAK.", "KAAAAAddK.", ".KDDDAAKT.", "..KKKKK.T.", ".........T"];
var YK0 = "#5a3826", yarnC = {}, rgbQ = null;
function rgbOf(col){
  var m = /^#([0-9a-f]{6})$/i.exec(col);
  if (!m){ try { rgbQ = rgbQ || document.createElement("canvas").getContext("2d"); rgbQ.fillStyle = "#000"; rgbQ.fillStyle = col; m = /^#([0-9a-f]{6})$/i.exec(rgbQ.fillStyle); } catch(e){} }
  if (!m) return [128, 128, 128];
  var n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function mixTo(col, to, t){ var a = rgbOf(col); return "rgb(" + a.map(function(v, i){ return Math.round(v + (to[i] - v) * t); }).join(",") + ")"; }
/* yarn(color, 12 | 10, flat, outline): a cached sprite canvas. flat: one plain color (the Dye Shed's contrast rounds judge
   it as it is). outline: another outline color (the Dye Shed's dark brown, so the ball reads on its brown barn wall) */
function yarn(col, size, flat, outline){
  var rows = size === 10 ? YARN10 : YARN12, YK = outline || YK0, k = col + "|" + rows.length + (flat ? "f" : "") + YK;
  if (yarnC[k]) return yarnC[k];
  var dk = mixTo(col, [0, 0, 0], .3), pal = flat ? {K: YK, A: col, L: col, D: col, d: col, H: col, T: col} :
    {K: YK, A: col, L: mixTo(col, [255, 255, 255], .34), D: dk, d: mixTo(col, [0, 0, 0], .46), H: C.W, T: dk};
  var c = document.createElement("canvas"); c.width = rows[0].length; c.height = rows.length; var q = c.getContext("2d");
  rows.forEach(function(r, j){ for (var i = 0; i < r.length; i++){ var p = pal[r[i]]; if (!p) continue; q.fillStyle = p; q.fillRect(i, j, 1, 1); } });
  return (yarnC[k] = c);
}
window.ChickPix = {W: W, YARN12: YARN12, YARN10: YARN10, yarn: yarn, H: H, T: T, RM: RM, C: C, SP: SP, CHICK: CHICK, MUGI: MUGI, PATHS: null,
  use: function(ctx, map){ g = ctx; if (map) lvlRef = {map: map}; }, setMap: function(map){ lvlRef = {map: map}; },
  sprite: sprite, sprites: function(){ sprites(); return SP; }, variant: variant,
  px: px, blob: blob, shadow: shadow, hash: hash, grass: grass, pathTile: pathTile, bush: bush, tree: tree, flowers: flowers,
  puddle: puddle, pond: pond, building: building, goal: goal, grain: grain};
})();

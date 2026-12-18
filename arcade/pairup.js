/* IT CHICK Academy · Pair Up (Dec 2026 rebuild, owner): a retro matching game on the retro shell (arcade/retro.js).
   In the barn, six nest boxes carry a kanji and six eggs on the straw carry a reading. Tap a kanji, then its reading (or the
   other way round): the egg flies into the nest and a chick hatches. A wrong pair shakes. After each board a card lists the
   pairs with their meanings and waits for Next (the owner's pacing rule: nothing moves on by itself).
   Boards come from the Kanji Lab (shared/kanjilab.js + data/lab-kanji.js) through shared/jpgames.js (JG.board: no reading on a
   board also fits another kanji there). A wrong pair sends that kanji to the Kanji Lab, like the other Japanese games.
   Levels: N5 / N4 / N3 / My missed ones (the Arcade's shared Japanese level, arcade.jp.level).
   Modes: Normal (3 boards), Time Attack (90 s of play; the clock stops on the board card), Endless (3 eggs: a wrong pair
   cracks one; a board with no mistakes wins one back). Boards: pairs.relaxed (Normal, as before), pairs.timed (new: points;
   the old "pairs" board kept times and stays as it was), pairs.endless. */
(function(root){
"use strict";
var R = root.Retro, AFX = root.ArcadeFX, P = R.PAL, ICA = root.ICA, KL = root.KanjiLab, JG = root.JPGames;
var W = 160, H = 240;
var TUNE = {boards: 3, n: 6, clock: 90, lives: 3, maxLives: 5, flight: .32, pts: {right: 100, streak: 20, streakMax: 200, slip: 25}};
var MODES = [["relaxed", "Normal", "3 boards of 6 pairs. No clock. Each mistake costs 25 points."],
  ["timed", "Time Attack", "90 seconds. Clear as many boards as you can. The clock stops while you read each board's pairs."],
  ["endless", "Endless", "Boards keep coming. You have 3 eggs: a wrong pair cracks one. A board with no mistakes wins an egg back."]];
var BOARD = {relaxed: "pairs.relaxed", timed: "pairs.timed", endless: "pairs.endless"};
var LEVELS = [["N5", "N5"], ["N4", "N4"], ["N3", "N3"], ["missed", "My missed ones"]];
var RM = R.reduced();
/* the grid: nest boxes (kanji) on the top two rows, eggs (readings) on the bottom two */
var CW = 50, CX0 = 5, NY = [28, 80], NH = 48, EY = [140, 184], EH = 40;

var app, cv, scr, screen, g, live, loop, layer, noteEl, panelEl, startCard, SP = {};
var G = null, paused = false, state = "title", title = {t: 0}, AUTO = false, ready = false, loading = false;

function store(){ return ICA.load(); }
function jp(){ return JG.store(store()); }
function cfg(){ var a = store().arcade; a.pairsg = a.pairsg || {}; return a.pairsg; }
function modeOf(){ var m = (store().arcade.modes || {}).pairs; return BOARD[m] ? m : "relaxed"; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes.pairs = m; ICA.save(); }
function nMissed(){ return ready ? JG.pool("kanji", "missed", jp()).length : 0; }
function levelOf(){ var l = jp().level; if (l === "missed" && ready && nMissed() < 4) l = "N5"; return LEVELS.some(function(x){ return x[0] === l; }) ? l : "N5"; }
function setLevel(l){ var s = store(); JG.store(s).level = l; ICA.save(); }
function nameOf(list, v){ var r = list.filter(function(x){ return x[0] === v; })[0]; return r ? r[1] : ""; }
function crtOn(){ var c = cfg(); return c.crt == null ? !RM : !!c.crt; }
function esc(s){ return ICA.esc ? ICA.esc(s) : String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
function say(t){ if (!live) return; live.textContent = ""; setTimeout(function(){ live.textContent = t; }, 30); }
function txt(s, x, y, col, o){ return R.text(g, s, x, y, col, o); }
function meaning(it){ return String((it.m || [])[0] || ""); }

function loadData(then){
  if (ready){ if (then) then(); return; }
  if (root.KLAB){ KL.init(root.KLAB); ready = true; if (startCard) startCard.refresh(); if (then) then(); return; }
  if (loading) return; loading = true;
  var sc = document.createElement("script"); sc.src = "../data/lab-kanji.js?v=" + (ICA.version || "1");
  sc.onload = function(){ loading = false; KL.init(root.KLAB); ready = true; if (startCard) startCard.refresh(); panelTitle(); if (then) then(); };
  sc.onerror = function(){ loading = false; say("The kanji didn’t load. Check your connection and try again."); };
  document.head.appendChild(sc);
}

/* ---------- sprites ---------- */
function sprites(){
  var CP = root.ChickPix; if (!CP) return; var s = CP.sprites();
  SP.chick = s.chick; SP.happy = s.happy; SP.bonk = s.bonk; SP.wings = s.wings; SP.mugi = s.mugi;
}
function worn(spr, x, y){ var PZ = root.ICAPrizes; if (PZ && PZ.drawWorn) PZ.drawWorn(g, spr, x, y); else g.drawImage(spr, x, y); }
var PARTS = [], POPS = [];
function burst(x, y, n, cols){ if (RM) return; cols = cols || [P.gold, P.cream, P.pink, "#fffcf0"]; for (var i = 0; i < n; i++){ var a = Math.random() * Math.PI * 2, v = 25 + Math.random() * 50;
  PARTS.push({x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, life: .45 + Math.random() * .35, c: cols[i % cols.length]}); } if (PARTS.length > 160) PARTS.splice(0, PARTS.length - 160); }
function popup(x, y, t, col){ POPS.push({x: x, y: y, t: t, c: col || P.gold, life: 1}); if (POPS.length > 8) POPS.shift(); }

/* ---------- a game ---------- */
function newGame(mode){
  G = {mode: mode, level: levelOf(), pool: JG.pool("kanji", levelOf(), jp()), used: {}, b: 0, score: 0, streak: 0, best: 0, right: 0, slips: 0, lives: TUNE.lives,
    clock: TUNE.clock, log: [], missed: [], snaps: {}, sub: "ready", t: 0, board: null, sel: null, fly: null, shake: 0, end: "", boardSlips: 0, cd: 0};
  PARTS.length = 0; POPS.length = 0;
}
function countdown(){ if (!G || G.sub !== "ready" || G.t < .7) return 0; return Math.max(1, 3 - Math.floor((G.t - .7) / .9)); }
function cellX(i){ return CX0 + (i % 3) * CW; }
function nestXY(i){ return {x: cellX(i), y: NY[Math.floor(i / 3)]}; }
function eggXY(i){ return {x: cellX(i), y: EY[Math.floor(i / 3)]}; }
function shuffle(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* a new board: kanji not used yet in this game first (all of them once the level runs out) */
function nextBoard(){
  if (G.mode === "relaxed" && G.b >= TUNE.boards) return over("ALL CLEAR!");
  var fresh = G.pool.filter(function(it){ return !G.used[it.key]; });
  if (fresh.length < TUNE.n + 2){ G.used = {}; fresh = G.pool; }
  var pairs = JG.board(fresh, TUNE.n);
  if (pairs.length < 4) pairs = JG.board(G.pool, TUNE.n);
  pairs.forEach(function(p){ G.used[p.it.key] = 1; });
  var order = shuffle(pairs.map(function(p, i){ return i; }));
  G.board = {pairs: pairs.map(function(p, i){ return {it: p.it, r: p.r, nest: i, egg: order[i], done: false, hatchT: -1, slip: false}; })};
  G.b++; G.boardSlips = 0; G.sel = null; G.fly = null; G.sub = "play"; G.t = 0;
  renderTiles(); setNote(G.b === 1 ? "Tap a kanji, then its reading." : "Board " + G.b + (G.mode === "relaxed" ? " of " + TUNE.boards : "") + ". Tap a kanji, then its reading.");
  panelEl.hidden = true; panelEl.innerHTML = "";
  say("Board " + G.b + ". " + pairsLeft() + " pairs to find.");
}
function pairsLeft(){ return G.board.pairs.filter(function(p){ return !p.done; }).length; }
function pick(kind, i){
  if (!G || G.sub !== "play" || paused || G.fly) return;
  var p = kind === "k" ? G.board.pairs[i] : G.board.pairs.filter(function(q){ return q.egg === i; })[0];
  if (!p || p.done) return;
  R.unlock();
  if (!G.sel || G.sel.kind === kind){
    if (G.sel && G.sel.kind === kind && G.sel.i === i){ G.sel = null; R.sfx("tick"); renderTiles(); return; }
    G.sel = {kind: kind, i: i, p: p}; R.sfx("paddle"); renderTiles(); return;
  }
  var a = G.sel; G.sel = null;
  var kp = kind === "k" ? p : a.p, rp = kind === "r" ? p : a.p;
  if (kp === rp) return match(kp);
  slip(kp, rp);
}
function match(p){
  G.fly = {p: p, t: 0}; R.sfx("launch"); renderTiles();
}
function landed(p){
  p.done = true; p.hatchT = 0; G.fly = null;
  G.right++; G.streak++; G.best = Math.max(G.best, G.streak);
  var pts = TUNE.pts.right + Math.min((G.streak - 1) * TUNE.pts.streak, TUNE.pts.streakMax);
  G.score += pts; var n = nestXY(p.nest); burst(n.x + 25, n.y + 24, 12); popup(n.x + 25, n.y + 10, "+" + pts, P.gold); R.sfx("pop", Math.min(G.streak, 8));
  if (!G.log.some(function(x){ return x.it === p.it; })) G.log.push({it: p.it, r: p.r, ok: !p.slip});
  renderTiles();
  setNote('<b class="ok">RIGHT!</b> <span lang="ja">' + esc(p.it.c) + '</span> · <span lang="ja">' + esc(p.r) + '</span>' + (meaning(p.it) ? ' · ' + esc(meaning(p.it)) : ''));
  say("Right. " + p.it.c + ", " + p.r + (meaning(p.it) ? ", " + meaning(p.it) : "") + ". Plus " + pts + ".");
  if (!pairsLeft()) boardDone();
}
/* a wrong pair: both shake; the kanji goes to the Kanji Lab (its card is due now); Endless cracks an egg */
function slip(kp, rp){
  G.streak = 0; G.slips++; G.boardSlips++; kp.slip = true; G.shake = .3; R.sfx("wrong");
  if (G.mode === "relaxed") G.score = Math.max(0, G.score - TUNE.pts.slip);
  if (G.missed.indexOf(kp.it) < 0){ G.missed.push(kp.it); var sn = JG.miss(ICA.load(), kp.it.key, Date.now()); if (!G.snaps[kp.it.key]) G.snaps[kp.it.key] = sn; ICA.save(); }
  var lost = false;
  if (G.mode === "endless"){ G.lives--; lost = true; popup(80, 132, "-1 EGG", P.pink); }
  G.wrong = {k: kp.nest, r: rp.egg, t: 0}; renderTiles();
  setNote('<b class="no">NOT A PAIR.</b> <span lang="ja">' + esc(rp.r) + '</span> isn’t a reading of <span lang="ja">' + esc(kp.it.c) + '</span>.' + (lost ? ' An egg cracked!' : ''));
  say("Not a pair. " + rp.r + " is not a reading of " + kp.it.c + "." + (lost ? " An egg cracked." : ""));
  if (G.mode === "endless" && G.lives <= 0){ G.sub = "dying"; G.t = 0; renderTiles(); }
}
/* a board is done: the card lists its pairs and waits for Next */
function boardDone(){
  G.sub = "card"; G.t = 0;
  var clean = G.boardSlips === 0;
  if (G.mode === "endless" && clean && G.lives < TUNE.maxLives){ G.lives++; popup(80, 132, "+1 EGG", P.pink); }
  if (clean){ var bonus = 0; }
  R.sfx("clear");
  var last = (G.mode === "relaxed" && G.b >= TUNE.boards) || (G.mode === "timed" && G.clock <= 0);
  panelEl.innerHTML = '<div class="pu-card" role="group" aria-labelledby="pch"><h2 id="pch">' + (clean ? "A CLEAN BOARD!" : "BOARD CLEAR!") + (G.mode === "endless" && clean ? ' <span class="pu-egg">+1 egg</span>' : '') + '</h2><ol class="pu-plist">' +
    G.board.pairs.map(function(p){ return '<li' + (p.slip ? ' class="no"' : '') + '><span class="k" lang="ja">' + esc(p.it.c) + '</span><span class="r" lang="ja">' + esc(p.r) + '</span><span class="m">' + esc(meaning(p.it)) + '</span></li>'; }).join("") +
    '</ol><button type="button" class="pu-next" id="punext">' + (last ? "See results" : "Next board") + '<span aria-hidden="true"> ▶</span></button></div>';
  panelEl.hidden = false; renderTiles();
  setTimeout(function(){ var b = document.getElementById("punext"); if (b) try { b.focus({preventScroll: true}); } catch(e){} }, 60);
  say((clean ? "A clean board! " : "Board clear. ") + G.board.pairs.map(function(p){ return p.it.c + " " + p.r; }).join(", ") + ". Tap Next.");
}
function next(){
  if (state !== "play" || paused || !G || G.sub !== "card" || G.t < .35) return;
  R.unlock();
  if ((G.mode === "relaxed" && G.b >= TUNE.boards) || (G.mode === "timed" && G.clock <= 0)) over(G.mode === "timed" ? "TIME UP!" : "ALL CLEAR!");
  else nextBoard();
}
function over(label){
  if (G.sub === "end") return;
  G.end = label; G.sub = "end"; G.t = 0; AFX.musicStop(); AFX.duckMusic(1); R.session.off(); R.sfx(label === "GAME OVER" ? "lose" : "clear");
  panelEl.hidden = true; panelEl.innerHTML = ""; renderTiles(); setNote("");
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time’s up." : "All clear!");
}

/* ---------- one fixed step ---------- */
function step(dt){
  title.t += dt;
  if (state !== "play" || paused || !G) return;
  G.t += dt; if (G.shake > 0) G.shake -= dt;
  if (G.wrong){ G.wrong.t += dt; if (G.wrong.t > .6){ G.wrong = null; renderTiles(); } }
  for (var k = 0; k < PARTS.length; k++){ var q = PARTS[k]; if (q.life <= 0) continue; q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 120 * dt; }
  for (k = 0; k < POPS.length; k++){ var u = POPS[k]; if (u.life <= 0) continue; u.life -= dt * .9; u.y -= 14 * dt; }
  if (G.board) G.board.pairs.forEach(function(p){ if (p.hatchT >= 0) p.hatchT += dt; });
  var sub = G.sub;
  if (sub === "ready"){ var cd = countdown(); if (cd && cd !== G.cd){ G.cd = cd; R.sfx("tick"); say(String(cd)); } if (G.t > 3.4) nextBoard(); return; }
  if (sub === "play"){
    if (G.fly){ G.fly.t += dt; if (G.fly.t >= TUNE.flight) landed(G.fly.p); }
    if (G.mode === "timed"){ var before = Math.ceil(G.clock); G.clock -= dt; if (G.clock <= 10 && Math.ceil(G.clock) < before && G.clock > 0) R.sfx("tick");
      if (G.clock <= 0){ G.clock = 0; over("TIME UP!"); return; } }
    if (AUTO && !G.fly && G.t > .5){ G.t = 0; autoMove(); }
    return;
  }
  if (sub === "dying"){ if (G.t > .8) over("GAME OVER"); return; }
  if (sub === "card"){ if (AUTO && G.t > .5) next(); return; }
  if (sub === "end"){ if (G.t > 1.8) results(); }
}
/* the test bot: right pairs (now and then a wrong one when AUTO is "mix") */
function autoMove(){
  var left = G.board.pairs.filter(function(p){ return !p.done; }); if (!left.length) return;
  var p = left[0];
  if (AUTO === "mix" && Math.random() < .3 && left.length > 1){ pick("k", p.nest); pick("r", left[1].egg); return; }
  pick("k", p.nest); pick("r", p.egg);
}

/* ---------- drawing: the barn ---------- */
function barn(t){
  /* plank wall */
  g.fillStyle = "#8c5c3e"; g.fillRect(0, 11, W, 125);
  g.fillStyle = "#7a4e34"; for (var y = 19; y < 136; y += 9) g.fillRect(0, y, W, 1);
  g.fillStyle = "#9e6a48"; for (var x = 0; x < W; x += 23){ for (var yy = 11; yy < 136; yy += 18) g.fillRect((x + yy * 3) % W, yy + 2, 1, 6); }
  /* beams */
  g.fillStyle = "#5a3a28"; g.fillRect(0, 11, W, 3); g.fillRect(0, 133, W, 4);
  /* straw floor */
  g.fillStyle = "#e9c46a"; g.fillRect(0, 136, W, H - 136);
  g.fillStyle = "#d6ad3c"; for (var i = 0; i < 90; i++){ var sx = (i * 37 + 11) % W, sy = 138 + (i * 23) % (H - 140); g.fillRect(sx, sy, 3, 1); }
  g.fillStyle = "#f2d78a"; for (i = 0; i < 50; i++){ sx = (i * 53 + 29) % W; sy = 139 + (i * 31) % (H - 142); g.fillRect(sx, sy, 2, 1); }
}
function nestBox(x, y, done, sel, wrong, hatchT){
  var bx = x + 3, bw = CW - 6, top = y + 14;
  /* the chick that hatched sits in the box */
  if (done && SP.chick){
    var hop = RM ? 0 : hatchT >= 0 && hatchT < .5 ? Math.round(Math.sin(hatchT / .5 * Math.PI) * 6) : 0;
    worn(hatchT >= 0 && hatchT < 1.2 ? (SP.happy || SP.chick) : SP.chick, x + 15, top - 12 - hop);
  }
  g.fillStyle = sel ? P.gold : wrong ? P.pink : "#3b2419"; g.fillRect(bx - 1, top - 1, bw + 2, NH - 14 + 2);
  g.fillStyle = "#c08a5c"; g.fillRect(bx, top, bw, NH - 14);
  g.fillStyle = "#a87650"; g.fillRect(bx, top + 6, bw, 1); g.fillRect(bx, top + 18, bw, 1);
  g.fillStyle = "#e9c46a"; g.fillRect(bx + 1, top, bw - 2, 3); g.fillStyle = "#d6ad3c"; for (var s = bx + 2; s < bx + bw - 2; s += 4) g.fillRect(s, top - 1, 2, 2);
  /* the kanji's sign (the kanji itself is HTML on it) */
  g.fillStyle = "#3b2419"; g.fillRect(bx + 4, top + 5, bw - 8, NH - 22); g.fillStyle = done ? "#e8f3d8" : "#f6ead2"; g.fillRect(bx + 5, top + 6, bw - 10, NH - 24);
}
function egg(x, y, done, sel, wrong){
  if (done) return;
  var ex = x + CW / 2 - 6, ey = y + 1;
  /* a little straw nest and the egg */
  g.fillStyle = "#d6ad3c"; g.fillRect(ex - 3, ey + 14, 18, 3);
  g.fillStyle = sel ? P.gold : wrong ? P.pink : "#3b2419"; g.fillRect(ex + 1, ey, 10, 1); g.fillRect(ex, ey + 1, 12, 14); g.fillRect(ex + 1, ey + 15, 10, 1);
  g.fillStyle = "#fffcf0"; g.fillRect(ex + 2, ey + 1, 8, 1); g.fillRect(ex + 1, ey + 2, 10, 12); g.fillRect(ex + 2, ey + 14, 8, 1);
  g.fillStyle = "#e9d9c2"; g.fillRect(ex + 8, ey + 6, 2, 7); g.fillStyle = "#ffffff"; g.fillRect(ex + 3, ey + 3, 2, 3);
  /* the reading's tag (HTML text on it) */
  g.fillStyle = sel ? P.gold : wrong ? P.pink : "#3b2419"; g.fillRect(x + 2, y + 18, CW - 4, EH - 20);
  g.fillStyle = "#fbf5ea"; g.fillRect(x + 3, y + 19, CW - 6, EH - 22);
}
function draw(now){
  var t = now / 1000;
  g.fillStyle = "#22140e"; g.fillRect(0, 0, W, H);
  barn(t);
  if (state === "title"){ drawTitle(t); return; }
  var shx = G && G.shake > 0 && !RM ? Math.round(Math.sin(t * 60) * 2) : 0;
  g.save(); g.translate(shx, 0);
  if (G && G.board){
    G.board.pairs.forEach(function(p){
      var n = nestXY(p.nest), sel = G.sel && G.sel.kind === "k" && G.sel.i === p.nest, wr = G.wrong && G.wrong.k === p.nest;
      nestBox(n.x, n.y, p.done, sel, wr, p.hatchT);
    });
    for (var i = 0; i < TUNE.n; i++){
      var p = G.board.pairs.filter(function(q){ return q.egg === i; })[0]; if (!p) continue;
      var e = eggXY(i), sel2 = G.sel && G.sel.kind === "r" && G.sel.i === i, wr2 = G.wrong && G.wrong.r === i;
      egg(e.x, e.y, p.done || (G.fly && G.fly.p === p), sel2, wr2);
    }
    if (G.fly) flyDraw();
  }
  g.restore();
  hud();
  for (var k = 0; k < PARTS.length; k++){ var q = PARTS[k]; if (q.life <= 0) continue; g.fillStyle = q.c; g.fillRect(Math.round(q.x), Math.round(q.y), 2, 2); }
  for (k = 0; k < POPS.length; k++){ var u = POPS[k]; if (u.life <= 0) continue; txt(u.t, u.x, u.y, u.c, {align: "center", shadow: P.ink}); }
  if (G && G.sub === "ready"){ var cd = countdown(); big(cd ? String(cd) : "GET READY!", G.mode === "timed" ? "90 SECONDS. GO FAST!" : G.mode === "endless" ? "HOW MANY BOARDS?" : "3 BOARDS OF 6 PAIRS.", 96); }
  if (G && G.sub === "end") big(G.end, "", 100);
  if (paused){ g.fillStyle = "rgba(20,10,6,.55)"; g.fillRect(0, 0, W, H); }
}
/* the egg flies from the straw into its nest box */
function flyDraw(){
  var p = G.fly.p, f = Math.min(1, G.fly.t / TUNE.flight), a = eggXY(p.egg), b = nestXY(p.nest);
  var x0 = a.x + CW / 2, y0 = a.y + 8, x1 = b.x + CW / 2, y1 = b.y + 18;
  var x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f - Math.sin(f * Math.PI) * 24;
  g.fillStyle = "#3b2419"; g.fillRect(Math.round(x) - 5, Math.round(y) - 7, 10, 14); g.fillStyle = "#fffcf0"; g.fillRect(Math.round(x) - 4, Math.round(y) - 6, 8, 12);
}
function pad6(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
function hud(){
  g.fillStyle = "#1a0f0a"; g.fillRect(0, 0, W, 11);
  txt(pad6(G ? G.score : 0), 3, 2, P.gold);
  if (!G) return;
  if (G.mode === "timed"){ var c = Math.max(0, Math.ceil(G.clock)); txt(Math.floor(c / 60) + ":" + (c % 60 < 10 ? "0" : "") + (c % 60), W / 2, 2, c <= 10 ? P.pink : P.cream, {align: "center"}); }
  else txt("BOARD " + Math.max(1, G.b) + (G.mode === "relaxed" ? "/" + TUNE.boards : ""), W / 2, 2, P.cream, {align: "center"});
  if (G.mode === "endless") for (var i = 0; i < Math.max(G.lives, 0); i++) eggIcon(W - 8 - i * 8, 2);
  else if (G.streak > 1) txt("x" + G.streak, W - 3, 2, P.teal, {align: "right"});
}
function eggIcon(x, y){ g.fillStyle = "#fffcf0"; g.fillRect(x + 1, y, 4, 1); g.fillRect(x, y + 1, 6, 5); g.fillRect(x + 1, y + 6, 4, 1); g.fillStyle = "#e9d9c2"; g.fillRect(x + 4, y + 3, 1, 3); }
function big(t, sub, y){ g.fillStyle = "rgba(34,20,14,.9)"; g.fillRect(0, y - 6, W, sub ? 34 : 24); R.text(g, t, W / 2, y, P.gold, {align: "center", scale: 2, shadow: P.ink}); if (sub) txt(sub, W / 2, y + 17, P.cream, {align: "center"}); }

/* the title: the name on a sign, the tagline, two nest boxes; an egg flies in and a chick hatches; Mugi and the chick watch */
function drawTitle(t){
  g.fillStyle = "#1a0f0a"; g.fillRect(0, 0, W, 11);
  g.fillStyle = "#3b2419"; g.fillRect(16, 18, W - 32, 52); g.fillStyle = "#a87650"; g.fillRect(17, 19, W - 34, 50); g.fillStyle = "#8c5c3e"; for (var y = 26; y < 68; y += 9) g.fillRect(18, y, W - 36, 1);
  g.fillStyle = "#5a3a28"; g.fillRect(30, 11, 1, 8); g.fillRect(W - 31, 11, 1, 8);
  R.text(g, "PAIR", W / 2, 24, P.cream, {align: "center", scale: 2, shadow: P.ink});
  R.text(g, "UP!", W / 2, 42, P.gold, {align: "center", scale: 3, shadow: P.ink});
  g.fillStyle = "rgba(34,20,14,.9)"; g.fillRect(8, 74, W - 16, 24);
  txt("Match each kanji", W / 2, 77, P.cream, {align: "center"});
  txt("with its reading!", W / 2, 87, P.cream, {align: "center"});
  /* two nest boxes with kanji, two eggs with readings; every few seconds the egg for 山 flies in and hatches */
  var cyc = RM ? 3 : t % 5, flying = cyc > 1.5 && cyc < 1.9, hatched = cyc >= 1.9;
  nestBox(22, 98, false, cyc > 1 && cyc < 1.5, false, -1);
  nestBox(88, 98, hatched, false, false, hatched ? cyc - 1.9 : -1);
  egg(22, 150, false, false, false);
  egg(88, 150, flying || hatched, cyc > 1.2 && cyc < 1.5, false);
  if (flying){ var f = (cyc - 1.5) / .4, x = 113 + 0 * f, yy = 158 + (116 - 158) * f - Math.sin(f * Math.PI) * 20; g.fillStyle = "#3b2419"; g.fillRect(x - 5, yy - 7, 10, 14); g.fillStyle = "#fffcf0"; g.fillRect(x - 4, yy - 6, 8, 12); }
  if (!RM && cyc > 1.9 && cyc < 1.95 && !title.burst){ title.burst = 1; burst(113, 120, 14); } if (cyc < 1) title.burst = 0;
  for (var k = 0; k < PARTS.length; k++){ var q = PARTS[k]; if (q.life <= 0) continue; q.life -= 1 / 60; q.x += q.vx / 60; q.y += q.vy / 60; q.vy += 2; g.fillStyle = q.c; g.fillRect(Math.round(q.x), Math.round(q.y), 2, 2); }
  if (SP.mugi) g.drawImage(SP.mugi, 128, 198 - (hatched && cyc < 2.6 ? 2 : 0), 20, 32);
  if (SP.chick) worn(hatched && cyc < 2.6 ? (SP.happy || SP.chick) : SP.chick, 10, 210);
  title.tiles = [{x: 22, y: 98, k: "川"}, {x: 88, y: 98, k: "山"}, {x: 22, y: 150, r: "かわ"}, {x: 88, y: 150, r: "やま", hide: flying || hatched}];
  titleLabels();
}
function titleLabels(){
  var el = document.getElementById("tlab"); if (!el) return;
  if (state !== "title" || (startCard && startCard.isOpen())){ el.hidden = true; return; }
  el.hidden = false;
  var r = cv.getBoundingClientRect(), s = scr.getBoundingClientRect(), k = r.width / W;
  if (el.childNodes.length !== title.tiles.length) el.innerHTML = title.tiles.map(function(){ return '<span lang="ja"></span>'; }).join("");
  title.tiles.forEach(function(tl, i){
    var sp = el.childNodes[i]; sp.textContent = tl.k || tl.r; sp.className = tl.k ? "pu-tk" : "pu-tr"; sp.style.visibility = tl.hide ? "hidden" : "";
    var box = tl.k ? {x: tl.x + 8, y: tl.y + 19, w: CW - 16, h: NH - 24} : {x: tl.x + 3, y: tl.y + 19, w: CW - 6, h: EH - 22};
    sp.style.left = Math.round(r.left - s.left + box.x * k) + "px"; sp.style.top = Math.round(r.top - s.top + box.y * k) + "px";
    sp.style.width = Math.round(box.w * k) + "px"; sp.style.height = Math.round(box.h * k) + "px";
  });
}

/* ---------- the HTML layer: the tiles (buttons on the nest boxes and the egg tags), the note, the board card ---------- */
function place(el, x, y, w, h){
  var r = cv.getBoundingClientRect(), s = scr.getBoundingClientRect(), k = r.width / W;
  el.style.left = Math.round(r.left - s.left + x * k) + "px"; el.style.top = Math.round(r.top - s.top + y * k) + "px";
  if (w != null) el.style.width = Math.round(w * k) + "px"; if (h != null) el.style.height = Math.round(h * k) + "px";
}
function renderTiles(){
  var box = document.getElementById("tiles"); if (!box) return;
  if (!G || !G.board || G.sub === "end"){ box.innerHTML = ""; return; }
  var on = G.sub === "play" && !paused;
  var html = G.board.pairs.map(function(p){
    var sel = G.sel && G.sel.kind === "k" && G.sel.i === p.nest;
    return '<button type="button" class="pu-k' + (sel ? " sel" : "") + (p.done ? " done" : "") + '" data-k="' + p.nest + '" lang="ja"' + (p.done || !on ? " disabled" : "") +
      ' aria-pressed="' + !!sel + '" aria-label="Kanji ' + esc(p.it.c) + (p.done ? ", matched with " + esc(p.r) : "") + '"><span class="c">' + esc(p.it.c) + '</span>' + (p.done ? '<span class="d">' + esc(p.r) + '</span>' : '') + '</button>';
  }).join("");
  for (var i = 0; i < TUNE.n; i++){
    var p = G.board.pairs.filter(function(q){ return q.egg === i; })[0]; if (!p) continue;
    var sel = G.sel && G.sel.kind === "r" && G.sel.i === i, gone = p.done || (G.fly && G.fly.p === p);
    html += '<button type="button" class="pu-r' + (sel ? " sel" : "") + '" data-r="' + i + '" lang="ja"' + (gone || !on ? " disabled" : "") + (gone ? ' style="visibility:hidden"' : '') +
      ' aria-pressed="' + !!sel + '" aria-label="Reading ' + esc(p.r) + '">' + esc(p.r) + '</button>';
  }
  box.innerHTML = html; layout();
}
function layout(){
  if (!G || !G.board) return;
  var box = document.getElementById("tiles"); if (!box) return;
  box.querySelectorAll(".pu-k").forEach(function(b){ var n = nestXY(+b.getAttribute("data-k")); place(b, n.x + 8, n.y + 19, CW - 16, NH - 24); });
  box.querySelectorAll(".pu-r").forEach(function(b){ var e = eggXY(+b.getAttribute("data-r")); place(b, e.x + 3, e.y + 19, CW - 6, EH - 22); });
  place(noteEl, 4, 12, W - 8, 15);
  place(panelEl, 6, 30, W - 12, 196);
}
function setNote(h){ noteEl.innerHTML = h ? "<span>" + h + "</span>" : ""; noteEl.hidden = !h; }

/* ---------- pages ---------- */
var PAUSE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>';
function setPaused(b){
  if (state !== "play" || !G || G.sub === "end") b = false;
  if (paused === b) return; paused = b; var pz = document.getElementById("pz"), mn = document.getElementById("menu");
  if (pz){ pz.setAttribute("aria-pressed", String(b)); pz.setAttribute("aria-label", b ? "Resume" : "Pause"); pz.innerHTML = b ? PLAY_SVG : PAUSE_SVG; }
  if (mn){ mn.innerHTML = b ? menuHTML() : ""; mn.hidden = !b; }
  layer.hidden = b; renderTiles();
  if (b){ R.sfx("pause"); AFX.musicStop(); R.session.off(); say("Paused."); var rb = document.getElementById("resume"); if (rb) rb.focus({preventScroll: true}); }
  else { R.session.on(); AFX.musicStart(song()); say("Game resumed."); }
}
function howHTML(){
  return '<p class="rg-keys">Tap a kanji on a nest box, then the egg with its reading (or the egg first). Each reading on a board fits only one kanji there. ' +
    'In a reading like <span lang="ja">たか.い</span>, the dot shows where the kana after the kanji begin. ' + (R.coarse() ? '' : 'Use <kbd>Tab</kbd> and <kbd>Enter</kbd> to play with the keyboard. <kbd>Esc</kbd> pauses.') + '</p>';
}
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume"><span aria-hidden="true">▶ </span>Resume</button>' + howHTML() +
    '<p class="rg-keys">A wrong pair sends that kanji to the Kanji Lab, so it comes up again in your next review.' + (G && G.mode === "endless" ? ' In Endless, a wrong pair also cracks an egg.' : G && G.mode === "relaxed" ? ' In Normal, it also costs 25 points.' : '') + '</p>' +
    '<div class="mrow"><button class="btn" id="quit">Game menu</button><a class="btn" href="index.html" id="back2" aria-label="Back to the Arcade"><span aria-hidden="true">‹ </span>Arcade</a></div></div>';
}
function start(){
  R.unlock();
  if (!ready){ say("Loading the kanji…"); loadData(function(){ if (state === "title") start(); }); return; }
  if (JG.pool("kanji", levelOf(), jp()).length < 4){ say("Not enough kanji at this level yet."); return; }
  R.sfx("start"); state = "play"; paused = false; var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false;
  panelPlay(); newGame(modeOf()); layer.hidden = false; R.play(true); AFX.musicStart(song()); R.session.on(); screen.fit(); sizeCrt(); window.scrollTo(0, 0);
  renderTiles(); setNote("");
}
function toTitle(){ state = "title"; paused = false; G = null; AFX.musicStop(); R.play(false); layer.hidden = true; renderTiles(); setNote(""); panelEl.hidden = true;
  var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false; panelTitle(); screen.fit(); sizeCrt(); }
function sndBtns(){
  var on = AFX.soundOn(), mu = AFX.musicOn();
  return '<button class="iconbtn" id="snd" aria-pressed="' + on + '" aria-label="Sound effects" title="Sound ' + (on ? "on" : "off") + '"><span aria-hidden="true">' + (on ? "🔊" : "🔇") + '</span></button>' +
    '<button class="iconbtn' + (mu ? "" : " off") + '" id="mus" aria-pressed="' + mu + '" aria-label="Music" title="Music ' + (mu ? "on" : "off") + '"><span aria-hidden="true">♪</span></button>';
}
function syncSnd(){ var s = document.getElementById("sndw"); if (s) s.innerHTML = sndBtns(); }
function levelOpts(){ return LEVELS.filter(function(l){ return l[0] !== "missed" || nMissed() >= 4; }).map(function(l){ return l[0] === "missed" ? [l[0], "My missed ones (" + nMissed() + ")"] : l; }); }
function segs(id, label, list, cur, attr){
  return '<div><h2 id="' + id + '">' + label + '</h2></div><div class="segs" role="group" aria-labelledby="' + id + '">' + list.map(function(x){ return '<button type="button" ' + attr + '="' + x[0] + '" aria-pressed="' + (x[0] === cur) + '">' + esc(x[1]) + '</button>'; }).join("") + '</div>';
}
function panelTitle(){
  var m = modeOf(), row = MODES.filter(function(x){ return x[0] === m; })[0], best = AFX.top(store(), BOARD[m]);
  document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML =
    segs("lv-l", "Level", levelOpts(), levelOf(), "data-plv") + segs("md-l", "Mode", MODES, m, "data-pmode") +
    '<p class="rg-hint" aria-live="polite">' + esc(row[2]) + '</p>' +
    '<div class="rg-best"><span>MUGI’S BEST <b>' + AFX.num(AFX.mugiScore(store(), BOARD[m])) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    '<div class="rg-go"><button class="btn primary" id="start">START<span aria-hidden="true"> ▶</span></button></div>' +
    '<p class="intro">Six nest boxes carry a kanji, and six eggs carry a reading. <b>Tap a kanji, then its reading.</b> The egg flies into its nest and a chick hatches. After each board, a card shows the six pairs and their meanings, and the game waits until you tap <b>Next board</b>.</p>' +
    '<div class="rg-opts">' + R.crtOpt(crtOn()) + '</div>' + howHTML();
  if (startCard) startCard.refresh();
}
function panelPlay(){ document.getElementById("pz").hidden = false; document.getElementById("pz").innerHTML = PAUSE_SVG; document.getElementById("panel").innerHTML = ""; }
function sizeCrt(){ if (scr) scr.classList.toggle("crt-on", crtOn()); }
function results(){
  state = "res"; paused = false; AFX.musicStop(); R.session.off(); R.play(false); layer.hidden = true;
  var st = store(), key = BOARD[G.mode], prev = AFX.top(st, key), isBest = G.score > 0 && (prev == null || G.score > prev), first = prev == null && G.score > 0;
  var entry = G.score > 0 ? AFX.add(st, key, G.score) : null; ICA.save();
  var n = G.right + G.slips, acc = n ? Math.round(100 * G.right / n) : 0, grade = AFX.grade(G.right, n, 10), base = "../";
  AFX.sfx(isBest ? "best" : G.slips === 0 ? "clear" : "end");
  var mood = (isBest && !first) || grade === "S" || grade === "A" ? "yay" : grade === "B" ? "hello" : "think";
  var line = G.slips === 0 && G.right ? "Not one wrong pair. Great work!" + (isBest && !first ? " And a new best!" : "") : first ? "First score saved! Play again to beat it." : isBest ? "New best! Those readings are sticking." :
    G.missed.length ? "Nice work. The kanji you mixed up are waiting in the Kanji Lab." : "Good practice!";
  var rows = G.log.map(function(x){ return '<li class="' + (x.ok ? "ok" : "no") + '"><span class="pu-rk" lang="ja">' + esc(x.it.c) + '</span><span class="pu-rr"><span lang="ja">' + esc(x.r) + '</span>' + (meaning(x.it) ? ' · ' + esc(meaning(x.it)) : '') + '</span></li>'; }).join("");
  var miss = G.missed.length ? '<div class="rg-rules pu-miss"><h3>SENT TO THE KANJI LAB</h3><p class="small">Tapped the wrong one by accident? Tap <b>I knew this</b> and it won’t be sent.</p>' +
    G.missed.map(function(it){ return '<div class="mrow"><span lang="ja">' + esc(it.c) + '</span><button class="btn small" data-unmiss="' + esc(it.key) + '">I knew this</button></div>'; }).join("") + '</div>' : '';
  var label = G.mode === "endless" ? "ENDLESS · " + G.b + " BOARDS" : G.mode === "timed" ? "TIME ATTACK" : "NORMAL";
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  results.snaps = G.snaps;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh" data-nosay><h2 class="rt" id="rh">PAIR UP · ' + esc(nameOf(LEVELS, G.level).toUpperCase()) + ' · ' + esc(label) + '</h2>' +
    '<div class="endl' + (G.end === "GAME OVER" ? ' out' : '') + '">' + esc(G.end) + '</div>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow"><div class="grade"><span class="sr-only">Grade </span>' + grade + '</div><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>' +
    G.right + ' pairs · ' + G.slips + ' mistake' + (G.slips === 1 ? '' : 's') + (G.best > 1 ? '<br>best streak: ' + G.best + ' in a row' : '') + '</div></div>' + miss +
    '<div class="rg-rules pu-list"><h3>YOUR PAIRS</h3><ol>' + rows + '</ol></div>' +
    '<div class="rg-board" aria-label="Top five"><h3>PAIR UP · ' + esc(nameOf(MODES, G.mode).toUpperCase()) + ' · TOP 5</h3>' + AFX.boardRows(st, key, entry, base) + '</div>' +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt=""><p><b>Mugi:</b> ' + esc(AFX.mugiSay(st, key, G.score, line)) + '</p></div>' +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. " + G.end + " Score " + G.score + ". " + G.right + " pairs, " + G.slips + " mistakes.");
  var a = document.getElementById("again"); if (a) a.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
function confirmQuit(then){
  if (state !== "play" || !G || G.sub === "end"){ then(); return; }
  setPaused(true);
  var d = document.createElement("dialog"); d.className = "rg-dlg"; d.setAttribute("aria-labelledby", "qdt");
  d.innerHTML = '<h2 id="qdt">Quit Pair Up?</h2><p>Your score for this game won’t be saved.</p><div class="row"><button class="btn" value="stay" autofocus>Keep playing</button><button class="btn primary" value="quit">Quit</button></div>';
  document.body.appendChild(d);
  d.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) d.close(b.value); });
  d.addEventListener("close", function(){ var v = d.returnValue; d.parentNode.removeChild(d); if (v === "quit"){ AFX.musicStop(); R.session.off(); then(); } });
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}
function song(){ return "think"; }

function mount(){
  app = document.getElementById("app");
  app.innerHTML = '<div class="rg-bar"><a class="btn small bk" href="index.html" id="back">‹ Arcade</a><span class="gt">PAIR UP</span>' +
    '<button class="iconbtn" id="pz" aria-label="Pause" aria-pressed="false" hidden>' + PAUSE_SVG + '</button><span id="sndw" style="display:contents">' + sndBtns() + '</span></div>' + R.session.card("../") +
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="-1" role="img" aria-label="Pair Up game screen: a barn with nest boxes (kanji) and eggs (readings). The kanji and readings are buttons on the screen." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div>' +
    '<div class="pu-layer" id="layer" hidden data-nosay><p class="pu-note" id="punote" hidden></p><div id="tiles" role="group" aria-label="The board"></div><div class="pu-panel" id="pupanel" hidden></div></div>' +
    '<div class="pu-tlab" id="tlab" aria-hidden="true"></div>' +
    '<div class="rg-menu" id="menu" hidden data-nosay></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p>' +
    '<section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = document.getElementById("cv"); scr = document.getElementById("scr"); live = document.getElementById("live");
  layer = document.getElementById("layer"); noteEl = document.getElementById("punote"); panelEl = document.getElementById("pupanel");
  var cab = document.getElementById("cab");
  screen = R.Screen(cv, W, H, {box: scr, overlays: [scr.querySelector(".crt")],
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});
  g = screen.ctx; sprites();
  layer.addEventListener("click", function(e){
    var b = e.target.closest("[data-k],[data-r]");
    if (b){ if (b.hasAttribute("data-k")) pick("k", +b.getAttribute("data-k")); else pick("r", +b.getAttribute("data-r"));
      var f = document.querySelector('#tiles [data-' + (b.hasAttribute("data-k") ? "k" : "r") + '="' + b.getAttribute(b.hasAttribute("data-k") ? "data-k" : "data-r") + '"]'); if (f && !f.disabled) try { f.focus({preventScroll: true}); } catch(x){}
      return; }
    if (e.target.closest("#punext")){ next(); }
  });
  document.addEventListener("keydown", function(e){
    if (e.altKey || e.ctrlKey || e.metaKey || document.querySelector("dialog[open]") || document.getElementById("sheetbg")) return;
    var k = e.key, tg = e.target;
    if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.tagName === "SELECT")) return;
    if ((k === "p" || k === "P" || k === "Escape") && state === "play"){ setPaused(!paused); e.preventDefault(); return; }
  });
  startCard = R.StartCard(scr, cv, {
    groups: function(){ return [
      {label: "Level", opts: levelOpts(), cur: levelOf(), set: function(l){ setLevel(l); panelTitle(); }},
      {label: "Mode", opts: MODES.map(function(x){ return [x[0], x[1]]; }), cur: modeOf(), set: function(m){ setMode(m); panelTitle(); }}]; },
    hint: function(){ return MODES.filter(function(x){ return x[0] === modeOf(); })[0][2]; },
    note: function(){ var b = AFX.top(store(), BOARD[modeOf()]); return b != null ? "Your best: " + AFX.num(b) : ""; },
    start: function(){ start(); }});
  loop = R.Loop(step, function(t){ draw(t); screen.present(); if (state === "play" && G && !paused) layout(); startCard.frame(state === "title"); if (state !== "title"){ var tl = document.getElementById("tlab"); if (tl) tl.hidden = true; } }); loop.start();
  panelTitle(); sizeCrt(); loadData();
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ setPaused(true); loop.stop(); } else loop.start(); });
  root.addEventListener("blur", function(){ if (state === "play" && !AUTO) setPaused(true); });
  ICA.onSheet = function(open){ if (open && state === "play") setPaused(true); };
  ICA.onSettings = function(k){ if (k === "sound" || k === "vol"){ syncSnd(); AFX.applyVolume(); if (!AFX.soundOn()) AFX.musicStop(); } };
  app.addEventListener("click", function(e){
    var t;
    if ((t = e.target.closest("[data-pmode]"))){ setMode(t.getAttribute("data-pmode")); R.sfx("tick"); panelTitle(); return; }
    if ((t = e.target.closest("[data-plv]"))){ setLevel(t.getAttribute("data-plv")); R.sfx("tick"); panelTitle(); return; }
    if ((t = e.target.closest("[data-unmiss]"))){ var key = t.getAttribute("data-unmiss"), sn = (results.snaps || {})[key]; if (sn){ JG.unmiss(ICA.load(), key, sn); delete results.snaps[key]; ICA.save(); }
      t.disabled = true; t.textContent = "Not sent"; return; }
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

root.PairUp = {mount: mount, TUNE: TUNE,
  _auto: function(b){ AUTO = b; }, _g: function(){ return G; }, _state: function(){ return state; }, _next: next, _pick: pick,
  _new: function(mode){ setMode(mode); start(); }, _ready: function(){ return ready; },
  _run: function(secs){ var n = Math.round(secs * 120); for (var k = 0; k < n && state === "play"; k++) step(1 / 120); return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);

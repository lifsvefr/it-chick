/* IT CHICK Academy · Particle Pop (Dec 2026 rebuild, owner): a retro bubble shooter for Japanese particles, on the retro
   shell (arcade/retro.js) like Syllable Stomp. A sentence with a gap hangs on a sign at the top of the screen. Particle
   bubbles float in the field; the chick at the bottom fires a seed at the one that fits. The right one pops and drops into
   the gap; a wrong one shows why it doesn't fit, and the game waits for Next (the owner's pacing rule: nothing moves on by
   itself). Data: data/jp-drills.js (JPD.particles: ja with （　）, ok, opts, en, why, lv N5/N4/N3).
   Modes: Normal (15 sentences, no clock, no eggs), Time Attack (60 seconds of aiming time; a wrong pop costs 3 seconds),
   Endless (the bubbles sink toward the chick, faster each sentence; 3 eggs: a wrong pop or a bubble on the ground costs one).
   Boards keep the hub's names: pop.relaxed (Normal), pop (Time Attack), and pop.endless (new). The bubbles are buttons
   (HTML over the canvas), so they work with a tap, a click, the keys 1-4, or a screen reader. */
(function(root){
"use strict";
var R = root.Retro, AFX = root.ArcadeFX, P = R.PAL, ICA = root.ICA;
var W = 160, H = 240, SY = 13, SH = 60, FY = 78, FB = 194, GY = 214, CX = 80;
var TUNE = {N: 15, clock: 60, penalty: 3, lives: 3, maxLives: 5, heal: 5, flight: .26, sink: 4, sinkMore: .45, sinkMax: 16,
  pts: {right: 100, streak: 20, streakMax: 200, quick: 50}};
var MODES = [["relaxed", "Normal", "15 sentences, no clock and no eggs to lose. Take your time: after each answer, the game waits for you."],
  ["timed", "Time Attack", "60 seconds on the clock, and it only runs while you aim. A wrong pop costs 3 seconds. Quick, right answers score more."],
  ["endless", "Endless", "The bubbles sink toward the chick, a little faster each time. You have 3 eggs: a wrong pop or a bubble on the ground costs one. 5 right in a row win an egg back."]];
var BOARD = {relaxed: "pop.relaxed", timed: "pop", endless: "pop.endless"};
var LEVELS = [["N5", "N5"], ["N4", "N4"], ["N3", "N3"]];
var RM = R.reduced();

var app, cv, scr, screen, g, live, loop, layer, signEl, noteEl, barEl, startCard, SP = {};
var G = null, paused = false, state = "title", title = {t: 0}, AUTO = false;

function store(){ return ICA.load(); }
function cfg(){ var a = store().arcade; a.popg = a.popg || {}; return a.popg; }
function modeOf(){ var m = (store().arcade.modes || {}).pop; return BOARD[m] ? m : "relaxed"; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes.pop = m; ICA.save(); }
/* the level is the hub's own setting (jp.lv2.pop), so the Arcade card and this screen agree */
function jp(){ var s = store(); s.jp = s.jp || {}; return s.jp; }
function levelOf(){ var l = (jp().lv2 || {}).pop; return /^N[345]$/.test(l) ? l : "N5"; }
function setLevel(l){ var j = jp(); j.lv2 = j.lv2 || {}; j.lv2.pop = l; ICA.save(); }
function crtOn(){ var c = cfg(); return c.crt == null ? !RM : !!c.crt; }
function esc(s){ return ICA.esc ? ICA.esc(s) : String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
function say(t){ if (!live) return; live.textContent = ""; setTimeout(function(){ live.textContent = t; }, 30); }
function txt(s, x, y, col, o){ return R.text(g, s, x, y, col, o); }
/* [漢字]{かんじ} → ruby; the gap （　） → a slot that shows ? or the particle */
function ruby(s){ return esc(s).replace(/\[([^\]]+)\]\{([^}]+)\}/g, '<ruby>$1<rp>(</rp><rt>$2</rt><rp>)</rp></ruby>'); }
function plain(s){ return String(s).replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1"); }
function sentHTML(p, fill, cls){ return ruby(p.ja).replace("（　）", '<span class="pp-gap' + (fill ? " " + (cls || "in") : "") + '">' + (fill ? esc(fill) : "?") + '</span>'); }
function shuffle(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function deckOf(lv){ return ((root.JPD && root.JPD.particles) || []).filter(function(p){ return p.lv === lv; }); }

/* ---------- sprites ---------- */
function sprites(){
  var CP = root.ChickPix; if (!CP) return; var s = CP.sprites();
  SP.chick = s.chick; SP.step = s.step; SP.happy = s.happy; SP.bonk = s.bonk; SP.wings = s.wings; SP.mugi = s.mugi;
}
function worn(spr, x, y){ var PZ = root.ICAPrizes; if (PZ && PZ.drawWorn) PZ.drawWorn(g, spr, x, y); else g.drawImage(spr, x, y); }

var PARTS = [], POPS = [];
function burst(x, y, n, cols){ if (RM) return; cols = cols || [P.gold, P.teal, P.cream, P.pink]; for (var i = 0; i < n; i++){ var a = Math.random() * Math.PI * 2, v = 30 + Math.random() * 60;
  PARTS.push({x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, life: .5 + Math.random() * .4, c: cols[i % cols.length]}); } if (PARTS.length > 160) PARTS.splice(0, PARTS.length - 160); }
function popup(x, y, t, col){ POPS.push({x: x, y: y, t: t, c: col || P.gold, life: 1}); if (POPS.length > 8) POPS.shift(); }

/* ---------- a game ---------- */
function newGame(mode){
  var deck = shuffle(deckOf(levelOf()).slice());
  G = {mode: mode, deck: deck, k: -1, score: 0, streak: 0, best: 0, right: 0, seen: 0, lives: TUNE.lives, clock: TUNE.clock, log: [],
    sub: "ready", t: 0, cur: null, bubbles: [], shot: null, judge: null, sink: TUNE.sink, aimT: 0, shake: 0, timeBonus: 0, end: "", run: 0};
  PARTS.length = 0; POPS.length = 0;
}
function countdown(){ if (!G || G.sub !== "ready" || G.t < .7) return 0; return Math.max(1, 3 - Math.floor((G.t - .7) / .9)); }
function nextSentence(){
  if (G.mode === "relaxed" && G.k + 1 >= TUNE.N) return over("ALL CLEAR!");
  G.k++;
  if (G.k >= G.deck.length){ G.deck = G.deck.concat(shuffle(G.deck.slice(0, G.k))); }
  var p = G.cur = G.deck[G.k], opts = shuffle(p.opts.slice());
  /* four bubbles in a loose diamond, each with its own bob */
  var spots = [[44, 104], [116, 100], [52, 156], [112, 152]];
  shuffle(spots);
  G.bubbles = opts.map(function(o, i){ var s = spots[i % 4]; return {t: o, ok: o === p.ok, x: s[0] + (Math.random() * 10 - 5), y: s[1] + (Math.random() * 8 - 4), ph: Math.random() * 6.28, r: 19, gone: 0, hit: 0}; });
  G.shot = null; G.judge = null; G.sub = "aim"; G.t = 0; G.aimT = 0; G.toast = "";
  renderSign(); renderBubbles(); renderNote(); syncBar();
  say((G.mode === "relaxed" ? "Sentence " + (G.k + 1) + " of " + TUNE.N + ". " : "") + plain(p.ja).replace("（　）", " blank ") + " " + p.en + ". Choose the particle that fits.");
  var b = layer.querySelector(".pp-b"); if (b && !R.coarse()) b.focus({preventScroll: true});
}
/* fire at bubble i: the seed flies from the chick, then the bubble pops */
function shoot(i){
  if (!G || G.sub !== "aim" || paused) return;
  var b = G.bubbles[i]; if (!b || b.gone) return;
  R.unlock(); R.sfx("launch");
  G.shot = {i: i, t: 0, x0: CX, y0: GY - 14, x1: b.x, y1: bob(b)}; G.sub = "fly"; G.t = 0;
  renderBubbles();
}
function bob(b){ return b.y + (RM ? 0 : Math.sin(b.ph + title.t * 2.2) * 2); }
function landed(){
  var s = G.shot, b = G.bubbles[s.i], p = G.cur, quick = G.mode === "timed" ? Math.max(0, Math.round(TUNE.pts.quick * (1 - G.aimT / 4))) : 0;
  G.seen++;
  if (b.ok){
    G.right++; G.streak++; G.best = Math.max(G.best, G.streak);
    var pts = TUNE.pts.right + Math.min((G.streak - 1) * TUNE.pts.streak, TUNE.pts.streakMax) + quick; G.score += pts;
    b.gone = 1; b.hit = 1; burst(b.x, bob(b), 18); popup(b.x, bob(b) - 6, "+" + pts, P.gold); R.sfx("pop", Math.min(G.streak, 8));
    G.bubbles.forEach(function(o){ if (!o.ok) o.gone = 2; });
    if (G.mode === "endless" && G.streak % TUNE.heal === 0 && G.lives < TUNE.maxLives){ G.lives++; popup(CX, GY - 30, "+1 EGG", P.pink); }
    G.judge = {ok: true, pick: b.t};
    say("Right! " + plain(p.ja).replace("（　）", p.ok) + " Plus " + pts + " points.");
  } else {
    G.streak = 0; b.gone = 2; b.hit = 2; burst(b.x, bob(b), 10, [P.stone2 || "#8a7a6a", P.cream]); R.sfx("wrong"); G.shake = .3;
    if (G.mode === "timed"){ G.clock = Math.max(0, G.clock - TUNE.penalty); popup(CX, FY + 8, "-" + TUNE.penalty + " SEC", P.pink); }
    if (G.mode === "endless"){ G.lives--; popup(CX, GY - 30, "-1 EGG", P.pink); }
    G.judge = {ok: false, pick: b.t};
    say("Not " + b.t + ". The answer is " + p.ok + ". " + plain(p.why));
  }
  G.log.push({id: p.id, ok: b.ok, pick: b.t});
  G.sub = "result"; G.t = 0;
  renderSign(); renderBubbles(); renderNote(); syncBar();
  if (G.mode === "endless" && G.lives <= 0) G.endAfter = true;
  if (G.mode === "timed" && G.clock <= 0) G.endAfter = true;
  var nx = document.getElementById("ppnext"); if (nx) nx.focus({preventScroll: true});
}
/* Endless: a bubble reached the ground before you chose */
function grounded(){
  var p = G.cur; G.seen++; G.streak = 0; G.lives--; G.shake = .3; R.sfx("wrong");
  G.bubbles.forEach(function(o){ o.gone = o.ok ? 0 : 2; });
  popup(CX, GY - 30, "-1 EGG", P.pink);
  G.judge = {ok: false, pick: null, late: true};
  G.log.push({id: p.id, ok: false, pick: null});
  G.sub = "result"; G.t = 0; if (G.lives <= 0) G.endAfter = true;
  say("Too slow. The answer is " + p.ok + ". " + plain(p.why));
  renderSign(); renderBubbles(); renderNote(); syncBar();
}
function next(){
  if (state !== "play" || paused || !G || G.t < .25) return;
  R.unlock();
  if (G.sub === "result"){ if (G.endAfter) over(G.mode === "timed" ? "TIME UP!" : "GAME OVER"); else nextSentence(); }
}
function over(label){
  if (G.sub === "end") return;
  G.end = label; G.sub = "end"; G.t = 0; AFX.musicStop(); AFX.duckMusic(1); R.session.off(); R.sfx(label === "ALL CLEAR!" ? "clear" : "lose");
  G.bubbles = []; renderBubbles(); renderNote(); syncBar(); signEl.innerHTML = "";
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time’s up." : "All clear!");
}

/* ---------- one fixed step ---------- */
function step(dt){
  title.t += dt;
  if (state !== "play" || paused || !G) return;
  G.t += dt; if (G.shake > 0) G.shake -= dt;
  for (var k = 0; k < PARTS.length; k++){ var q = PARTS[k]; if (q.life <= 0) continue; q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 120 * dt; }
  for (k = 0; k < POPS.length; k++){ var u = POPS[k]; if (u.life <= 0) continue; u.life -= dt * .9; u.y -= 14 * dt; }
  var sub = G.sub;
  if (sub === "ready"){ var cd = countdown(); if (cd && cd !== G.cd){ G.cd = cd; R.sfx("tick"); say(String(cd)); } if (G.t > 3.4) nextSentence(); return; }
  if (sub === "aim"){
    G.aimT += dt;
    if (G.mode === "timed"){ var before = Math.ceil(G.clock); G.clock -= dt; if (G.clock <= 10 && Math.ceil(G.clock) < before && G.clock > 0) R.sfx("tick"); if (G.clock <= 0){ G.clock = 0; over("TIME UP!"); return; } }
    if (G.mode === "endless"){
      var v = Math.min(TUNE.sinkMax, G.sink + G.k * TUNE.sinkMore);
      for (k = 0; k < G.bubbles.length; k++){ var b = G.bubbles[k]; b.y += v * dt; if (b.y + b.r >= FB){ grounded(); return; } }
    }
    return;
  }
  if (sub === "fly"){ G.shot.t += dt; if (G.shot.t >= TUNE.flight) landed(); return; }
  if (sub === "result"){ if (AUTO && G.t > 1.2) next(); return; }
  if (sub === "end"){ if (G.t > 1.8) results(); }
}

/* ---------- drawing ---------- */
function draw(now){
  var t = now / 1000;
  g.fillStyle = "#22140e"; g.fillRect(0, 0, W, H);
  /* the night sky with a few stars, the hill and the ground */
  g.fillStyle = "#3b2a22"; for (var s = 0; s < 14; s++){ var sx = (s * 37) % W, sy = 80 + (s * 53) % 100; if (RM || Math.floor(t * 1.5 + s) % 3) g.fillRect(sx, sy, 1, 1); }
  g.fillStyle = "#2d4a2a"; g.fillRect(0, FB, W, H - FB);
  g.fillStyle = "#7fb069"; g.fillRect(0, FB, W, 3); g.fillStyle = "#a9d18e"; for (var gx = 0; gx < W; gx += 6) g.fillRect(gx, FB - 1, 3, 1);
  if (state === "title"){ drawTitle(t); return; }
  var shx = G && G.shake > 0 && !RM ? Math.round(Math.sin(t * 60) * 2) : 0;
  g.save(); g.translate(shx, 0);
  sign(); hud();
  if (G){ bubbles(t); shotDraw(); chick(t); }
  g.restore();
  for (var k = 0; k < PARTS.length; k++){ var q = PARTS[k]; if (q.life <= 0) continue; g.fillStyle = q.c; g.fillRect(Math.round(q.x), Math.round(q.y), 2, 2); }
  for (k = 0; k < POPS.length; k++){ var u = POPS[k]; if (u.life <= 0) continue; txt(u.t, u.x, u.y, u.c, {align: "center", shadow: P.ink}); }
  if (G && G.sub === "ready"){ var cd = countdown(); big(cd ? String(cd) : "GET READY!", G.mode === "timed" ? "YOU HAVE 60 SECONDS." : G.mode === "endless" ? "HOW FAR CAN YOU GO?" : "TAKE YOUR TIME.", 120); }
  if (G && G.sub === "end") big(G.end, "", 120);
  bottomLine();
  if (paused){ g.fillStyle = "rgba(20,10,6,.55)"; g.fillRect(0, 0, W, H); }
}
function pad6(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
function hud(){
  g.fillStyle = "#1a0f0a"; g.fillRect(0, 0, W, 11);
  txt(pad6(G ? G.score : 0), 3, 2, P.gold);
  if (!G) return;
  if (G.mode === "timed"){ var c = Math.max(0, Math.ceil(G.clock)); txt(Math.floor(c / 60) + ":" + (c % 60 < 10 ? "0" : "") + (c % 60), W / 2, 2, c <= 10 ? P.pink : P.cream, {align: "center"}); }
  else if (G.mode === "relaxed") txt("NO. " + Math.min(G.k + 1, TUNE.N) + "/" + TUNE.N, W / 2, 2, P.cream, {align: "center"});
  else txt("NO. " + (G.k + 1), W / 2, 2, P.cream, {align: "center"});
  if (G.mode === "endless") for (var i = 0; i < Math.max(G.lives, 0); i++){ egg(W - 8 - i * 8, 2); }
  else if (G.streak > 1) txt("x" + G.streak, W - 3, 2, P.teal, {align: "right"});
}
function egg(x, y){ g.fillStyle = "#fffcf0"; g.fillRect(x + 1, y, 4, 1); g.fillRect(x, y + 1, 6, 5); g.fillRect(x + 1, y + 6, 4, 1); g.fillStyle = "#e9d9c2"; g.fillRect(x + 4, y + 3, 1, 3); }
/* the wooden sign the sentence hangs on (the words are HTML over it) */
function sign(){
  g.fillStyle = "#1a0f0a"; g.fillRect(3, SY + 1, W - 6, SH);
  g.fillStyle = "#fbf5ea"; g.fillRect(4, SY, W - 8, SH - 1);
  g.fillStyle = "#3b2419"; g.fillRect(4, SY, W - 8, 1); g.fillRect(4, SY + SH - 2, W - 8, 1); g.fillRect(4, SY, 1, SH - 1); g.fillRect(W - 5, SY, 1, SH - 1);
  g.fillStyle = "#8c5c3e"; g.fillRect(20, SY + SH - 1, 3, 4); g.fillRect(W - 23, SY + SH - 1, 3, 4);
}
function bubbles(t){
  G.bubbles.forEach(function(b, i){
    if (b.gone === 1) return;
    var y = bob(b), r = b.r, fade = b.gone === 2;
    if (G.sub === "result" && b.ok && !G.judge.ok){
      /* the right one glows */
      g.fillStyle = "rgba(242,207,107,.35)"; circ(b.x, y, r + 4);
    }
    g.fillStyle = fade ? "rgba(90,70,60,.5)" : "#7cc4c2"; circ(b.x, y, r);
    g.fillStyle = fade ? "rgba(60,45,38,.6)" : "#cfe7f7"; circ(b.x, y, r - 2);
    g.fillStyle = fade ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.85)"; g.fillRect(Math.round(b.x - r * .5), Math.round(y - r * .55), 4, 2); g.fillRect(Math.round(b.x - r * .6), Math.round(y - r * .4), 2, 3);
    if (!fade && !R.coarse()) txt(String(i + 1), b.x, y + r - 9, "#1f5a5c", {align: "center"});   /* the key that fires at it */
  });
}
function circ(x, y, r){ g.beginPath(); g.arc(Math.round(x), Math.round(y), r, 0, Math.PI * 2); g.fill(); }
function shotDraw(){
  if (!G.shot || G.sub !== "fly") return; var s = G.shot, f = Math.min(1, s.t / TUNE.flight);
  var x = s.x0 + (s.x1 - s.x0) * f, y = s.y0 + (s.y1 - s.y0) * f - Math.sin(f * Math.PI) * 10;
  g.fillStyle = "rgba(242,207,107,.4)"; for (var k = 1; k <= 3; k++){ var ff = Math.max(0, f - k * .08); g.fillRect(Math.round(s.x0 + (s.x1 - s.x0) * ff), Math.round(s.y0 + (s.y1 - s.y0) * ff - Math.sin(ff * Math.PI) * 10), 2, 2); }
  g.fillStyle = "#f2cf6b"; g.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3); g.fillStyle = "#3b2419"; g.fillRect(Math.round(x), Math.round(y), 1, 1);
}
function chick(t){
  var spr = SP.chick;
  if (G.sub === "result") spr = G.judge.ok ? (SP.happy || SP.chick) : (SP.bonk || SP.chick);
  else if (G.sub === "fly") spr = SP.wings || SP.chick;
  else if (!RM && Math.floor(t * 2) % 2) spr = SP.step || SP.chick;
  if (spr) worn(spr, CX - 10, GY - 18);
  if (SP.mugi) g.drawImage(SP.mugi, 6, GY - 26, 20, 32);
  /* the aim line to the bubble you're on (keyboard focus) */
  var f = document.activeElement && document.activeElement.classList && document.activeElement.classList.contains("pp-b") ? +document.activeElement.getAttribute("data-i") : -1;
  if (G.sub === "aim" && f > -1 && G.bubbles[f] && !RM){ var b = G.bubbles[f], y = bob(b); g.fillStyle = "rgba(242,207,107,.6)"; for (var k = 1; k < 8; k++){ var ff = k / 8; g.fillRect(Math.round(CX + (b.x - CX) * ff), Math.round(GY - 14 + (y - GY + 14) * ff), 1, 1); } }
}
function big(t, sub, y){ g.fillStyle = "rgba(34,20,14,.9)"; g.fillRect(0, y - 6, W, sub ? 34 : 24); R.text(g, t, W / 2, y, P.gold, {align: "center", scale: 2, shadow: P.ink}); if (sub) txt(sub, W / 2, y + 17, P.cream, {align: "center"}); }
function bottomLine(){
  g.fillStyle = "#1a0f0a"; g.fillRect(0, H - 11, W, 11);
  var t = !G ? "" : G.sub === "aim" ? (R.coarse() ? "TAP THE BUBBLE THAT FITS" : "CLICK OR PRESS 1-4") : G.sub === "result" || G.sub === "fly" || G.sub === "end" ? "" : "";
  if (t) txt(t, W / 2, H - 9, P.stone3 || "#b8a48c", {align: "center"});
}
function drawTitle(t){
  R.text(g, "PARTICLE", W / 2, 14, P.cream, {align: "center", scale: 2, shadow: P.ink});
  R.text(g, "POP!", W / 2, 34, P.gold, {align: "center", scale: 3, shadow: P.ink});
  /* a demo: は bubble floats, the chick fires, it pops */
  var cyc = RM ? 0 : t % 3.2, spots = [[46, 96, "は"], [114, 92, "が"], [54, 140, "を"], [110, 136, "に"]];
  spots.forEach(function(s, i){
    var popped = i === 2 && cyc > 1.6 && cyc < 2.6; if (popped) return;
    var y = s[1] + (RM ? 0 : Math.sin(t * 2 + i) * 2);
    g.fillStyle = "#7cc4c2"; circ(s[0], y, 17); g.fillStyle = "#cfe7f7"; circ(s[0], y, 15);
    g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(s[0] - 9, Math.round(y) - 10, 4, 2);
  });
  if (!RM && cyc > 1.2 && cyc < 1.6){ var f = (cyc - 1.2) / .4; g.fillStyle = "#f2cf6b"; g.fillRect(Math.round(CX + (54 - CX) * f), Math.round(GY - 14 + (140 - GY + 14) * f), 3, 3); }
  if (!RM && cyc > 1.6 && cyc < 1.7) burst(54, 140, 3);
  for (var k = 0; k < PARTS.length; k++){ var q = PARTS[k]; if (q.life <= 0) continue; q.life -= 1 / 60; q.x += q.vx / 60; q.y += q.vy / 60; q.vy += 2; g.fillStyle = q.c; g.fillRect(Math.round(q.x), Math.round(q.y), 2, 2); }
  if (SP.chick) worn(cyc > 1.6 && cyc < 2.6 ? (SP.happy || SP.chick) : SP.chick, CX - 10, GY - 18);
  if (SP.mugi) g.drawImage(SP.mugi, 6, GY - 26, 20, 32);
}

/* ---------- the HTML layer: the sentence on the sign, the bubbles' labels (buttons), Mugi's note, Next ---------- */
function place(el, x, y, w, h){
  var r = cv.getBoundingClientRect(), s = scr.getBoundingClientRect(), k = r.width / W;
  el.style.left = Math.round(r.left - s.left + x * k) + "px"; el.style.top = Math.round(r.top - s.top + y * k) + "px";
  if (w != null) el.style.width = Math.round(w * k) + "px"; if (h != null) el.style.height = Math.round(h * k) + "px";
  return k;
}
function renderSign(){
  if (!G || !G.cur){ signEl.innerHTML = ""; return; }
  var p = G.cur, done = G.sub === "result";
  var len = plain(p.ja).length;   /* a long sentence gets a smaller size, so no lone character wraps onto a line of its own */
  signEl.innerHTML = '<p class="pp-ja' + (len > 24 ? ' xl' : len > 18 ? ' l' : '') + '" lang="ja">' + sentHTML(p, done ? p.ok : null, done && !G.judge.ok ? "fix" : "in") + '</p><p class="pp-en">' + esc(p.en) + '</p>';
}
function renderBubbles(){
  var box = layer.querySelector(".pp-bs");
  if (!G || (G.sub !== "aim" && G.sub !== "fly")){ box.innerHTML = ""; return; }
  box.innerHTML = G.bubbles.map(function(b, i){ return b.gone ? '' : '<button type="button" class="pp-b" data-i="' + i + '" lang="ja"' + (G.sub === "fly" ? ' disabled' : '') + ' aria-label="' + (i + 1) + ': ' + esc(b.t) + '">' + esc(b.t) + '</button>'; }).join("");
}
function renderNote(){
  if (!G || G.sub !== "result"){ noteEl.hidden = true; noteEl.innerHTML = ""; return; }
  var p = G.cur, j = G.judge;
  noteEl.hidden = false; noteEl.className = "pp-note " + (j.ok ? "ok" : "no");
  noteEl.innerHTML = '<b>' + (j.ok ? "Right! " : j.late ? "Too slow! " : "Not " + '<span lang="ja">' + esc(j.pick) + '</span>. ') + '</b>' +
    (j.ok ? '<span lang="ja">' + esc(p.ok) + '</span> fits. ' : 'The answer is <span lang="ja">' + esc(p.ok) + '</span>. ') + esc(stripMd(p.why));
}
function stripMd(s){ return String(s).replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*]+)\*/g, "$1").replace(/\[([^\]]+)\]\{[^}]+\}/g, "$1"); }
function syncBar(){ barEl.hidden = !(state === "play" && G && G.sub === "result" && !paused); }
function layout(){
  if (!G){ return; }
  place(signEl, 6, SY + 1, W - 12, SH - 3);
  var k = place(layer.querySelector(".pp-bs"), 0, 0, W, H);
  layer.querySelector(".pp-bs").style.height = Math.round(H * k) + "px";
  [].forEach.call(layer.querySelectorAll(".pp-b"), function(el){ var b = G.bubbles[+el.getAttribute("data-i")]; if (!b) return; var d = (b.r * 2 - 4) * k;
    el.style.left = Math.round((b.x - b.r + 2) * k) + "px"; el.style.top = Math.round((bob(b) - b.r + 2) * k) + "px"; el.style.width = el.style.height = Math.round(d) + "px";
    el.style.fontSize = Math.round(Math.min(d * .42, d * 1.5 / Math.max(1.6, b.t.length * 1.05))) + "px"; });
  place(noteEl, 6, FY + 2, W - 12, null);
  place(barEl, 6, GY - 4, W - 12, 24);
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
  if (b){ R.sfx("pause"); AFX.musicStop(); R.session.off(); say("Paused."); var rb = document.getElementById("resume"); if (rb) rb.focus({preventScroll: true}); }
  else { R.session.on(); AFX.musicStart(song()); say("Game resumed."); cv.focus({preventScroll: true}); }
}
function howHTML(){
  return '<p class="rg-keys">' + (R.coarse() ? 'Tap the bubble with the particle that fits the gap. After each answer, tap <b>Next</b>.' :
    'Click a bubble, or press its number <kbd>1</kbd>–<kbd>4</kbd>. <kbd>Space</kbd> or <kbd>Enter</kbd> goes on after an answer. <kbd>P</kbd> pauses.') + '</p>';
}
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume"><span aria-hidden="true">▶ </span>Resume</button>' + howHTML() +
    '<p class="rg-keys">Each sentence has one gap. Particles like <span lang="ja">は</span>, <span lang="ja">が</span>, <span lang="ja">を</span> and <span lang="ja">に</span> show what each word does in the sentence. Read the whole sentence and the English, then pop the particle that fits.</p>' +
    '<div class="mrow"><button class="btn" id="quit">Game menu</button><a class="btn" href="index.html" id="back2" aria-label="Back to the Arcade"><span aria-hidden="true">‹ </span>Arcade</a></div></div>';
}
function start(){
  R.unlock();
  if (!deckOf(levelOf()).length){ say("The sentences didn’t load. Check your connection and try again."); return; }
  R.sfx("start"); state = "play"; paused = false; var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false;
  panelPlay(); newGame(modeOf()); layer.hidden = false; R.play(true); AFX.musicStart(song()); R.session.on(); cv.focus({preventScroll: true}); screen.fit(); sizeCrt(); window.scrollTo(0, 0);
}
function toTitle(){ state = "title"; paused = false; G = null; AFX.musicStop(); R.play(false); layer.hidden = true; signEl.innerHTML = ""; renderNote(); syncBar(); var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false; panelTitle(); screen.fit(); sizeCrt(); }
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
    '<div><h2 id="lv-l">Level</h2></div><div class="segs" role="group" aria-labelledby="lv-l">' + LEVELS.map(function(x){ return '<button type="button" data-plv="' + x[0] + '" aria-pressed="' + (x[0] === levelOf()) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<div><h2 id="md-l">Mode</h2></div><div class="segs" role="group" aria-labelledby="md-l">' + MODES.map(function(x){ return '<button type="button" data-pmode="' + x[0] + '" aria-pressed="' + (x[0] === m) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" aria-live="polite">' + esc(row[2]) + '</p>' +
    '<div class="rg-best"><span>MUGI’S BEST <b>' + AFX.num(AFX.mugiScore(store(), BOARD[m])) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    '<div class="rg-go"><button class="btn primary" id="start">START<span aria-hidden="true"> ▶</span></button></div>' +
    '<p class="intro">A Japanese sentence with one gap hangs on the sign, with its English under it. Particle bubbles float in the field: <b>pop the one that fits</b>, and the chick fires a seed at it. The right particle drops into the gap. If you pick a wrong one, Mugi explains why it doesn’t fit, and the game waits until you tap <b>Next</b>.</p>' +
    '<div class="rg-opts">' + R.crtOpt(crtOn()) + '</div>' + howHTML();
  if (startCard) startCard.refresh();
}
function panelPlay(){ document.getElementById("pz").hidden = false; document.getElementById("pz").innerHTML = PAUSE_SVG; document.getElementById("panel").innerHTML = ""; }
function sizeCrt(){ if (scr) scr.classList.toggle("crt-on", crtOn()); }
function results(){
  state = "res"; paused = false; AFX.musicStop(); R.session.off(); R.play(false); layer.hidden = true; syncBar();
  var st = store(), key = BOARD[G.mode], prev = AFX.top(st, key), isBest = G.score > 0 && (prev == null || G.score > prev), first = prev == null && G.score > 0;
  var entry = G.score > 0 ? AFX.add(st, key, G.score) : null; ICA.save();
  var n = G.log.length, acc = n ? Math.round(100 * G.right / n) : 0, grade = AFX.grade(G.right, n, 10), base = "../";
  AFX.sfx(isBest ? "best" : G.right === n ? "clear" : "end");
  var mood = (isBest && !first) || grade === "S" || grade === "A" ? "yay" : grade === "B" ? "hello" : "think";
  var line = grade === "S" ? "Every particle in its place. Great work!" + (isBest && !first ? " And a new best!" : "") : first ? "First score saved! Play again to beat it." : isBest ? "New best! Your particles are getting sharp." :
    grade === "A" ? "So close! Check the sentence or two below." : grade === "B" ? "Nice work. Mugi’s notes below explain the tricky ones." : "Good practice. Read the whole sentence first: who does what, to what, where?";
  var BY = {}; deckOf(levelOf()).forEach(function(p){ BY[p.id] = p; });
  var rows = G.log.map(function(x){ var p = BY[x.id]; if (!p) return "";
    return '<li class="' + (x.ok ? "ok" : "no") + '"><span class="pp-rs" lang="ja">' + sentHTML(p, p.ok, "in") + '</span><span class="pp-re">' + esc(p.en) + '</span>' +
      (x.ok ? '' : '<span class="pp-rw">' + (x.pick ? 'You picked <span lang="ja">' + esc(x.pick) + '</span>. ' : 'Too slow. ') + esc(stripMd(p.why)) + '</span>') + '</li>'; }).join("");
  var label = G.mode === "endless" ? "ENDLESS · " + n + " SENTENCES" : G.mode === "timed" ? "TIME ATTACK" : "NORMAL";
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh" data-nosay><h2 class="rt" id="rh">PARTICLE POP · ' + esc(levelOf()) + ' · ' + esc(label) + '</h2>' +
    '<div class="endl' + (G.end === "ALL CLEAR!" ? '' : ' out') + '">' + esc(G.end) + '</div>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow"><div class="grade"><span class="sr-only">Grade </span>' + grade + '</div><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>' +
    G.right + ' of ' + n + ' right · accuracy ' + acc + '%' + (G.best > 1 ? '<br>best streak: ' + G.best + ' in a row' : '') + '</div></div>' +
    '<div class="rg-rules pp-list"><h3>YOUR SENTENCES</h3><ol>' + rows + '</ol></div>' +
    '<div class="rg-board" aria-label="Top five"><h3>PARTICLE POP · ' + esc(MODES.filter(function(m){ return m[0] === G.mode; })[0][1].toUpperCase()) + ' · TOP 5</h3>' + AFX.boardRows(st, key, entry, base) + '</div>' +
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
  d.innerHTML = '<h2 id="qdt">Quit Particle Pop?</h2><p>Your score for this game won’t be saved.</p><div class="row"><button class="btn" value="stay" autofocus>Keep playing</button><button class="btn primary" value="quit">Quit</button></div>';
  document.body.appendChild(d);
  d.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) d.close(b.value); });
  d.addEventListener("close", function(){ var v = d.returnValue; d.parentNode.removeChild(d); if (v === "quit"){ AFX.musicStop(); R.session.off(); then(); } else cv.focus({preventScroll: true}); });
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}
function typing(t){ return t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable); }

function mount(){
  app = document.getElementById("app");
  app.innerHTML = '<div class="rg-bar"><a class="btn small bk" href="index.html" id="back">‹ Arcade</a><span class="gt">PARTICLE POP</span>' +
    '<button class="iconbtn" id="pz" aria-label="Pause" aria-pressed="false" hidden>' + PAUSE_SVG + '</button><span id="sndw" style="display:contents">' + sndBtns() + '</span></div>' + R.session.card("../") +
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="0" role="img" aria-label="Particle Pop game screen. A Japanese sentence with a gap is on the sign; the particle bubbles are buttons under it." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div>' +
    '<div class="pp-layer" id="layer" hidden data-nosay><div class="pp-sign" id="sign" aria-live="off"></div><div class="pp-bs" role="group" aria-label="Particles"></div><p class="pp-note" id="note" hidden aria-live="polite"></p>' +
    '<div class="pp-bar" id="ppbar" hidden><button type="button" class="pp-next" id="ppnext">Next<span aria-hidden="true"> ▶</span></button></div></div>' +
    '<div class="rg-menu" id="menu" hidden></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p>' +
    '<section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = document.getElementById("cv"); scr = document.getElementById("scr"); live = document.getElementById("live");
  layer = document.getElementById("layer"); signEl = document.getElementById("sign"); noteEl = document.getElementById("note"); barEl = document.getElementById("ppbar");
  var cab = document.getElementById("cab");
  screen = R.Screen(cv, W, H, {box: scr, overlays: [scr.querySelector(".crt")],
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});
  g = screen.ctx; sprites();
  layer.addEventListener("click", function(e){
    var b = e.target.closest(".pp-b"); if (b){ shoot(+b.getAttribute("data-i")); return; }
    if (e.target.closest("#ppnext")) next();
  });
  document.addEventListener("keydown", function(e){
    if (e.altKey || e.ctrlKey || e.metaKey || typing(e.target) || document.querySelector("dialog[open]") || document.getElementById("sheetbg")) return;
    var k = e.key;
    if ((k === "p" || k === "P" || k === "Escape") && state === "play"){ setPaused(!paused); e.preventDefault(); return; }
    if (paused || state !== "play" || !G) return;
    if (G.sub === "aim" && /^[1-4]$/.test(k)){ e.preventDefault(); shoot(+k - 1); return; }
    if ((k === " " || k === "Enter") && G.sub === "result"){ var ae = document.activeElement; if (ae && ae.tagName === "A") return; e.preventDefault(); next(); }
  });
  startCard = R.StartCard(scr, cv, {
    groups: function(){ return [
      {label: "Level", opts: LEVELS, cur: levelOf(), set: function(l){ setLevel(l); panelTitle(); }},
      {label: "Mode", opts: MODES.map(function(x){ return [x[0], x[1]]; }), cur: modeOf(), set: function(m){ setMode(m); panelTitle(); }}]; },
    hint: function(){ return MODES.filter(function(x){ return x[0] === modeOf(); })[0][2]; },
    note: function(){ var b = AFX.top(store(), BOARD[modeOf()]); return b != null ? "Your best: " + AFX.num(b) : ""; },
    start: function(){ start(); }});
  loop = R.Loop(step, function(t){ draw(t); screen.present(); if (state === "play" && G && !paused) layout(); startCard.frame(state === "title"); }); loop.start();
  panelTitle(); sizeCrt();
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ setPaused(true); loop.stop(); } else loop.start(); });
  root.addEventListener("blur", function(){ if (state === "play") setPaused(true); });
  ICA.onSheet = function(open){ if (open && state === "play") setPaused(true); };
  ICA.onSettings = function(k){ if (k === "sound" || k === "vol"){ syncSnd(); AFX.applyVolume(); if (!AFX.soundOn()) AFX.musicStop(); } };
  app.addEventListener("click", function(e){
    var t;
    if ((t = e.target.closest("[data-pmode]"))){ setMode(t.getAttribute("data-pmode")); R.sfx("tick"); panelTitle(); return; }
    if ((t = e.target.closest("[data-plv]"))){ setLevel(t.getAttribute("data-plv")); R.sfx("tick"); panelTitle(); return; }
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
/* the song: the Arcade's own "drive" for now (the owner hears new music before it goes live) */
function song(){ return "drive"; }

root.ParticlePop = {mount: mount, TUNE: TUNE,
  _auto: function(b){ AUTO = !!b; }, _g: function(){ return G; }, _state: function(){ return state; }, _shoot: shoot, _next: next,
  _new: function(mode){ setMode(mode); start(); },
  _run: function(secs, bot){ var n = Math.round(secs * 120); for (var k = 0; k < n && state === "play"; k++){ if (bot) bot(G, 1 / 120); step(1 / 120); } return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);

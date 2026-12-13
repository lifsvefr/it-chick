/* IT CHICK Academy · Arcade prizes (Dec 2026).
   Tickets come from arcade runs and are spent at the Prize Counter (arcade/prizes.html) on:
     music   game tunes, Mugi's mixes and the music-room loops, played in the counter's music player
     sticker pixel stickers for the chick, up to 3 shown on the Arcade home
     hat     one hat for the chick. DATA HOOK ONLY for the games: ICAPrizes.hat() gives {id, name, rows, pal, anchor}
             (rows: one character a pixel, pal: character -> color, anchor: the hat's bottom row sits on the chick's
             head row 4 of the 20 x 20 ChickPix chick, centered on x = 10). The games draw it with ICAPrizes.dress() / drawWorn().
   Earning (one hook: ArcadeFX.add() in shared/arcadefx.js calls ICAPrizes.earn(boardKey, score, {best}) after every scored run):
     1 ticket for the run + score tickets (score / the game's unit, at most 6) + 2 for a new personal best
     + 5 once a day for the first scored run (DAILY BONUS). After 60 tickets in a day each run gives 1 (no grinding).
     The same board and score twice within 2 s counts once (a results screen drawn twice).
   Store: localStorage "itchick-prizes-v1" (its own key, not the academy store); every read and write is in try/catch and the
   counter keeps working in memory when storage is blocked. */
(function(root){
"use strict";
if (root.ICAPrizes) return;
var P = {}, KEY = "itchick-prizes-v1", mem = null;
P.KEY = KEY;
P.RULES = {perRunMax: 6, bestBonus: 2, dailyBonus: 5, dayCap: 60};

/* ---------- catalog ---------- */
/* music: src = a game script that brings its own tune (loaded only when that tune is played) */
P.MUSIC = [
  {id: "drive", name: "Arcade Drive", from: "Blitz", group: "game", price: 0},
  {id: "quiz", name: "Quiz Time", from: "Practice", group: "game", price: 12},
  {id: "boss", name: "Boss Battle", from: "Boss Battle", group: "game", price: 15},
  {id: "sprint", name: "Word Sprint", from: "Word Sprint", group: "game", price: 12},
  {id: "think", name: "Think Tank", from: "Kanji Match", group: "game", price: 12},
  {id: "rain", name: "Kana Rain", from: "Kana Rain", group: "game", price: 12},
  {id: "pop", name: "Particle Pop", from: "Particle Pop", group: "game", price: 12},
  {id: "keys", name: "Kana Keys", from: "Kana Keys", group: "game", price: 12},
  {id: "pulse", name: "Listening Booth", from: "Listening Booth", group: "game", price: 10},
  /* the four new games: "song" is the tune the game really plays (13 Dec 2026). Their old tunes only played if the
     newer music failed to load, so they left the list; the item ids stay so nothing anyone bought is lost. */
  {id: "prism", song: "prism-mix", name: "Dye Shed", from: "Dye Shed", group: "game", price: 15, src: "colormatch.js"},
  {id: "swarm", song: "mix-amber", name: "Bug Hunt", from: "Bug Hunt", group: "game", price: 15},
  {id: "epoch", song: "mix-lofirun", name: "Which Came First?", from: "Which Came First?", group: "game", price: 15},
  {id: "coop", song: "mix-quest-calm", name: "Coop Corners", from: "Coop Corners", where: "Plays in Coop Corners while you play", group: "game", price: 15},
  {id: "mix-quest", name: "Coop Corners: between fields", from: "Coop Corners", where: "Plays in Coop Corners between fields", group: "game", price: 15},
  {id: "st-quest", name: "Pocket Quest", group: "room", price: 18},
  {id: "st-lofirun", name: "Lo-fi Run", group: "room", price: 18},
  {id: "st-amberroad", name: "Amber Road", group: "room", price: 18},
  {id: "st-crossbell", name: "Crossbell", group: "room", price: 18},
  {id: "st-dorian", name: "Dorian Dash", group: "room", price: 18},
  {id: "st-steady", name: "Steady Mind", group: "room", price: 18},
  {id: "st-nightdrive", name: "Night Drive", group: "room", price: 18},
  {id: "st-focus", name: "Quiet Focus", group: "room", price: 18},
  {id: "st-lofi", name: "Study Loop", group: "room", price: 18},
  {id: "st-jig", name: "Highland Jig", group: "room", price: 18},
  {id: "st-bells", name: "Bell Groove", group: "room", price: 18},
  {id: "st-huayno", name: "Andean Huayno", group: "room", price: 18},
  {id: "st-anatolian", name: "Anatolian 9/8", group: "room", price: 18},
  {id: "st-pelog", name: "Pelog Cycle", group: "room", price: 18}
];
/* pixel palette: ChickPix colors plus a few for the prizes */
var PAL = {K: "#3b2419", F: "#8c5c3e", Y: "#ffd65c", y: "#ecaa3e", O: "#f28434", P: "#f6968c", p: "#d9644a", W: "#fffcf0", c: "#e2cfae",
  M: "#d9a640", G: "#86c072", g: "#3f7a46", B: "#5b93c6", b: "#cfe7f7", T: "#7cc4c2", t: "#1f5a5c", R: "#e0583a", L: "#c0a8cc"};
P.PAL = PAL;
P.STICKERS = [
  {id: "s-heart", name: "Heart", price: 8, rows: [".KK.KK.", "KPWKPPK", "KPPPPPK", "KPPPPPK", ".KPPPK.", "..KPK..", "...K..."]},
  {id: "s-seed", name: "Seed", price: 8, rows: ["..K.K.", "...K..", ".KKKK.", "KMYMMK", "KYMMMK", "KMMMMK", "KMMyMK", ".KMMK.", "..KK.."]},
  {id: "s-egg", name: "Egg", price: 10, rows: ["..KKK..", ".KWWWK.", "KWWWWWK", "KWWWWWK", "KWWWWcK", "KWWWWcK", "KcWWWcK", ".KcccK.", "..KKK.."]},
  {id: "s-star", name: "Gold star", price: 12, rows: ["....K....", "...KYK...", "..KYYYK..", "KKKYYYKKK", "KYYYWYYYK", ".KYYYYYK.", "..KYYYK..", ".KYYKYYK.", ".KYK.KYK.", ".KK...KK."]},
  {id: "s-yarn", name: "Yarn ball", price: 12, rows: ["..KKKK..", ".KPpPPK.", "KPPpPPPK", "KpPPpPPK", "KPpPPpPK", "KPPpPPpK", ".KPPpPK.", "..KKKKpK", ".......K"]},
  {id: "s-sprout", name: "Sprout", price: 12, rows: [".KK..KK.", "KGGKKGGK", "KGgGKgGK", ".KKGGKK.", "...KgK..", "...KgK..", ".KKKKKKK", ".KFFFFFK", "..KKKKK."]},
  {id: "s-note", name: "Music note", price: 14, rows: ["...KK..", "...KYK.", "...KYYK", "...KKYK", "...K.KK", ".KKK...", "KYYK...", "KYYK...", ".KK...."]},
  {id: "s-mug", name: "Cocoa mug", price: 14, rows: [".K.K....", "..K.K...", "KKKKKK..", "KWWWWKKK", "KWFFWK.K", "KWWWWKKK", "KWWWWK..", ".KKKK..."]},
  {id: "s-disk", name: "Floppy disk", price: 16, rows: ["KKKKKKK.", "KBWWWBBK", "KBWWWBBK", "KBBBBBBK", "KBccccBK", "KBcKKcBK", "KBccccBK", "KKKKKKKK"]},
  {id: "s-bug", name: "Pixel bug", price: 16, rows: [".K...K.", "..KKK..", ".KGGGK.", "KGKGKGK", "KGGGGGK", "KGKGKGK", ".KGGGK.", "K.KKK.K"]},
  {id: "s-paw", name: "Cat paw", price: 18, rows: [".KK.KK.", "KPPKPPK", ".KK.KK.", "..KKK..", ".KPPPK.", "KPPPPPK", "KPPPPPK", ".KKKKK."]},
  {id: "s-trophy", name: "Trophy", price: 30, rows: ["KKKKKKKKK", "KYYYWYYYK", "KKYYWYYKK", "K.KYYYK.K", ".KKYYYKK.", "...KYK...", "...KyK...", "..KKKKK..", "..KyyyK..", "..KKKKK.."]}
];
P.HATS = [
  {id: "h-straw", name: "Straw hat", price: 30, rows: ["....KKKKKK....", "...KMMMMMMK...", "...KOOOOOOK...", ".KKMMMMMMMMKK.", "KMMMMMMMMMMMMK", ".KKKKKKKKKKKK."]},
  {id: "h-flowers", name: "Flower crown", price: 30, rows: [".KPK.KYK.KPK.", "KPYPKYWYKPYPK", "KgGGGGGGGGGgK", ".KKKKKKKKKKK."]},
  {id: "h-beanie", name: "Teal beanie", price: 35, rows: [".....KK.....", "....KWWK....", "..KKKKKKKK..", ".KTTTTTTTTK.", "KTTtTTtTTtTK", "KWWWWWWWWWWK", "KKKKKKKKKKKK"]},
  {id: "h-party", name: "Party hat", price: 35, rows: ["...Y...", "..KYK..", "..KPK..", ".KBBBK.", ".KPPPK.", "KBBBBBK", "KKKKKKK"]},
  {id: "h-crown", name: "Gold crown", price: 60, rows: ["K....KK....K", "KYK.KYYK.KYK", "KYYKYYYYKYYK", "KYRYYbbYYRYK", "KyyyyyyyyyyK", "KKKKKKKKKKKK"]}
];
var BY = {};
P.MUSIC.forEach(function(x){ x.kind = "music"; BY[x.id] = x; });
P.STICKERS.forEach(function(x){ x.kind = "sticker"; BY[x.id] = x; });
P.HATS.forEach(function(x){ x.kind = "hat"; BY[x.id] = x; });
P.item = function(id){ return BY[id] || null; };
/* the old "Mugi's mixes" that became the game tunes above: owning one now means owning the game tune; anyone who
   bought both gets the mix's 25 tickets back */
var MERGED = {"mix-amber": "swarm", "mix-lofirun": "epoch", "prism-mix": "prism"};

/* ---------- store ---------- */
function blank(){ return {v: 1, tickets: 0, earned: 0, spent: 0, day: "", dayEarned: 0, bonusDay: "", own: {drive: 1}, wear: {hat: null, stickers: []}, log: [], last: null}; }
function int(n){ n = Math.floor(+n); return isFinite(n) && n > 0 ? n : 0; }
function fill(s){
  var b = blank(); if (!s || typeof s !== "object") return b;
  for (var k in b) if (s[k] === undefined || s[k] === null && k !== "last") s[k] = b[k];
  s.tickets = int(s.tickets); s.earned = int(s.earned); s.spent = int(s.spent); s.dayEarned = int(s.dayEarned);
  if (typeof s.own !== "object" || Array.isArray(s.own)) s.own = {drive: 1};
  s.own.drive = 1;
  for (var old in MERGED) if (s.own[old]){ if (s.own[MERGED[old]]) s.tickets += 25; else s.own[MERGED[old]] = 1; delete s.own[old]; }
  if (!s.wear || typeof s.wear !== "object") s.wear = {hat: null, stickers: []};
  if (!Array.isArray(s.wear.stickers)) s.wear.stickers = [];
  s.wear.stickers = s.wear.stickers.filter(function(id, i, a){ return BY[id] && BY[id].kind === "sticker" && s.own[id] && a.indexOf(id) === i; }).slice(0, 3);
  if (!s.wear.hat || !(BY[s.wear.hat] && BY[s.wear.hat].kind === "hat" && s.own[s.wear.hat])) s.wear.hat = null;
  if (!Array.isArray(s.log)) s.log = [];
  return s;
}
P.load = function(){
  if (mem) return mem;
  var s = null; try { s = JSON.parse(root.localStorage.getItem(KEY)); } catch(e){ s = null; }
  mem = fill(s); return mem;
};
P.save = function(){ try { root.localStorage.setItem(KEY, JSON.stringify(mem)); } catch(e){} emit(); };
P._reset = function(){ mem = null; };   /* tests: forget the copy in memory and read the store again */
var subs = [];
P.on = function(fn){ subs.push(fn); };
function emit(){ subs.forEach(function(fn){ try { fn(mem); } catch(e){} }); }

function today(d){ d = d || new Date(); var m = d.getMonth() + 1, x = d.getDate(); return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (x < 10 ? "0" : "") + x; }
P.today = today;

/* ---------- earning ---------- */
/* score points for one ticket, by board family (the part before the dot) */
var UNIT = {practice: 2, today: 400, blitz: 400, survival: 400, boss: 400, mix: 400,
  sprint: 80, match: 80, rain: 80, type: 80, pop: 80, build: 80, listen: 80, echo: 80, beat: 300,
  color: 1500, colorplay: 1500, bug: 1500, timeline: 1500, coop: 1500, coopplay: 1500, stress: 1000};
P.UNIT = UNIT;
function fam(key){ return String(key || "").split(".")[0]; }
/* tickets for a score, before the bonuses and the day cap */
P.quote = function(key, score){
  var s = +score; if (!isFinite(s) || s <= 0) return 0;
  var f = fam(key), tier;
  if (f === "pairs") tier = Math.floor((90 - s) / 12);              /* Pair Up: seconds, lower is better */
  else tier = Math.floor(s / (UNIT[f] || 500));
  if (!isFinite(tier) || tier < 0) tier = 0;
  return 1 + Math.min(P.RULES.perRunMax, tier);
};
P.earn = function(key, score, o){
  o = o || {}; var st = P.load(), now = Date.now(), d = today(), s = +score;
  if (!isFinite(s) || s <= 0) return null;
  if (st.last && st.last.k === String(key) && st.last.s === s && now - st.last.t < 2000) return null;
  st.last = {k: String(key), s: s, t: now};
  if (st.day !== d){ st.day = d; st.dayEarned = 0; }
  var base = P.quote(key, s), best = o.best ? P.RULES.bestBonus : 0, daily = st.bonusDay !== d ? P.RULES.dailyBonus : 0;
  var room = Math.max(0, P.RULES.dayCap - st.dayEarned), n = Math.max(1, Math.min(base + best, room));
  if (daily) st.bonusDay = d;
  var total = int(n + daily);
  st.tickets += total; st.earned += total; st.dayEarned += total;
  st.log.unshift({k: String(key), n: total, b: daily ? 1 : 0, t: now}); st.log = st.log.slice(0, 8);
  P.save();
  var r = {n: total, run: n, best: best && n > 1 ? best : 0, daily: daily, capped: room < base + best, tickets: st.tickets};
  toast(r); return r;
};
P.tickets = function(){ return P.load().tickets; };
/* "1 ticket", "0 tickets", "7 tickets" (P.tk(n, true) types capitals; the toast and strip now type sentence case and let CSS show capitals) */
P.tk = function(n, caps){ var w = n === 1 ? "ticket" : "tickets"; return n + " " + (caps ? w.toUpperCase() : w); };

/* ---------- spending and wearing ---------- */
P.owns = function(id){ return !!P.load().own[id]; };
P.canBuy = function(id){ var it = BY[id]; return !!it && !P.owns(id) && P.load().tickets >= it.price; };
P.buy = function(id){
  var it = BY[id], st = P.load(); if (!it || st.own[id] || st.tickets < it.price) return false;
  st.tickets -= it.price; st.spent += it.price; st.own[id] = 1;
  if (it.kind === "hat" && !st.wear.hat) st.wear.hat = id;
  if (it.kind === "sticker" && st.wear.stickers.length < 3) st.wear.stickers.push(id);
  P.save(); return true;
};
P.wearing = function(){ var w = P.load().wear; return {hat: w.hat, stickers: w.stickers.slice()}; };
P.wear = function(id){
  var it = BY[id], st = P.load(); if (!it || !st.own[id]) return false;
  if (it.kind === "hat") st.wear.hat = id;
  else if (it.kind === "sticker"){ if (st.wear.stickers.indexOf(id) < 0){ if (st.wear.stickers.length >= 3) st.wear.stickers.shift(); st.wear.stickers.push(id); } }
  else return false;
  P.save(); return true;
};
P.unwear = function(id){
  var st = P.load(); if (st.wear.hat === id) st.wear.hat = null;
  st.wear.stickers = st.wear.stickers.filter(function(x){ return x !== id; }); P.save(); return true;
};
/* the data hook for the games (Coop Corners): the hat the chick wears, or null */
P.hat = function(){ var id = P.load().wear.hat, it = id && BY[id]; return it ? {id: it.id, name: it.name, rows: it.rows, pal: PAL, anchor: {headRow: 4, centerX: 10}} : null; };

/* the games' hook (Dec 2026): a chick sprite (a 20 x 20 ChickPix canvas, or a mirrored copy) wearing the hat, as a new
   20 x 26 canvas with the chick at y = 6 (the head tuft taken off under the hat) and the hat's bottom row on the chick's
   row 4, centered. Draw it 6 chick px higher than the plain sprite (dress.PAD). null when no hat is worn. Cached. */
var dressed = typeof WeakMap === "function" ? new WeakMap() : null;
P.dress = function(spr, hatId){
  var id = hatId !== undefined ? hatId : P.load().wear.hat, it = id && BY[id];
  if (!it || it.kind !== "hat" || !spr || !spr.width || !root.document) return null;
  var m = dressed && dressed.get(spr); if (m && m[id]) return m[id];
  var pad = P.dress.PAD, c = document.createElement("canvas"); c.width = spr.width; c.height = spr.height + pad; var q = c.getContext("2d");
  q.drawImage(spr, 0, pad); q.clearRect(0, pad, spr.width, 3);
  var w = 0; it.rows.forEach(function(r){ w = Math.max(w, r.length); });
  P.sprite(q, it.rows, Math.round(spr.width / 2) - Math.floor(w / 2), pad + 5 - it.rows.length);
  if (dressed){ if (!m){ m = {}; dressed.set(spr, m); } m[id] = c; }
  return c;
};
P.dress.PAD = 6;
/* draw a chick sprite at (x, y), s px wide and tall (the plain 20 x 20 size), with the worn hat if there is one */
P.drawWorn = function(g, spr, x, y, s){
  s = s || spr.width; var d = P.dress(spr), k = s / spr.width;
  if (d) g.drawImage(d, x, y - P.dress.PAD * k, s, d.height * k); else g.drawImage(spr, x, y, s, s);
};

/* ---------- drawing (canvas; nothing here runs unless a page asks) ---------- */
function CHICK(){ return root.ChickPix && root.ChickPix.CHICK; }
P.sprite = function(g, rows, x, y, s){
  s = s || 1;
  for (var j = 0; j < rows.length; j++) for (var i = 0; i < rows[j].length; i++){ var c = PAL[rows[j][i]]; if (c){ g.fillStyle = c; g.fillRect(x + i*s, y + j*s, s, s); } }
};
/* the chick (20 x 20) with its hat, in a 22 x 26 box: 5 rows of headroom for a hat */
P.drawChick = function(cv, o){
  o = o || {}; var g = cv && cv.getContext && cv.getContext("2d"); if (!g) return;
  var hatId = o.hat !== undefined ? o.hat : P.load().wear.hat, hat = hatId && BY[hatId], ch = CHICK();
  var s = Math.max(1, Math.floor(Math.min(cv.width / 22, cv.height / 26))), ox = Math.floor((cv.width - 20*s) / 2), oy = cv.height - 20*s - s;
  g.clearRect(0, 0, cv.width, cv.height);
  if (ch){ var rows = hat ? ch.map(function(r, j){ return j < 3 ? r.replace(/./g, ".") : r; }) : ch; P.sprite(g, rows, ox, oy, s); }
  if (hat){ var w = hat.rows[0].length, h = hat.rows.length; P.sprite(g, hat.rows, ox + (10 - Math.floor(w/2))*s, oy + (5 - h)*s, s); }
};
P.drawItem = function(cv, id){
  var g = cv && cv.getContext && cv.getContext("2d"), it = BY[id]; if (!g || !it || !it.rows) return;
  var w = 0; it.rows.forEach(function(r){ w = Math.max(w, r.length); });
  var s = Math.max(1, Math.floor(Math.min(cv.width / (w + 2), cv.height / (it.rows.length + 2))));
  g.clearRect(0, 0, cv.width, cv.height);
  P.sprite(g, it.rows, Math.floor((cv.width - w*s) / 2), Math.floor((cv.height - it.rows.length*s) / 2), s);
};

/* ---------- the ticket toast in the games (a small pill at the top; no sound) ---------- */
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); }
P.TICKET_SVG = '<svg class="pz-tk" viewBox="0 0 12 8" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><path d="M0 0h12v3h-1v2h1v3H0V5h1V3H0z" fill="#ffd65c"/><path d="M0 0h12v1H0zM0 7h12v1H0zM0 0h1v3H0zM11 0h1v3h-1zM0 5h1v3H0zM11 5h1v3h-1zM4 2h1v1H4zM4 5h1v1H4z" fill="#3b2419"/></svg>';
function toast(r){
  if (!r || !root.document || !document.body || P.quiet) return;
  try {
    var el = document.getElementById("pz-toast");
    if (!el){ el = document.createElement("div"); el.id = "pz-toast"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite");
      el.style.cssText = "position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9999;pointer-events:none;display:flex;align-items:center;gap:8px;padding:7px 12px;background:#2b1a12;color:#ffd65c;border:3px solid #ffd65c;box-shadow:0 3px 0 #3b2419;font:700 13px/1.2 Silkscreen,'JetBrains Mono',monospace;letter-spacing:.04em;white-space:nowrap;transition:opacity .3s";
      document.body.appendChild(el); }
    /* on screen: "+12 TICKETS (DAILY +5 · BEST +2)", typed in sentence case and shown in capitals by CSS; a screen reader
       hears the sentence in the hidden span instead */
    var extra = [], said = [], score = r.n - r.daily - r.best;
    if (r.daily) extra.push('<span style="color:#7cc4c2">daily +' + r.daily + '</span>');
    if (r.best) extra.push('<span style="color:#a3c79a">best +' + r.best + '</span>');
    if (r.daily || r.best){ said.push(score + " for your score"); if (r.daily) said.push("a daily bonus of " + r.daily); if (r.best) said.push(r.best + " for a new best"); }
    var sr = "You won " + P.tk(r.n) + (said.length ? ": " + (said.length > 1 ? said.slice(0, -1).join(", ") + " and " + said[said.length - 1] : said[0]) : "") + ".";
    el.innerHTML = '<span aria-hidden="true" style="display:flex;align-items:center;gap:8px;text-transform:uppercase">' + P.TICKET_SVG.replace('class="pz-tk"', 'width="24" height="16"') + '<span>+' + P.tk(r.n) + '</span>' + (extra.length ? '<span>(' + extra.join(' · ') + ')</span>' : '') + '</span>' +
      '<span style="position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap">' + esc(sr) + '</span>';
    el.style.opacity = "1"; clearTimeout(toast.t); toast.t = setTimeout(function(){ el.style.opacity = "0"; }, 2600);
  } catch(e){}
}

/* ---------- the strip on the Arcade home: <a class="pz-hub" href="prizes.html"> ... </a> is filled here ---------- */
P.paintHub = function(){
  if (!root.document) return;
  var els = document.querySelectorAll(".pz-hub"); if (!els.length) return;
  var st = P.load();
  Array.prototype.forEach.call(els, function(a){
    var t = a.querySelector("[data-pz-tickets]"); if (t) t.textContent = String(st.tickets);
    var cv = a.querySelector("canvas.pz-chick"); if (cv) P.drawChick(cv);
    var box = a.querySelector("[data-pz-stickers]");
    if (box){ var key = st.wear.stickers.join(","); if (box.getAttribute("data-k") !== key){ box.setAttribute("data-k", key); box.innerHTML = "";
      st.wear.stickers.forEach(function(id){ var c = document.createElement("canvas"); c.width = 22; c.height = 22; c.title = BY[id].name; P.drawItem(c, id); box.appendChild(c); }); } }
    var lb = a.querySelector(".pz-ht small"); if (lb) lb.textContent = st.tickets === 1 ? "ticket" : "tickets";
    /* a new player with no tickets yet learns how to get some */
    var hint = a.querySelector("[data-pz-hint]"); if (hint) hint.hidden = st.tickets > 0;
    var ns = st.wear.stickers.length;
    a.setAttribute("aria-label", "Prize counter: " + P.tk(st.tickets) + (ns ? ", wearing " + ns + " sticker" + (ns === 1 ? "" : "s") : "") + (st.tickets ? "" : ". Play any game to win tickets."));
  });
};
if (root.document){
  var hubPaint = function(){ try { P.paintHub(); } catch(e){} };
  var watch = function(){
    hubPaint(); P.on(hubPaint);
    try { new MutationObserver(function(ms){ for (var i = 0; i < ms.length; i++){ for (var j = 0; j < ms[i].addedNodes.length; j++){ var n = ms[i].addedNodes[j];
      if (n.nodeType === 1 && (n.classList.contains("pz-hub") || (n.querySelector && n.querySelector(".pz-hub")))){ hubPaint(); return; } } } }).observe(document.body, {childList: true, subtree: true}); } catch(e){}
    root.addEventListener("pageshow", function(){ mem = null; hubPaint(); });
    root.addEventListener("storage", function(e){ if (e.key === KEY){ mem = null; hubPaint(); } });
  };
  if (document.body) watch(); else document.addEventListener("DOMContentLoaded", watch);
}
P.esc = esc;
root.ICAPrizes = P;
})(typeof window !== "undefined" ? window : this);

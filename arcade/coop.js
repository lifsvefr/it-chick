/* IT CHICK Academy · Coop Corners (Arcade, retro games). "Four Corners" meets Pac-Man, drawn in Chick Code's farm look.
   Two ways to play (arcade.coop.kind, "quiz" or "play"; coop.html#play opens on Just for fun):
   QUIZ RUN: each round a question from the site's own lesson banks appears, and the field FREEZES while you read it. The
   four answers hang on signs by the four coops in the corners: A top left, B top right, C bottom left, D bottom right.
   Then press GO and steer the IT Chick through the field to the coop with your answer; walking in locks it in.
   JUST FOR FUN: no questions. Peck every seed to clear the field; 3 eggs (lives). A gentle ladder (CORE.playLayout,
   playCats): fields 1-4 the three small farms in turn (1 cat, then 2), 5 on the five medium farms in turn (2 cats, then
   3); fields 1-9 in a fixed order, from field 10 a random medium farm (never the one just played). Never the big quiz
   mazes: the tiles stay big on a phone. Fields 1-4 have a slower pace (TUNE.playPace); the cats speed up to field 9
   and fields 10-14 play the same. From field 15 one new farm rule every 3 fields (CORE.LATE, TUNE.late), shown with a
   toast when it starts and listed in the pause menu: quicker cats (+5% every 3 fields, capped well below the chick),
   shorter yarn naps, shy hens, one yarn ball fewer, longer cat hunts.
   The coops are safe spots ON the corners, open to both the row and the column: walk in either way and the cats walk
   home; an arrow hops the chick out along the row (left/right) or the column (up/down), or she hops out after 5 s, and
   the same coop takes her again after 2 s (hideIn, hopOut). From field 2 a hen pops out of a coop now and then and the
   nearest cat chases her for a while (she always gets home: hens()); run into her for an egg (henEgg). An eaten yarn ball grows back after 30 s.
   Steering forgives: a turn is buffered until it can be taken and still taken up to .4 tile late (lateTurn).
   Seeds (grain) are pecked on the way for points; a yarn ball now and then makes the cats nap (still, and the chick can
   catch them). The barn cats chase: Mochi (orange tabby) chases, Soba (grey) heads to where you are going, Nori (tuxedo)
   wanders. The field is painted with shared/chickpix.js (grass, bushes, trees, cream paths) at the screen's own pixel
   density; the cat grids come from dev/arcade/coop-art/cats3.js and art.js.
   Questions: one course picked on the title screen, and only from the lessons the learner has finished in it (Dec 2026;
   courseOf, pools; with no finished lesson the panel offers Just for fun). The questions come from data/coop/<track>.js (tools/build_coop_bank.js): only 4-option, one-answer items
   with short options (40 characters at most) and a question that fits; no figures, no "all of the above", no Japanese
   outside the Japanese courses, and nothing that needs its lesson ("this unit", "in the Design Lab"...: CTX below).
   Options are shuffled; the right corner is random for each question, but no corner more than 3 times in any 10 and never
   3 times in a row. The "why" is the bank's own (without a "Right." opener).
   A standard quiz run is 10 questions in 3 stages (3 mazes: the Barnyard, the Circuit Coop, the Hayloft), about 3 minutes.
   Modes (arcade.modes.coop): Normal (the field waits for GO; slow cats that never block a coop; a cat only knocks the
   chick back to the middle; a wrong coop scores nothing), Time Attack (150 s; the field starts on its own after a reading
   bar of 2.5 s + 0.06 s a character, 8-20 s; 3 hearts for wrong coops; a cat costs 5 seconds; time left is bonus),
   Endless (questions keep coming, the cats speed up slowly, 3 hearts for wrong coops and cats, a streak of 5 gives
   one back). Keys 1-4 walk the chick to a coop, round the cats when they can. Boards: arcade.boards["coop.<mode>"];
   Just for fun: arcade.boards["coopplay.normal"] (one mode).
   (Code names keep the old words: "glitch" is a cat, "nest" a coop, "power" the yarn; ids and storage keys are unchanged.)
   The text layer follows the site's text size setting. Tuning: TUNE below.
   Test: tools/check_coop.py (node checks of CORE, then the page with Playwright, bots and screenshots). */
(function(root){
"use strict";

/* =====================================================================
   CORE: mazes, question filter, dealing and paths (no DOM; tools/check_coop.py loads it in node)
   ===================================================================== */
var CORE = (function(){
  /* the top half of each coop (rows 0-8 of 17); the bottom half mirrors it. # fence, . seed, o power seed, S start,
     A / B nests (C / D below). Ports: where the Glitches boot up, [row, col], in the order chaser, ambusher, wanderer. */
  var LAYOUTS = [
    {id: "barn", name: "THE BARNYARD", n: 2, ports: [[4, 9], [12, 9]], rows: [
      "###################",
      "#A.......#.......B#",
      "#.##.###.#.###.##.#",
      "#o##.###.#.###.##o#",
      "#.................#",
      "#.##.#.#####.#.##.#",
      "#....#...#...#....#",
      "####.###.#.###.####",
      "####.....S.....####"]},
    {id: "circ", name: "THE ROUND COOP", n: 3, ports: [[1, 9], [15, 9], [7, 3]], rows: [
      "###################",
      "#A...#.......#...B#",
      "#.##.#.#####.#.##.#",
      "#o...............o#",
      "##.#.##.#.#.##.#.##",
      "#..#....#.#....#..#",
      "#.###.###.###.###.#",
      "#.....#.....#.....#",
      "###.#.#..S..#.#.###"]},
    {id: "grid", name: "THE HAYLOFT", n: 3, ports: [[1, 9], [15, 9], [6, 15]], rows: [
      "###################",
      "#A....#.....#....B#",
      "#.###.#.###.#.###.#",
      "#.#......#......#.#",
      "#...###..#..###...#",
      "###.#.........#.###",
      "#o..#.##.#.##.#..o#",
      "#.###.#..#..#.###.#",
      "#.....#..S..#.....#"]}];
  var MW = 19, MH = 17, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];   /* directions: 0 up, 1 right, 2 down, 3 left */
  var LETTERS = ["A", "B", "C", "D"], SHAPES = ["triangle", "circle", "square", "diamond"], CORNER = ["top left", "top right", "bottom left", "bottom right"];
  var MAX_OPT = 40, MAX_Q = 190;
  /* Just for fun (owner, 12 Dec 2026): small and medium farms drawn with bigger tiles (the field scales to fill the
     screen area; in Just for fun the field also takes the sign rows, so the 13 x 15 medium farms get 12 px tiles), whole
     rows here (not mirrored); "_" is a path with no seed. Every coop is ON its corner: it touches both the row and the
     column of that corner, so the chick can go in (and out) either way. The ladder (playLayout, playCats): fields 1-4
     the three small farms in turn (1 cat, then 2), 5-9 the five medium farms in turn (2 cats, then 3 from field 7), 10
     on a random medium farm each field (from the game's own seed; never the farm just played). Never the big quiz mazes
     (too small to steer on a phone). Wide loops, no dead ends. */
  var SMALL = [
    {id: "run", name: "THE CHICK RUN", n: 2, ports: [[4, 1], [4, 9]], rows: [
      "###########",
      "#A...o...B#",
      "#.##.#.##.#",
      "#.........#",
      "#.#.#S#.#.#",
      "#.........#",
      "#.##.#.##.#",
      "#C...o...D#",
      "###########"]},
    {id: "yard", name: "THE HEN YARD", n: 2, ports: [[1, 6], [9, 6]], rows: [
      "#############",
      "#A.........B#",
      "#.##.###.##.#",
      "#._......._.#",
      "#.#_##_##_#.#",
      "#o_.._S_.._o#",
      "#.#_##_##_#.#",
      "#._......._.#",
      "#.##.###.##.#",
      "#C.........D#",
      "#############"]},
    {id: "pond", name: "THE DUCK POND", n: 2, ports: [[3, 1], [7, 9]], rows: [
      "###########",
      "#A...o...B#",
      "#.#.###.#.#",
      "#.........#",
      "#.##.#.##.#",
      "#....S....#",
      "#.##.#.##.#",
      "#.........#",
      "#.#.###.#.#",
      "#C...o...D#",
      "###########"]}];
  var MEDIUM = [
    {id: "pen", name: "THE BIG PEN", n: 3, ports: [[7, 1], [7, 11], [1, 6]], rows: [
      "#############",
      "#A..o......B#",
      "#.#.#.#.#.#.#",
      "#.#.#.#.#.#.#",
      "#.#.......#.#",
      "#...#####...#",
      "#.#.......#.#",
      "#.#.##S##.#.#",
      "#.#.......#.#",
      "#...#####...#",
      "#.#.......#.#",
      "#.#.#.#.#.#.#",
      "#.#.#.#.#.#.#",
      "#C......o..D#",
      "#############"]},
    {id: "orchard", name: "THE ORCHARD", n: 3, ports: [[7, 1], [7, 11], [1, 6]], rows: [
      "#############",
      "#A..o......B#",
      "#.###.#.###.#",
      "#...........#",
      "#.#.##.##.#.#",
      "#.#.......#.#",
      "#.##.#.#.##.#",
      "#....#S#....#",
      "#.##.#.#.##.#",
      "#.#.......#.#",
      "#.#.##.##.#.#",
      "#...........#",
      "#.###.#.###.#",
      "#C......o..D#",
      "#############"]},
    {id: "meadow", name: "THE MEADOW", n: 3, ports: [[7, 1], [7, 11], [1, 6]], rows: [
      "#############",
      "#A.........B#",
      "#.#.##.##.#.#",
      "#o#.......#o#",
      "#...#.#.#...#",
      "#.#.#.#.#.#.#",
      "#.#...#...#.#",
      "#.###.S.###.#",
      "#.#...#...#.#",
      "#.#.#.#.#.#.#",
      "#...#.#.#...#",
      "#o#.......#o#",
      "#.#.##.##.#.#",
      "#C.........D#",
      "#############"]},
    {id: "paddock", name: "THE PADDOCK", n: 3, ports: [[6, 1], [6, 11], [3, 6]], rows: [
      "#############",
      "#A....o....B#",
      "#.##.###.##.#",
      "#...........#",
      "#.#.##.##.#.#",
      "#.#.#...#.#.#",
      "#...#.#.#...#",
      "###...S...###",
      "#...#.#.#...#",
      "#.#.#...#.#.#",
      "#.#.##.##.#.#",
      "#...........#",
      "#.##.###.##.#",
      "#C....o....D#",
      "#############"]},
    {id: "patch", name: "THE PUMPKIN PATCH", n: 3, ports: [[7, 1], [7, 11], [1, 6]], rows: [
      "#############",
      "#A.........B#",
      "#.##.#.#.##.#",
      "#o...#.#...o#",
      "##.#.....#.##",
      "#..#.###.#..#",
      "#.##.....##.#",
      "#....#S#....#",
      "#.##.....##.#",
      "#..#.###.#..#",
      "##.#.....#.##",
      "#o...#.#...o#",
      "#.##.#.#.##.#",
      "#C.........D#",
      "#############"]}];
  var PLAY = SMALL.concat(MEDIUM);
  function full(L){ var top = L.rows; return top.concat(top.slice(0, 8).reverse().map(function(r){ return r.replace("A", "C").replace("B", "D"); })); }
  /* a maze ready to play: tiles (0 fence, 1 path, 2 nest), seeds, the nests, the start, the ports, and the tiles next to
     each nest that Glitches keep off in Normal ("approach") */
  function make(L, rows, k){
    var w = rows[0].length, h = rows.length, tile = [], seed = [], nests = [], start = null;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++){
      var c = rows[y][x], i = y * w + x;
      tile[i] = c === "#" ? 0 : "ABCD".indexOf(c) > -1 ? 2 : 1;
      seed[i] = c === "." ? 1 : c === "o" ? 2 : 0;
      if ("ABCD".indexOf(c) > -1) nests["ABCD".indexOf(c)] = {k: "ABCD".indexOf(c), x: x, y: y};
      if (c === "S") start = {x: x, y: y};
    }
    var ports = L.ports.map(function(p){ return {x: p[1], y: p[0]}; });
    ports.forEach(function(p){ seed[p.y * w + p.x] = 0; });
    var approach = {};
    nests.forEach(function(n){ for (var y2 = 0; y2 < h; y2++) for (var x2 = 0; x2 < w; x2++){ var d = Math.abs(x2 - n.x) + Math.abs(y2 - n.y);
      if (tile[y2 * w + x2] === 1 && d <= 3) approach[y2 * w + x2] = Math.min(approach[y2 * w + x2] || 9, d); } });
    return reach({k: k, id: L.id, name: L.name, glitches: L.n, W: w, H: h, tile: tile, seed: seed, nests: nests, start: start, ports: ports, approach: approach});
  }
  function build(k){ var L = LAYOUTS[k % LAYOUTS.length]; return make(L, full(L), k % LAYOUTS.length); }
  /* Just for fun, field n (0-based): which farm, and how many cats */
  function playLayout(n, seed){ return n < 4 ? SMALL[n % SMALL.length] : MEDIUM[playMed(n, seed)]; }
  /* the medium farm for field n: 5-9 in order, then random (a hash of the seed and the field), never the previous one */
  function playMed(n, seed){
    var L = MEDIUM.length, k = Math.min(n, 8) - 4;
    for (var i = 9; i <= n; i++){ var h = (seed >>> 0) ^ Math.imul(i, 0x9e3779b1); h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35); h = (h ^ (h >>> 16)) >>> 0;
      var r = Math.floor(h / 4294967296 * (L - 1)); k = r >= k ? r + 1 : r; }
    return k % L;
  }
  /* the later farm rules (field index at: field at + 1): each starts there and stays on (TUNE.late has the numbers) */
  var LATE = [{at: 14, id: "quick", name: "EVEN FASTER CATS"}, {at: 17, id: "naps", name: "SHORTER NAPS"}, {at: 20, id: "shy", name: "HENS ARE SHY"},
    {at: 23, id: "yarn", name: "LESS YARN"}, {at: 26, id: "hunt", name: "CATS CHASE LONGER"}];
  function lateOn(n, id){ for (var i = 0; i < LATE.length; i++) if (LATE[i].id === id) return n >= LATE[i].at; return false; }
  function lateStart(n){ for (var i = 0; i < LATE.length; i++) if (LATE[i].at === n) return LATE[i]; return null; }
  function playCats(n){ return n < 2 ? 1 : n < 6 ? 2 : 3; }
  function playBuild(n, seed){
    var L = playLayout(n, seed), M = make(L, L.rows, n);
    if (lateOn(n, "yarn") && M.seed.filter(function(v){ return v === 2; }).length > 2) for (var i = M.seed.length - 1; i >= 0; i--) if (M.seed[i] === 2){ M.seed[i] = 1; break; }   /* LESS YARN: the last one is plain grain, never below 2 yarn balls */
    M.glitches = Math.min(playCats(n), M.ports.length);
    return reach(M);
  }
  /* every seed can be pecked: a seed on a tile the chick cannot walk to from the start goes (coops are ends, not ways
     through). Each coop also learns its doors: the path tiles it opens onto (the side one first); door = the first. */
  function reach(M){
    var w = M.W, seen = {}, Q = [M.start.y * w + M.start.x]; seen[Q[0]] = 1;
    while (Q.length){ var u = Q.shift(), ux = u % w, uy = (u - ux) / w; if (M.tile[u] === 2) continue;
      for (var d = 0; d < 4; d++){ var nx = ux + DX[d], ny = uy + DY[d], v = ny * w + nx; if (seen[v] || !open(M, nx, ny)) continue; seen[v] = 1; Q.push(v); } }
    for (var i = 0; i < M.seed.length; i++) if (M.seed[i] && !seen[i]) M.seed[i] = 0;
    M.nests.forEach(function(nt){ var ds = [1, 3, 0, 2].filter(function(d){ return open(M, nt.x + DX[d], nt.y + DY[d]); });
      nt.doors = (ds.length ? ds : [1]).map(function(d){ return {x: nt.x + DX[d], y: nt.y + DY[d], d: d}; }); nt.door = nt.doors[0]; });
    M.reach = seen;
    return M;
  }
  function open(M, x, y){ return x >= 0 && y >= 0 && x < M.W && y < M.H && M.tile[y * M.W + x] > 0; }
  /* cheapest path by Dijkstra on the small grid; cost(x, y) adds to a step (Infinity = blocked). Returns the steps as directions. */
  function path(M, sx, sy, tx, ty, cost, thru){   /* thru: walk through the coops */
    var w = M.W, N = w * M.H, dist = new Array(N), prev = new Array(N), done = new Array(N), s = sy * w + sx, t = ty * w + tx;
    for (var i = 0; i < N; i++){ dist[i] = Infinity; prev[i] = -1; done[i] = false; }
    dist[s] = 0;
    for (;;){
      var u = -1, best = Infinity;
      for (var j = 0; j < N; j++) if (!done[j] && dist[j] < best){ best = dist[j]; u = j; }
      if (u < 0 || u === t) break; done[u] = true;
      var ux = u % w, uy = (u - ux) / w;
      for (var d = 0; d < 4; d++){ var nx = ux + DX[d], ny = uy + DY[d]; if (!open(M, nx, ny)) continue;
        var v = ny * w + nx; if (M.tile[v] === 2 && v !== t && !thru) continue;
        var c = 1 + (cost ? cost(nx, ny) : 0); if (dist[u] + c < dist[v]){ dist[v] = dist[u] + c; prev[v] = u; } }
    }
    if (dist[t] === Infinity) return null;
    var out = [], cur = t;
    while (cur !== s){ var p = prev[cur], px = p % w, py = (p - px) / w, cx = cur % w, cy = (cur - cx) / w;
      out.unshift(cx > px ? 1 : cx < px ? 3 : cy > py ? 2 : 0); cur = p; }
    return out;
  }

  /* ---------- questions ---------- */
  /* plain text of a bank string: glossary and Codex marks become their words, links their text, furigana its base */
  function clean(s){
    return String(s == null ? "" : s).replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, function(m, id, l){ return l || id.replace(/-/g, " "); })
      .replace(/\{\{([a-z0-9-]+)(?:\|([^}]+))?\}\}/g, function(m, id, l){ return l || id.replace(/-/g, " "); })
      .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, "$1");
  }
  /* plain text (for length checks and the screen reader): code spans are kept exactly as written (`7776 ** 2` stays
     7776 ** 2); outside code, emphasis stars go and furigana keeps its base */
  function plain(s){
    return clean(s).split(/(`[^`]*`)/).map(function(seg, i){
      if (i % 2) return seg.slice(1, -1);
      return seg.replace(/\[\[kbd:([^\]]+)\]\]/g, "$1").replace(/\[([^\[\]]+)\]\{[^{}]+\}/g, "$1").replace(/\*+/g, "");
    }).join("");
  }
  var JP = /[぀-ヿ㐀-䶿一-鿿！-｠]/;
  var REF = /\b(all|none|both|neither) (of )?(the )?(above|these|options|answers)\b|^\s*(both|neither|all of|none of)\b|\b(option|answer) [A-D]\b|\b[A-D] (and|or) [A-D]\b/i;
  /* items that only make sense inside their lesson (a unit, a lab, a worked example or project the learner made there),
     found in the Dec 2026 play-test (reviews/2026-12-arcade/coop-playtest.md); tools/build_coop_bank.js reports the count */
  var CTX = /\b(this|that|next|previous|earlier) (lesson|unit|course|track|module)\b|\bthe (lesson|course)\b|\b(lesson|unit) \d+\b|\bcovered in\b|\b(according to|from|in) (this|the) (reading|text|example|study|case|video)\b|\b(shown|listed|given|described|quoted|the [a-z]+) (above|below)\b|\b(above|below)\s*[?:.]?\s*$|\b(in|on|from|see|use|using) the (figure|card|lab|table|chart|graph|diagram|picture|image|screenshot|worksheet|rubric|checklist)\b|\b(Design|Formula|Web|Python|Data|Citation|Write|Writing|Kanji) Lab\b|\b(Color|Type) Studio\b|\bLicense Chooser\b|\bChick Code\b|\byour (final|photo story|poster|project|portfolio|draft|before[- ]and[- ]after|own notes)\b|\brubric\b|\bfour-step\b|\bsix-question\b|\btrack[’']s\b|\bphone version of (the|a)\b|\bdescribed (here|earlier)\b|\bthe (method|model|framework|steps) (from|in) (this|the)\b/i;
  /* in the answers, only names of the site's tools and its units or lessons give a lesson away */
  var CTX_O = /\b(this|that|next|previous) (lesson|unit|course|track)\b|\b(lesson|unit) \d+\b|\b(Design|Formula|Web|Python|Data|Citation|Write|Writing|Kanji) Lab\b|\b(Color|Type) Studio\b|\bLicense Chooser\b|\bChick Code\b/i;
  function needsLesson(q){ return CTX.test(plain(q.q)) || q.options.some(function(o){ return CTX_O.test(plain(o.t)); }); }
  var SEE = /\b(listen to|you hear|the audio|the clip|the recording below)\b|\b(the|this) (figure|chart|graph|image|picture|diagram|table|map|photo|screenshot) (above|below|shown)\b|\bshown (above|below)\b|\bin the (figure|picture|image|diagram)\b/i;
  /* jpOK: the item's course teaches Japanese (Japanese Foundations, or Academic Japanese, Units 5-8 of Academic Language) */
  function jpCourse(unit){ return /^e3u/.test(unit) || /^e1u[5-8]$/.test(unit); }
  function eligible(q, noCtx){
    if (!q || !q.options || q.options.length !== 4 || q.fig || q.audio || q.img) return false;
    var ok = 0; for (var i = 0; i < 4; i++){ var o = q.options[i]; if (!o || typeof o.t !== "string") return false; if (o.ok) ok++; if (plain(o.t).length > MAX_OPT || !plain(o.t).trim() || REF.test(plain(o.t))) return false; }
    if (ok !== 1 || (!noCtx && needsLesson(q))) return false;
    var qt = plain(q.q); if (!qt || qt.length > MAX_Q || SEE.test(qt) || /\n/.test(q.q)) return false;
    var all = qt + " " + q.options.map(function(o){ return plain(o.t); }).join(" ");
    if (JP.test(all) && !jpCourse(q.unit || "")) return false;
    var seen = {}; for (var k = 0; k < 4; k++){ var t = plain(q.options[k].t).toLowerCase(); if (seen[t]) return false; seen[t] = 1; }
    return true;
  }
  function trackOf(unit){ var m = /^([a-z]\d+)u\d+$/.exec(unit || ""); return m ? m[1] : ""; }
  function shuffle(rng, a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* corners for the right answers: random for each question, but no corner more than 3 times in any 10 and never 3 times
     in a row, so a game of 10 spreads them out without a pattern a player could learn (past: the corners before) */
  function balance(rng, n, past){
    var out = (past || []).slice(), start = out.length;
    while (out.length < start + n){
      var win = out.slice(Math.max(0, out.length - 9)), ok = [];
      for (var c = 0; c < 4; c++){
        var cnt = win.filter(function(x){ return x === c; }).length, L = out.length;
        if (cnt >= 3) continue; if (L >= 2 && out[L - 1] === c && out[L - 2] === c) continue; ok.push(c);
      }
      out.push(ok[Math.floor(rng() * ok.length)]);
    }
    return out.slice(start);
  }
  /* a question dealt to the corners: the right option at corner pos, the others shuffled into the rest */
  function deal(rng, q, pos){
    var right = null, wrong = []; q.options.forEach(function(o){ if (o.ok) right = o; else wrong.push(o); });
    shuffle(rng, wrong); var opts = [], w = 0;
    for (var i = 0; i < 4; i++) opts.push(i === pos ? right : wrong[w++]);
    return {q: q, opts: opts, right: pos};
  }
  /* the questions of a game: the courses take turns (in a shuffled order), items from recent games only when needed */
  function plan(rng, pools, n, avoid){
    var tracks = shuffle(rng, Object.keys(pools).filter(function(t){ return pools[t].length; })), out = [], used = {};
    if (!tracks.length) return out;
    var bags = {}; tracks.forEach(function(t){ var a = shuffle(rng, pools[t].slice()), av = avoid || [];
      bags[t] = a.filter(function(q){ return av.indexOf(q.id) < 0; }).concat(a.filter(function(q){ return av.indexOf(q.id) > -1; })); });
    for (var i = 0, guard = 0; out.length < n && guard < n * 8; guard++, i++){
      var t = tracks[i % tracks.length], b = bags[t];
      while (b.length && used[b[0].id]) b.shift();
      if (!b.length){ if (tracks.every(function(x){ return !bags[x].length; })) break; continue; }
      var q = b.shift(); used[q.id] = 1; out.push(q);
    }
    return out;
  }
  /* reading time (seconds) before the coop starts on its own: longer for longer questions */
  function words(q){ return (plain(q.q) + " " + q.options.map(function(o){ return plain(o.t); }).join(" ")).split(/\s+/).length; }
  /* Time Attack and Endless start the coop on their own after this long: 2.5 s + 0.06 s a character of the question and
     the answers (8-20 s; Japanese counts double). Normal waits for GO. */
  function chars(q){ return (plain(q.q) + q.options.map(function(o){ return plain(o.t); }).join("")).replace(/\s+/g, " ").length; }
  function readSecs(mode, q){
    if (mode === "normal") return Infinity;
    var n = chars(q); if (JP.test(plain(q.q))) n *= 2;
    return Math.max(8, Math.min(20, 2.5 + .06 * n));
  }
  return {LAYOUTS: LAYOUTS, MW: MW, MH: MH, DX: DX, DY: DY, LETTERS: LETTERS, SHAPES: SHAPES, CORNER: CORNER, MAX_OPT: MAX_OPT, MAX_Q: MAX_Q,
    build: build, PLAY: PLAY, SMALL: SMALL, MEDIUM: MEDIUM, playLayout: playLayout, playMed: playMed, LATE: LATE, lateOn: lateOn, lateStart: lateStart, playCats: playCats, playBuild: playBuild, reach: reach, open: open, path: path, clean: clean, plain: plain, eligible: eligible, jpCourse: jpCourse, trackOf: trackOf,
    shuffle: shuffle, balance: balance, deal: deal, plan: plan, readSecs: readSecs, words: words, chars: chars, needsLesson: needsLesson, CTX: CTX};
})();
if (typeof module !== "undefined" && module.exports) module.exports = CORE;
if (!root || !root.document) return;

/* =====================================================================
   GAME
   ===================================================================== */
var R = root.Retro, AFX = root.ArcadeFX, P = R.PAL, ICA = root.ICA;
var TUNE = {
  n: 10, stages: [0, 3, 6],                                  /* a standard game: 10 questions; a new maze at questions 1, 4 and 7 */
  endlessStage: 4,                                           /* Endless: a new maze every 4 questions */
  chick: {normal: 6.2, timeattack: 6.6, endless: 6.4, play: 6.4},   /* tiles a second */
  /* Just for fun, fields 1-4 (owner on her phone, 12 Dec 2026: too fast to start with): the chick at 72%, 74%, 86%, 95% of
     her speed, then 100%; the cats get playPace x playCats of theirs, so they ramp up gently and stay well below her */
  playPace: [.72, .74, .86, .95], playCats: [.9, 1.1, 1.2, 1.3],
  /* cats: chaser, ambusher, wanderer. Normal is 20% slower than before (owner, 11 Dec 2026: friendlier) */
  glitch: {normal: [2.9, 2.7, 2.4], timeattack: [4.2, 4.0, 3.6], endless: [3.9, 3.7, 3.3], play: [2.6, 2.5, 2.2]},
  endlessUp: .05, endlessMax: 5.4,                           /* Endless: cats gain this much each question, up to a limit */
  playCycle: [13, 6],                                        /* Just for fun: a 13 s cycle, the cats hunt for the first 6 */
  playBase: 1.25, playUp: .035, playMax: 1.62,               /* Just for fun, field 5 on: cats x1.25, +.035 a field (to field 9), up to x1.62 (the chick stays ~1.5x faster) */
  /* Just for fun, later fields (owner, 12 Dec 2026): the cat speed holds at field 9's (index hold) to field 14; then the
     farm rules of CORE.LATE: quick: cats +5% from field 15 and +5% more every 3 fields (still capped at playMax);
     naps: x.85 from field 18, .05 less every 3 fields, never below napMin; shy: hens wait x1.3; hunt: the cats hunt
     2 s longer in each playCycle (and wander 2 s less, at least wanderMin) */
  late: {hold: 8, quick: .05, naps: .85, napStep: .05, napMin: .6, shy: 1.3, hunt: 2, wanderMin: 4},
  hen: {from: 1, first: [12, 16], every: [20, 25], early: 2, everyEarly: [24, 30], out: 4, speed: 4.4, home: 5.6, joy: .9, egg: 500},   /* Just for fun, field 2 on: one hen at a time,
                                                             every 24-30 s on fields 2-3 (field < early), then every 20-25 s; out 4 s (chased), then home;
                                                             run into her: an egg (+1 life up to maxLives, else +egg points), a happy .9 s, then home */
  regrow: 30, sprout: 2,                                     /* Just for fun: an eaten yarn ball grows back after 30 s (sprouts for the last 2) */
  peckGap: .12,                                              /* at most one peck tick every .12 s */
  boot: {normal: .6, timeattack: .3, endless: .4, play: .9}, bootStep: .3,   /* the cats wait this long after GO before they move (+ a little more for each) */
  keepAway: 7,                                               /* a Glitch closer than this (tiles) to the middle at a new question goes back to its port */
  power: {normal: 7, timeattack: 5.5, endless: 6, play: 6},  /* seconds the cats nap after a yarn ball (they stop where they are) */
  respawn: 3,
  lateTurn: .4,                                              /* a turn asked for up to .4 tile after an opening still takes it */
  hideSecs: 5, coolSecs: 2, hopInv: 1.2,                     /* Just for fun: safe in a coop up to 5 s (any arrow hops out); 2 s before the same coop takes her again */
  lives: 3, maxLives: 5, clock: 150, bonkSecs: 5,          /* Time Attack: a Glitch costs 5 seconds, not a heart */
  inv: 2,                                                    /* seconds the chick can't be bonked again */
  readySecs: 1.8, stageSecs: 2.6, okSecs: 3.6, wrongSecs: 15, endSecs: 1.8, guard: .7,
  pts: {right: 500, speed: 300, speedLoss: 40, streak: 100, seed: 10, power: 50, scare: 200, field: 500, timeLeft: 10}
};
var W = 160, H = 240, T = 8, MX = 4, MY = 68, HUD = 10, QY = 10, QH = 36, SAY = 46, SBY = 204, SH = 22, BAR = 226;
var SIGNS = [{x: 2, y: SAY, w: 77}, {x: 81, y: SAY, w: 77}, {x: 2, y: SBY, w: 77}, {x: 81, y: SBY, w: 77}];
var MODES = [["normal", "Normal", "No time limit. The field waits until you tap GO. The cats are slow and never block a coop. If a cat catches you, it just bumps you back to the middle."],
  ["timeattack", "Time Attack", "You have 150 seconds for 10 questions. After a short reading time (shown by a bar), the field starts by itself. You have 3 eggs: a wrong coop costs an egg, and a cat costs 5 seconds. Any time left gives bonus points."],
  ["endless", "Endless", "Questions keep coming and the cats speed up. You have 3 eggs: a wrong coop or a cat costs one. Every 5 right answers in a row win you an egg (up to 5)."]];
var BOARD = {normal: "coop.normal", timeattack: "coop.timeattack", endless: "coop.endless"};
var PLAY_BOARD = "coopplay.normal";   /* Just for fun has one mode and its own board */
/* GNAMES are code names only; players hear and read each cat by what it does (GSAY), never by name (owner, Dec 2026) */
var GNAMES = ["Mochi", "Soba", "Nori"], GSAY = ["The chasing cat", "The cat that blocks your way", "The wandering cat"], GCOL = [["#f2a660", "#d47a38", "#fff6e0"], ["#a8a4b4", "#8a8598", "#f4f0f8"], ["#4a3c3c", "#2e2424", "#f0c040"]];
var NCOL = ["#f28434", "#7cc4c2", "#a3c79a", "#f6968c"];
var RM = R.reduced();

var app, cv, scr, screen, g, live, ov, pad, loop, SP = {};
var G = null, paused = false, state = "title", title = {t: 0};
var DATA = {items: {}, lessons: {}, asked: {}, busy: 0, got: 0, of: 0};

/* a touch screen: the title says TAP TO START there, PRESS ENTER elsewhere */
function touchy(){ return R.coarse() || (navigator.maxTouchPoints > 0 && !!(root.matchMedia && root.matchMedia("(hover: none)").matches)); }
function store(){ return ICA.load(); }
function cfg(){ var a = store().arcade; a.coop = a.coop || {}; return a.coop; }
function modeOf(){ var m = (store().arcade.modes || {}).coop; return BOARD[m] ? m : "normal"; }
function kindOf(){ return cfg().kind === "play" ? "play" : "quiz"; }   /* Quiz run or Just for fun */
function setKind(k){ cfg().kind = k === "play" ? "play" : "quiz"; ICA.save(); }
function boardOf(){ return kindOf() === "play" ? PLAY_BOARD : BOARD[modeOf()]; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes.coop = m; ICA.save(); }
function crtOn(){ var c = cfg(); return c.crt == null ? !RM : !!c.crt; }
function mugiTop(key){ return AFX.mugiScore(store(), key); }   /* Mugi's rung today (arcadefx.js) */
function esc(s){ return ICA.esc ? ICA.esc(s) : String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
function md(s){ s = CORE.clean(s); return ICA.md ? ICA.md(s) : esc(s); }
function say(t){ if (!live) return; live.textContent = ""; setTimeout(function(){ live.textContent = t; }, 30); }
/* canvas text: the pixel font has no minus sign (−), so it is drawn as its hyphen, which looks the same there */
function px1(s){ return String(s).replace(/−/g, "-"); }
function txt(s, x, y, col, o){ return R.text(g, px1(s), x, y, col, o); }

/* ---------- courses: which tracks, and their question files ----------
   tools/build_coop_bank.js writes data/coop/<track>.js with only the playable items of a course (about 50-150 KB, the
   Japanese course 450 KB), so a phone never downloads the whole lesson files (megabytes) just to play. */
/* Quiz run (owner, 12 Dec 2026): the player picks ONE course, and the questions come only from the lessons she has
   FINISHED in it (the site's progress: ICA.load().lessons[id].done, as ICA.lessonDone; the Arcade home reads the same
   store). Only courses with a finished lesson are offered; the last one picked is remembered (arcade.coop.course). With
   no finished lesson anywhere, the panel says so and offers Just for fun. A game needs MIN_QS questions at least. */
var MIN_QS = 3;
function doneLessons(){ var ls = store().lessons || {}, out = {}; for (var id in ls) if (ls[id] && ls[id].done) out[id] = 1; return out; }
function trackOrder(a, b){ var o = ICA.trackOrder ? ICA.trackOrder() : null; return (o ? o.indexOf(a) - o.indexOf(b) : 0) || ((ICA.tracks[a] || {}).n || 0) - ((ICA.tracks[b] || {}).n || 0) || (a < b ? -1 : a > b ? 1 : 0); }
/* the courses with at least one finished lesson: {track: number of finished lessons} */
function doneTracks(){ var by = {}, known = Object.keys(ICA.tracks).length;
  Object.keys(doneLessons()).forEach(function(id){ var t = CORE.trackOf(id.split("-")[0]); if (t && (!known || ICA.tracks[t]) && !(ICA.hiddenTracks && ICA.hiddenTracks[t])) by[t] = (by[t] || 0) + 1; });
  return by; }
function courseIds(){ return Object.keys(doneTracks()).sort(trackOrder); }
function courseOf(){ var ids = courseIds(), c = cfg().course; return ids.indexOf(c) > -1 ? c : ids[0] || null; }
function courseTracks(){ var c = courseOf(); return c ? [c] : []; }
function courseName(id){ return ((ICA.tracks[id] || {}).name) || id; }
root.COOP_ADD = function(d){ if (!d || !d.track) return; DATA.items[d.track] = d.items || []; for (var k in (d.lessons || {})) DATA.lessons[k] = d.lessons[k]; };
function loadScripts(files, done, each){
  var n = 0; if (!files.length){ done(); return; }
  files.forEach(function(f){ var s = document.createElement("script"); s.async = false; s.src = "../" + f + "?v=" + ICA.version;
    s.onload = s.onerror = function(){ n++; if (each) each(n, files.length); if (n === files.length) done(); }; document.head.appendChild(s); });
}
function ensure(tracks, done){
  var need = tracks.filter(function(t){ return !DATA.asked[t]; });
  need.forEach(function(t){ DATA.asked[t] = 1; });
  if (!need.length){ syncStart(); if (done) done(); return; }
  DATA.busy++; DATA.got = 0; DATA.of = need.length; syncStart();
  loadScripts(need.map(function(t){ return "data/coop/" + t + ".js"; }), function(){ DATA.busy--; syncStart(); if (done) done(); }, function(n, of){ DATA.got = n; DATA.of = of; syncStart(); });
}
function ready(tracks){ return !DATA.busy && tracks.every(function(t){ return DATA.asked[t]; }); }
/* playable questions per track (the files are already filtered; eligible() runs again in case of an older cached file) */
function pools(tracks){
  var done = doneLessons(), by = {}; tracks.forEach(function(t){ by[t] = (DATA.items[t] || []).filter(function(q){ return done[q.lesson] && CORE.eligible(q); }); });
  return by;
}

/* ---------- sprites ---------- */
/* the IT Chick: Chick Code's chick (shared/chickpix.js, 20 x 20), drawn at half size (10 x 10 screen px) */
/* the barn cats (dev/arcade/coop-art/cats3.js and art.js). K outline, A fur, a stripe or shade, w white, E eye, H eye shine,
   P pink. SIDE = TOP + LEGS (24 x 20, facing right; mirrored for left), FRONT (moving down) and BACK (moving up) 20 x 20,
   NAP 24 x 13: the curled-up loaf a yarn ball sends them into. */
var CAT_TOP = [
  "...KK........KK....KK...", "..KAwK......KPAK..KAPK..", ".KAKK......KAAAAKKAAAAK.", "KAK.......KAAaAAaaAAaAAK", "KAK.......KAAAAAAAAAAAAK",
  "KAK.......KAAEEAAAAEEAAK", ".KAK......KAAEHAAAAEHAAK", "..KAKKKKKKKwAAAwPPwAAAwK", ".KAAaAAaAAKAwwwwwwwwwAK.", "KAAAaAAaAAAKAwwwwwwwAK..",
  "KAAaAAaAAAAAAwwwwwwwK...", "KAAAAAAAAAAAAwwwwwwwK...", "KAAAAAAAAAAAAAwwwwwAK...", ".KAAAAAAAAAAAAAAAAAK....", ".KAAAAAAKKKKKKAAAAAK...."];
var CAT_LEGS = {
  idle: [".KAaKAAK.....KAAKaAK....", ".KwwKwwK.....KwwKwwK....", ".KKKKKKK.....KKKKKKK...."],
  stepA: ["..KAaKAAK...KAAKaAK.....", "..KwwKwwK...KwwKwwK.....", "..KKKKKKK...KKKKKKK....."],
  stepB: [".KAaKwwK.....KwwKaAK....", ".KwwKKKK.....KKKKwwK....", ".KKKK...........KKKK...."]};
var CAT_FRONT = ["..KK..........KK....", "..KAK........KAK....", "..KAPK......KPAK....", ".KAAAAKKKKKKAAAAK...", ".KAAaAAAaaAAAaAAK...", ".KAAAAAAAAAAAAAAK...",
  ".KAAHEAAAAAAHEAAK...", ".KAAEEAAAAAAEEAAK...", ".KAAAAAwwwwAAAAAK...", ".KaAAAwwPPwwAAAaK...", "..KaAAwwwwwwAAaK....", "...KKaaawwaaaKK.....",
  "....KAAwwwwAAK..KK..", "...KAAAwwwwAAAK.KAK.", "...KAaAwwwwAaAKKAK..", "...KAAAwwwwAAAKAK...", "...KAaAwwwwAaAKK....", "...KaAAwwwwAAaK.....",
  "...KwwKKKKKKwwK.....", "...KKKK....KKKK....."];
var CAT_BACK = ["..KK..........KK....", "..KAK........KAK....", "..KAAK......KAAK....", ".KAAAAKKKKKKAAAAK...", ".KAAaAAAaaAAAaAAK...", ".KAAAaAAaaAAaAAAK...",
  ".KAAAAAAaaAAAAAAK...", ".KAAaAAAAAAAAaAAK...", ".KAAAAAAAAAAAAAAK...", ".KaAAAAAAAAAAAAaK...", "..KaAAAAAAAAAAaK....", "...KKaaaKKaaaKK.....",
  "....KAAAKaKAAK......", "...KAaAAKaKAaAK.....", "...KAAAAKaKAAAK.....", "...KAaAAKaKAaAK.....", "...KAAAAKaKAAAK.....", "...KaAAAKKKAAaK.....",
  "...KwwKKKKKKwwK.....", "...KKKK....KKKK....."];
/* the nap (redrawn 11 Dec 2026): a big round head with ears, closed eyes as little curves, a tiny pink nose, resting on a
   plump body, the tail wrapped round the front with a light tip */
var CAT_NAP = [".KK......KK.............", "KPAK....KAPK....KKKKK...", "KAAAKKKKAAAK..KKAAaAAKK.", "KAAaAAAAaAAK.KAAAaAAAaAK",
  "KAAAAAAAAAAKAAAAaAAAaAAK", "KAKAKAAKAKAKAAAaAAAAaAAK", "KAAKAAAAKAAKAAAaAAAaAAAK", "KaAAwPPwAAaKAAAAAAAAAAAK", ".KaAwwwwAaKAAAAAAAAAAAK.",
  "..KKKKKKKKAAAAAAAAAAAAK.", ".KwwKKKKKKKKKKKKKKKKAAK.", "KwwwAAaAAaAAaAAaAAAAAK..", ".KKKKKKKKKKKKKKKKKKKKK.."];
var CAT_PAL = [
  {A: "#f2a660", a: "#d47a38", w: "#fff6e0", E: "#2b1a12", H: "#fffcf0", P: "#f6968c", K: "#3b2419"},   /* Mochi, orange tabby */
  {A: "#a8a4b4", a: "#8a8598", w: "#f4f0f8", E: "#2b1a12", H: "#fffcf0", P: "#f6968c", K: "#3b2419"},   /* Soba, grey */
  {A: "#4a3c3c", a: "#3a2e2e", w: "#fff6e0", E: "#f0c040", H: "#fff6c0", P: "#f6968c", K: "#1e1414"}];  /* Nori, tuxedo, gold eyes */
/* the hen (Just for fun, field 2 on; redrawn 12 Dec 2026, dev/arcade/coop-art/hen.js): a plump round white hen in the ChickPix
   style, 20 x 20 (shown at half size, like the chick). K outline, W white, c cream shade, d wing line, R comb and wattle,
   y beak, O feet, E eye, H shine, P blush. FRONT moving down (and standing), BACK moving up, SIDE facing right (mirrored
   for left) with a STEP frame, HAPPY (wings up) when she gives the chick an egg. */
var HEN_FRONT = [
  "....................", "........K..K........", ".......KRKKRK.......", ".......KRRRRK.......",
  ".....KKKKKKKKKK.....", "....KWWWWWWWWWWK....", "...KWWHEWWWWHEWWK...", "..KWWWEEWyyWEEWWWK..",
  "..KWWPWWWyyWWWPWWK..", ".KWWWWWWWRRWWWWWWWK.", ".KWWWWWWWRRWWWWWWWK.", "KWdWWWWWWWWWWWWWWdWK",
  "KWdWWWWWWWWWWWWWWdWK", "KWWdWWWWWWWWWWWWdWWK", "KcWWddWWWWWWWWddWWcK", ".KcWWWWWWWWWWWWWWcK.",
  ".KccWWWWWWWWWWWWccK.", "..KKccccccccccccKK..", "....KKKKKKKKKKKK....", "......KOK..KOK......"];
var HEN_BACK = [
  "....................", "........K..K........", ".......KRKKRK.......", ".......KRRRRK.......",
  ".....KKKKKKKKKK.....", "....KWWWWWWWWWWK....", "...KWWWWWWWWWWWWK...", "..KWWWWWWWWWWWWWWK..",
  "..KWWWWWWWWWWWWWWK..", ".KWWWWWWdWWdWWWWWWK.", ".KWWWWWWdWWdWWWWWWK.", "KWdWWWWWWddWWWWWWdWK",
  "KWdWWWWWWWWWWWWWWdWK", "KWWdWWWWWWWWWWWWdWWK", "KcWWddWWWWWWWWddWWcK", ".KcWWWWWWWWWWWWWWcK.",
  ".KccWWWWWWWWWWWWccK.", "..KKccccccccccccKK..", "....KKKKKKKKKKKK....", "......KOK..KOK......"];
var HEN_SIDE = [
  "....................", "..........K.K.K.....", ".........KRKRKRK....", ".........KRRRRRK....",
  "........KKKKKKKKK...", "......KKWWWWWWWWWK..", "..KK.KWWWWWWWWHEWK..", ".KWWKWWWWWWWWWEEWKK.",
  ".KWWWWWWWWWWWWPWWyyK", "KWWWWWWWWWWWWWWWKyK.", "KWWWWWWWWWWWWWWRK...", "KWWWWddddWWWWWWRK...",
  "KWWWdWWWWdWWWWWWK...", "KcWWWdWWWdWWWWWcK...", ".KcWWWddWWWWWWccK...", ".KccWWWWWWWWWcccK...",
  "..KccWWWWWWccccK....", "...KKccccccccKK.....", ".....KKKKKKKKK......", "......KOK.KOK......."];
var HEN_STEP = [
  "....................", "..........K.K.K.....", ".........KRKRKRK....", ".........KRRRRRK....",
  "........KKKKKKKKK...", "......KKWWWWWWWWWK..", "..KK.KWWWWWWWWHEWK..", ".KWWKWWWWWWWWWEEWKK.",
  ".KWWWWWWWWWWWWPWWyyK", "KWWWWWWWWWWWWWWWKyK.", "KWWWWWWWWWWWWWWRK...", "KWWWWddddWWWWWWRK...",
  "KWWWdWWWWdWWWWWWK...", "KcWWWdWWWdWWWWWcK...", ".KcWWWddWWWWWWccK...", ".KccWWWWWWWWWcccK...",
  "..KccWWWWWWccccK....", "...KKccccccccKK.....", ".....KKKKKKKKK......", ".....KOK...KOK......"];
var HEN_HAPPY = [
  "....................", "........K..K........", ".......KRKKRK.......", ".......KRRRRK.......",
  ".....KKKKKKKKKK.....", "....KWWWWWWWWWWK....", "K..KWWKWWWWWWKWWK..K", "KWKWWKWKWyyWKWKWWKWK",
  "KWWWWPWWWyyWWWPWWWWK", "KWWdWWWWWRRWWWWWdWWK", ".KWdWWWWWRRWWWWWdWK.", ".KWWWWWWWWWWWWWWWWK.",
  ".KWWWWWWWWWWWWWWWWK.", ".KWWWWWWWWWWWWWWWWK.", ".KcWWWWWWWWWWWWWWcK.", ".KcWWWWWWWWWWWWWWcK.",
  "..KccWWWWWWWWWWccK..", "...KKccccccccccKK...", ".....KKKKKKKKKK.....", "......KOK..KOK......"];
/* the yarn ball: ChickPix.yarn (wound strands, a thread end), 12 x 12; this plain one only without ChickPix */
var YARN_HEX = "#f6968c", YARN = ["....KKKK....", "..KKPPPPKK..", ".KPPpPPPPPK.", ".KPpPPPpPHK.", "KPPpPPpPPPPK", "KPPPpPpPPPPK", "KPPPPpPPpPPK", "KPPPpPPpPPPK", ".KPpPPpPPPK.", ".KPPPPPPPPK.", "..KKPPPPKK..", "....KKKK...."];
function grid(rows, pal, w, h, y0, mirror){
  var c = document.createElement("canvas"); c.width = w; c.height = h; var q = c.getContext("2d");
  rows.forEach(function(r, j){ for (var i = 0; i < r.length; i++){ var k = r[i]; if (k === "." || !pal[k]) continue; q.fillStyle = pal[k]; q.fillRect(mirror ? w - 1 - i : i, j + (y0 || 0), 1, 1); } });
  return c;
}
function sprites(){
  var CP = root.ChickPix, cp = CP ? CP.sprites() : R.sprites();
  SP.mugi = cp.mugi; SP.chick = cp.chick; SP.step = cp.step || cp.chick; SP.happy = cp.happy || cp.chick; SP.bonk = cp.bonk || cp.chick;
  SP.c1 = SP.chick; SP.c2 = SP.step; SP.cp = SP.happy; SP.cd = SP.bonk;
  [SP.c1, SP.c2, SP.cp, SP.cd].forEach(function(c, i){ SP["f" + i] = flip(c); });
  SP.cat = CAT_PAL.map(function(pal){
    var side = ["idle", "stepA", "idle", "stepB"].map(function(k){ return grid(CAT_TOP.concat(CAT_LEGS[k]), pal, 24, 20, 2); });
    return {right: side, left: side.map(flip), front: grid(CAT_FRONT, pal, 20, 20), back: grid(CAT_BACK, pal, 20, 20), nap: grid(CAT_NAP, pal, 24, 13)};
  });
  var C = (CP && CP.C) || {K: "#3b2419", W: "#fffcf0"};
  SP.yarn = CP && CP.yarn ? CP.yarn(YARN_HEX, 12) : grid(YARN, {K: C.K, P: YARN_HEX, p: "#d9644a", H: C.W}, 12, 12);   /* the wound yarn ball (ChickPix.yarn, Dec 2026) */
  var hp = {K: C.K, W: "#fffcf0", c: "#efe0c2", d: "#d9c29c", R: "#e0483e", y: "#f7b23e", O: "#f28434", E: C.K, H: "#fffcf0", P: "#f6968c"};
  var hs = [grid(HEN_SIDE, hp, 20, 20), grid(HEN_STEP, hp, 20, 20)];
  SP.hen = {right: hs, left: hs.map(flip), front: grid(HEN_FRONT, hp, 20, 20), back: grid(HEN_BACK, hp, 20, 20), happy: grid(HEN_HAPPY, hp, 20, 20)};
}
function flip(c){ var o = document.createElement("canvas"); o.width = c.width; o.height = c.height; var q = o.getContext("2d"); q.translate(c.width, 0); q.scale(-1, 1); q.drawImage(c, 0, 0); return o; }
/* the field, painted once per maze with Chick Code's tiles at 20 art px a tile (shown 8 screen px a tile): fences become
   grass with bushes, trees and flowers, paths are cream with soft grass edges. The coops are drawn each frame (nests()). */
var AT = 20, AS = AT / 8;   /* art px per tile, art px per screen px */
function mazeArt(M){
  var CP = root.ChickPix, c = document.createElement("canvas"); c.width = W * AS; c.height = AT * M.H; var q = c.getContext("2d");
  if (!CP){ q.fillStyle = "#a9d18e"; q.fillRect(0, 0, c.width, c.height); return c; }
  CP.use(q); var C = CP.C, ox = MX * AS;
  q.fillStyle = C.g1; q.fillRect(0, 0, c.width, c.height);
  function wall(x, y){ return x < 0 || y < 0 || x >= M.W || y >= M.H || M.tile[y * M.W + x] === 0; }
  function edge(x, y){ return x === 0 || y === 0 || x === M.W - 1 || y === M.H - 1; }
  var y, x;
  for (y = 0; y < M.H; y++) for (x = 0; x < M.W; x++){
    var X = ox + x * AT, Y = y * AT;
    if (wall(x, y)) ((x * 7 + y * 3) % 5 === 0 ? CP.flowers(X, Y, x * 3 + y) : CP.grass(X, Y, x * 3 + y));
    else CP.pathTile(X, Y, x + y * 3, [!wall(x, y - 1), !wall(x + 1, y), !wall(x, y + 1), !wall(x - 1, y)]);
  }
  /* bushes and a few trees on the inside fences (row by row, so lower ones overlap the ones above) */
  for (y = 0; y < M.H; y++) for (x = 0; x < M.W; x++){
    if (!wall(x, y) || edge(x, y)) continue;
    var h = CP.hash(x * 5 + M.k, y * 3);
    if (h < .26 && wall(x, y - 1)) CP.tree(ox + x * AT, y * AT); else if (h < .86) CP.bush(ox + x * AT, y * AT);
  }
  return c;
}
/* ---------- sound: the game's own chiptune effects on ArcadeFX's effects bus (as in Color Match) ----------
   While the chick is out in the coop the music is ducked to 35% of the music volume, so the pecks, bonks and chimes are
   clearly on top. Effects are short, soft at the top (a low-pass) and nudged a few cents at random so repeats don't tire. */
var DUCK = .35, SND = null;
function bus(){
  var o = AFX.fxOut && AFX.fxOut(); if (!o) return null;
  if (!SND || SND.out !== o.out) SND = mkBus(o.ctx, o.out);
  return SND;
}
function mkBus(c, out){
  var inG = c.createGain(), lp = c.createBiquadFilter(), n = 32, re = new Float32Array(n), im = new Float32Array(n), nb = c.createBuffer(1, c.sampleRate * .3, c.sampleRate), d = nb.getChannelData(0);
  lp.type = "lowpass"; lp.frequency.value = 6500; lp.Q.value = .4; inG.gain.value = 1.5; inG.connect(lp); lp.connect(out);
  for (var k = 1; k < n; k++) re[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * .25) * Math.exp(-k / 14);
  for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return {ctx: c, out: out, in: inG, pw: c.createPeriodicWave(re, im), nb: nb};
}
function midi(n){ return 440 * Math.pow(2, (n - 69) / 12); }
function jit(cents){ return Math.pow(2, (Math.random() - .5) * 2 * (cents == null ? 18 : cents) / 1200); }
function vo(s, f, t0, d, w, vol, slide, slideT){
  var c = s.ctx, t = c.currentTime + .005 + t0, o = c.createOscillator(), gn = c.createGain();
  if (w === "pulse") o.setPeriodicWave(s.pw); else o.type = w;
  o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + (slideT || d));
  gn.gain.setValueAtTime(.0001, t); gn.gain.exponentialRampToValueAtTime(vol, t + .004); gn.gain.setValueAtTime(vol, t + Math.min(.02, d * .3)); gn.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(gn); gn.connect(s.in); o.start(t); o.stop(t + d + .03);
}
function nz(s, t0, d, vol, type, f1, f2){
  var c = s.ctx, t = c.currentTime + .005 + t0, n = c.createBufferSource(), f = c.createBiquadFilter(), gn = c.createGain();
  n.buffer = s.nb; f.type = type; f.frequency.setValueAtTime(f1, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + d);
  gn.gain.setValueAtTime(vol, t); gn.gain.exponentialRampToValueAtTime(.0001, t + d);
  n.connect(f); f.connect(gn); gn.connect(s.in); n.start(t, Math.random() * .15); n.stop(t + d + .02);
}
var CSFX = {
  /* a peck: a soft, short "pip" (about 1.1-1.45 kHz, 32 ms, a 6 ms fade-in, a small drop in pitch), a little different
     each time; peckTick() plays at most one every TUNE.peckGap. Owner, Dec 2026: the earlier low tick (170 Hz, very quiet)
     could not be heard at all on phone speakers, which play almost nothing under 300-400 Hz. Keep it in the speakers'
     range: about as loud as the other small effects, below the yarn and cat sounds. */
  peck: function(s){ var c = s.ctx, t = c.currentTime + .005, d = .032, f = 1260 * jit(140), o = c.createOscillator(), gn = c.createGain();
    o.type = "triangle"; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .82, t + d);
    gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(.15, t + .006); gn.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(gn); gn.connect(s.in); o.start(t); o.stop(t + d + .02); },
  power: function(s){ [72, 76, 79, 84, 88].forEach(function(n, i){ vo(s, midi(n), i * .05, .08, "pulse", .22); }); vo(s, midi(91), .25, .3, "triangle", .3); nz(s, .25, .18, .12, "highpass", 6000); },
  /* a napping cat caught: a soft chip "mrrp" (a quick rise, a little trill, a fall), a step higher for each in a row */
  scare: function(s, k){ var b = 560 * Math.pow(2, Math.min(k || 0, 3) * 2 / 12) * jit(12);
    vo(s, b, 0, .07, "triangle", .34, b * 1.35, .06); vo(s, b * 1.3, .07, .05, "triangle", .3, b * 1.2, .05); vo(s, b * 1.25, .12, .16, "triangle", .32, b * .8, .15);
    vo(s, b / 2, 0, .2, "pulse", .06, b * .4, .2); nz(s, 0, .05, .06, "lowpass", 1400, 500); },
  bonk: function(s){ var f = 196 * jit(); vo(s, f, 0, .22, "triangle", .6, f * .5, .2); vo(s, f * 2, 0, .06, "pulse", .14); nz(s, 0, .12, .35, "bandpass", 1800, 300); },
  hurt: function(s){ [67, 63, 58].forEach(function(n, i){ vo(s, midi(n), i * .09, .1, "pulse", .26); }); vo(s, midi(51), .27, .3, "triangle", .45, midi(43), .28); nz(s, 0, .2, .25, "bandpass", 1500, 400); },
  right: function(s, k){ var j = jit(8), b = 76 + Math.min(k || 0, 7);
    vo(s, midi(b) * j, 0, .09, "pulse", .26); vo(s, midi(b + 5) * j, .07, .22, "pulse", .26); vo(s, midi(b + 12) * j, .07, .28, "triangle", .3);
    for (var a = 0, A = [0, 4, 7, 12, 16]; a < Math.min(A.length, (k || 0)); a++) vo(s, midi(b + 12 + A[a]) * j, .18 + a * .045, .08, "triangle", .2); },
  wrong: function(s){ var f = 165 * jit(); vo(s, f, 0, .22, "triangle", .6, f * .55, .18); vo(s, f / 2, 0, .16, "pulse", .14, f * .3); nz(s, 0, .06, .2, "lowpass", 900, 200); },
  go: function(s){ vo(s, midi(79), 0, .08, "pulse", .24); vo(s, midi(84), .08, .08, "pulse", .24); vo(s, midi(91), .16, .2, "pulse", .22); vo(s, midi(67), .16, .2, "triangle", .4); },
  tick: function(s){ vo(s, midi(96) * jit(5), 0, .03, "pulse", .12); },
  step: function(s){ vo(s, 900 * jit(30), 0, .03, "triangle", .14); },
  field: function(s){ [84, 88, 91, 96].forEach(function(n, i){ vo(s, midi(n), i * .06, .07, "pulse", .2); }); },
  clear: function(s){ [72, 76, 79, 84].forEach(function(n, i){ vo(s, midi(n), i * .075, .09, "pulse", .26); vo(s, midi(n - 12), i * .075, .09, "triangle", .3); });
    [84, 88, 91].forEach(function(n){ vo(s, midi(n), .32, .45, n === 88 ? "pulse" : "triangle", .2); }); vo(s, midi(48), .32, .4, "triangle", .45); },
  over: function(s){ [67, 66, 65].forEach(function(n, i){ vo(s, midi(n), i * .2, .17, "pulse", .26); vo(s, midi(n - 12), i * .2, .17, "triangle", .3); });
    vo(s, midi(64), .6, .55, "pulse", .22, midi(60), .5); vo(s, midi(48), .6, .6, "triangle", .45, midi(40), .55); },
  start: function(s){ vo(s, midi(84), 0, .08, "pulse", .2); vo(s, midi(91), .08, .16, "pulse", .2); },
  /* a hen's egg: a soft two-note "buk-buk" cluck, then a small bright "bawk" lift */
  cluck: function(s){ var f = 330 * jit(10); vo(s, f, 0, .06, "triangle", .3, f * .8, .05); vo(s, f * 1.05, .09, .06, "triangle", .3, f * .82, .05);
    vo(s, f * 1.5, .19, .16, "triangle", .28, f * 1.1, .14); nz(s, 0, .04, .05, "lowpass", 1200, 500); },
  pause: function(s){ vo(s, midi(79), 0, .05, "pulse", .16); vo(s, midi(72), .06, .08, "pulse", .16); }
};
var OLD = {peck: null, power: "clear", scare: "pop", bonk: "wrong", hurt: "lose", right: "pop", wrong: "wrong", go: "start", tick: "tick", step: "tick", field: "pop", clear: "clear", over: "lose", start: "start", pause: "pause", cluck: "pop"};
function sfx(kind, arg){
  if (!AFX.fxOut){ if (OLD[kind]) R.sfx(OLD[kind], arg); return; }
  var s = bus(); if (!s) return; try { CSFX[kind](s, arg); } catch(e){}
}
/* the peck tick: on/off in the pause menu (its own key, "1" or "0"; on if never set), and never more than one every
   TUNE.peckGap of game time, so a long row of seeds is a soft patter, not a drill. Both Quiz run and Just for fun. */
var PECK_KEY = "itchick-coop-peck", peckOn = R.local.get(PECK_KEY) !== "0", clk = 0;
function setPeck(on){ peckOn = !!on; R.local.set(PECK_KEY, on ? "1" : "0"); }
function peckTick(){ if (!peckOn || !G) return; if (G.peckAt > -1 && clk - G.peckAt < TUNE.peckGap) return; G.peckAt = clk; G.pecks = (G.pecks || 0) + 1; sfx("peck"); }
function duck(on){ if (AFX.duckMusic) AFX.duckMusic(on === true ? DUCK : on === false || on == null ? 1 : on); }
/* two tunes (owner, 12 Dec 2026, as Dye Shed): the livelier one (song(), the owner's mix) for GET READY, the reading and
   answer cards, FIELD CLEAR and the results; a calm in-play version (calmSong(): slower, no melody, soft bass and light
   drums, muffled) while the chick is out in the field. tune() crossfades between them (.4 s, ChipMusic.swap); pause and
   game over fade the music out; the music plays a little lower in play (TUNE_DUCK) so the effects stay on top. */
var TUNE_DUCK = {calm: .5, lively: .45, res: .7}, tuneOn = null;
function calmSong(){ var CM = root.ChipMusic; return CM && CM.has && CM.has("mix-quest-calm") ? "mix-quest-calm" : song(); }
function phase(){ if (state === "res") return "lively"; if (state !== "play" || !G || paused || G.sub === "end") return null; return G.sub === "chase" ? "calm" : "lively"; }
function tune(kind){
  if (kind === undefined) kind = phase();
  if (!kind){ AFX.musicStop(); duck(false); tuneOn = null; return; }
  var CM = root.ChipMusic, id = kind === "calm" ? calmSong() : song();
  duck(kind === "calm" ? TUNE_DUCK.calm : state === "res" ? TUNE_DUCK.res : TUNE_DUCK.lively);
  tuneOn = kind;
  if (AFX.musicPlaying() && CM && CM.swap && CM.swap(id, .4)){ AFX.song = id; return; }
  AFX.musicStop(); AFX.musicStart(id);
}
function music(){ tune(); }

/* ---------- pools ---------- */
var PARTS = [], POPS = [];
for (var i0 = 0; i0 < 60; i0++) PARTS.push({life: 0, x: 0, y: 0, vx: 0, vy: 0, c: "#fff"});
for (var j0 = 0; j0 < 8; j0++) POPS.push({life: 0, x: 0, y: 0, t: "", c: "#fff"});
function burst(x, y, n, cols){ if (RM) return; cols = cols || [P.gold, P.teal, P.sage, P.cream, P.orange];
  for (var k = 0, m = 0; k < PARTS.length && m < n; k++){ var p = PARTS[k]; if (p.life > 0) continue; m++;
    var a = Math.random() * Math.PI * 2, v = 18 + Math.random() * 40; p.life = .45 + Math.random() * .3; p.x = x; p.y = y; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - 20; p.c = cols[k % cols.length]; } }
function popup(x, y, t, col){ for (var k = 0; k < POPS.length; k++){ var p = POPS[k]; if (p.life > 0) continue; p.life = 1; p.x = x; p.y = y; p.t = t; p.c = col || P.gold; return; } }

/* ---------- a game ---------- */
function newGame(mode){
  var seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0, rng = R.rng(seed), play = mode === "play", tracks = play ? [] : courseTracks(), pl = play ? {} : pools(tracks);
  var total = Object.keys(pl).reduce(function(s, t){ return s + pl[t].length; }, 0);
  G = {mode: mode, play: play, field: 0, rng: rng, tracks: tracks, pools: pl, total: total, plan: play || mode === "endless" ? null : CORE.plan(rng, pl, TUNE.n, cfg().recent || []), corners: [], used: {},
    k: -1, stage: 0, M: null, art: null, seeds: null, seedsLeft: 0, cur: null, pick: -1, sub: "ready", t: 0, chaseT: 0, readT: 0, readMax: 0,
    chick: {x: 0, y: 0, dir: -1, want: -1, face: 1, anim: 0, inv: 0, peck: 0, dizzy: 0}, gl: [], auto: -1, power: 0, chain: 0,
    hide: null, shut: [0, 0, 0, 0], hides: 0, hen: null, henT: 0, henSeen: false, henEggs: 0, hensOut: 0, hensHome: 0, hensCaught: 0, regrow: [], regrown: 0, peckAt: -1, score: 0, streak: 0, best: 0, right: 0, answered: 0, wrongs: 0, pecked: 0, scared: 0, bonks: 0, fields: 0,
    lives: TUNE.lives, clock: TUNE.clock, log: [], toast: "", toastT: 0, shake: 0, end: "", endAfter: false, timeBonus: 0, banner: null, hint: 0};
  G.corners = play ? [] : CORE.balance(rng, mode === "endless" ? 4 : TUNE.n);
  G.lseed = Math.floor(rng() * 4294967296) >>> 0;   /* Just for fun: the order of the random farms from field 10 */
  say("Get ready!");
}
function stageOf(k){ if (G.mode === "endless") return Math.floor(k / TUNE.endlessStage); for (var s = TUNE.stages.length - 1; s >= 0; s--) if (k >= TUNE.stages[s]) return s; return 0; }
function nQ(){ return G.plan ? G.plan.length : 0; }
function setMaze(s){
  G.stage = s; G.M = G.play ? CORE.playBuild(s, G.lseed) : CORE.build(s); fieldFit(G.M); G.art = mazeArt(G.M); G.seeds = G.M.seed.slice(); G.seedsLeft = G.seeds.filter(Boolean).length;
}
function nextQ(){
  G.k++;
  if (G.plan && G.k >= G.plan.length) return over("ALL CLEAR!");
  if (G.mode === "timeattack" && G.clock <= 0) return over("TIME UP!");
  var s = stageOf(G.k);
  if (!G.M || s !== G.stage){
    if (G.M){ setStrip(false); setSigns(null); hideCard(); G.sub = "stage"; G.t = 0; G.banner = {a: "STAGE CLEAR!", b: "NEXT: STAGE " + (s + 1) + " · " + CORE.LAYOUTS[s % 3].name}; sfx("clear"); say("Stage clear! Next: stage " + (s + 1) + ", " + CORE.LAYOUTS[s % 3].name.toLowerCase() + "."); G.pendingStage = s; return; }
    setMaze(s);
  }
  startQ();
}
/* Just for fun: a new field (the mazes take turns); the chick starts in the middle and the cats boot up at their ports */
function startField(n){
  G.field = n; setMaze(n); G.cur = null; G.pick = -1; G.auto = -1; G.hide = null; G.shut = [0, 0, 0, 0];
  G.hen = null; G.henSeen = false; G.henT = (TUNE.hen.first[0] + G.rng() * (TUNE.hen.first[1] - TUNE.hen.first[0])) * henWait(); G.regrow = [];
  resetActors(true); G.sub = "chase"; G.t = 0; G.chaseT = 0; setStrip(false); setSigns(null); hideCard(); sfx("go"); music();
  var e = CORE.lateStart(n); if (e){ toast(e.name, 3); }
  say("Field " + (n + 1) + ": " + layoutOf(n).name.toLowerCase() + ". " + (e ? lateSay(e.id) + " " : "") + "Peck every seed: " + G.seedsLeft + " seeds. You have " + G.lives + (G.lives === 1 ? " egg." : " eggs."));
}
function fieldClear(){
  var b = TUNE.pts.field * (G.field + 1); G.score += b; G.fields++;
  var nx = G.field + 1, L = layoutOf(nx), e = CORE.lateStart(nx), faster = quickBy(nx) > quickBy(G.field) || (nx > 4 && nx <= TUNE.late.hold), cats = CORE.playCats(nx), more = cats > CORE.playCats(G.field), hen = nx === TUNE.hen.from;
  popup(W / 2, MY + 60, "FIELD +" + b, P.gold); sfx("clear"); tune("lively"); burst(px(G.chick.x), py(G.chick.y), 22);
  G.sub = "stage"; G.t = 0; G.pendingStage = nx; G.banner = {a: "FIELD CLEAR!", b: "NEXT: FIELD " + (nx + 1) + " · " + (more ? cats + " CATS NOW" : hen ? "HENS ARE OUT" : nx === 4 ? "BIGGER FARM" : e ? "NEW RULE!" : faster ? "FASTER CATS" : "NEW FARM")};
  say("Field clear! " + b + " points. Next: field " + (nx + 1) + ", " + L.name.toLowerCase() + ". " + (more ? cats + " cats now." : hen ? "Hens come out now and then, and the cats chase them." : nx === 4 ? "A bigger farm." : e ? "A new farm rule." : faster ? "The cats are a little faster." : "A new farm."));
}
function drawQ(){
  if (G.plan) return G.plan[G.k];
  /* Endless: the courses take turns; a question comes back only after the whole pool has been seen */
  var ts = G.tracks.filter(function(t){ return G.pools[t].length; }); if (!ts.length) return null;
  for (var tries = 0; tries < 2; tries++){
    for (var i = 0; i < ts.length; i++){ var t = ts[(G.k + i) % ts.length], a = G.pools[t].filter(function(q){ return !G.used[q.id]; });
      if (a.length) return a[Math.floor(G.rng() * a.length)]; }
    G.used = {};
  }
  return null;
}
function startQ(){
  var q = drawQ(); if (!q) return over("ALL CLEAR!");
  G.used[q.id] = 1;
  if (G.k >= G.corners.length) G.corners = G.corners.concat(CORE.balance(G.rng, 4, G.corners));
  if (G.seedsLeft <= 0){ G.seeds = G.M.seed.slice(); G.seedsLeft = G.seeds.filter(Boolean).length; }
  G.cur = CORE.deal(G.rng, q, G.corners[G.k]); G.pick = -1; G.auto = -1;
  resetActors(true);
  G.sub = "read"; G.t = 0; G.readT = 0; G.nudged = false; G.readMax = CORE.readSecs(G.mode, q); G.chaseT = 0; G.ticked = 0;
  showRead(); say(readText());
}
/* a new question: the chick hops back to the middle. The Glitches stay where they were (as in Pac-Man), so each round
   starts a little different, except on a new maze, or when one is too close to the middle: that one goes back to its port. */
function resetActors(all){
  var c = G.chick, M = G.M; c.x = M.start.x; c.y = M.start.y; c.dir = -1; c.want = -1; c.face = 1; c.dizzy = 0;
  if (all) c.inv = 0;
  var sp = glitchSpeeds(), fresh = !G.gl.length || G.gl.M !== M || (!all && G.mode !== "normal");
  if (fresh){ G.gl = []; G.gl.M = M; }
  for (var i = 0; i < M.glitches; i++){
    var p = M.ports[i], q = G.gl[i];
    if (!q){ q = G.gl[i] = {role: i, x: p.x, y: p.y, dir: -1, frame: i}; }
    var near = Math.abs(q.x - M.start.x) + Math.abs(q.y - M.start.y) < TUNE.keepAway;
    if (fresh || near || q.dead > 0 || !CORE.open(M, Math.round(q.x), Math.round(q.y))){ q.x = p.x; q.y = p.y; q.dir = -1; }
    q.speed = sp[i]; q.boot = TUNE.boot[G.mode] + i * TUNE.bootStep; q.scared = 0; q.dead = 0; q.daze = 0; q.home = false; q.hen = 0;
  }
  G.power = 0;
}
function glitchSpeeds(){
  var b = TUNE.glitch[G.mode];
  if (G.play){ var f = G.field, pc = TUNE.playPace, m = f < pc.length ? pc[f] * TUNE.playCats[f] : Math.min(TUNE.playMax, (TUNE.playBase + TUNE.playUp * (Math.min(f, TUNE.late.hold) - pc.length)) * quickBy(f));
    return b.slice(0, G.M.glitches).map(function(v){ return v * m; }); }
  if (G.mode !== "endless") return b.map(function(v){ return v + (G.stage >= 2 ? .2 : 0); });
  return b.map(function(v){ return Math.min(TUNE.endlessMax, v + TUNE.endlessUp * Math.max(0, G.k)); });
}
function go(){
  if (!G || G.sub !== "read" || paused) return;
  if (G.t < TUNE.guard && !G.forceGo) return;
  G.forceGo = false; G.sub = "chase"; G.t = 0; G.chaseT = 0; hideCard(); setStrip(true); sfx("go"); music();
  if (document.activeElement === document.body || !document.activeElement || document.activeElement.id === "go") cv.focus({preventScroll: true});
  say("Go! " + (R.coarse() ? "Swipe or use the pad" : "Use the arrow keys") + " to steer to your coop.");
}
function readText(){
  var c = G.cur, q = c.q;
  return (G.plan ? "Question " + (G.k + 1) + " of " + nQ() + ". " : "Question " + (G.k + 1) + ". ") + CORE.plain(q.q) + " " +
    c.opts.map(function(o, i){ return CORE.LETTERS[i] + ", " + CORE.CORNER[i] + ": " + CORE.plain(o.t) + "."; }).join(" ") +
    (R.coarse() ? " Tap GO when ready, then steer the chick to the coop with your answer." : " Press Space when ready, then steer the chick to the coop with your answer. Keys 1 to 4 walk to coop A to D.");
}
/* the chick walks into a nest: that answer is locked in */
function lockIn(k){
  if (G.sub !== "chase") return;
  var c = G.cur, ok = k === c.right, q = c.q, secs = G.chaseT;
  G.pick = k; G.answered++;
  var entry = {q: q, cur: c, pick: k, ok: ok, secs: secs};
  G.log.push(entry);
  var N = G.M.nests[k], nx = MX + N.x * T + 4, ny = MY + N.y * T + 4;
  if (ok){
    G.right++; G.streak++; G.best = Math.max(G.best, G.streak);
    var pts = TUNE.pts.right + Math.max(0, Math.round(TUNE.pts.speed - TUNE.pts.speedLoss * Math.max(0, secs - 1.5))) + TUNE.pts.streak * Math.min(5, G.streak - 1);
    if (G.mode === "endless") pts = Math.round(pts * (1 + .05 * G.k));
    G.score += pts; entry.pts = pts; sfx("right", Math.min(7, G.streak - 1)); burst(nx, ny, 22); spark(nx, ny - 2, 10); popup(sx(nx), sy(ny - 8), "+" + pts, P.gold);
    var heart = G.mode === "endless" && G.streak % 5 === 0 && G.lives < TUNE.maxLives;
    if (heart){ G.lives++; popup(W - 18, 12, "+1 EGG", P.cream); }
    say("Right! " + CORE.plain(c.opts[k].t) + ". " + CORE.plain(whyOf(c.opts[k])) + " " + pts + " points." + (G.streak > 1 ? " Streak: " + G.streak + " in a row." : "") + (heart ? " You win an egg. You have " + G.lives + " eggs now." : ""));
  } else {
    G.wrongs++; G.streak = 0; sfx("wrong"); if (!RM) G.shake = .25;
    if (G.mode !== "normal"){ G.lives--; if (G.lives <= 0) G.endAfter = true; }
    var rt = c.opts[c.right];
    say("Not quite. The answer is " + CORE.LETTERS[c.right] + ": " + CORE.plain(rt.t) + ". " + CORE.plain(whyOf(rt)) + (G.mode !== "normal" ? " You lose an egg." : ""));
  }
  G.sub = "judge"; G.t = 0; showJudge(entry); tune("lively");
}
function next(){
  if (!G || G.sub !== "judge" || G.t < .5) return;
  hideCard(); if (state === "play") cv.focus({preventScroll: true});
  if (G.endAfter) return over("GAME OVER");
  if (G.mode === "timeattack" && G.clock <= 0 && G.k < nQ() - 1) return over("TIME UP!");
  nextQ();
}
function over(label){
  if (G.sub === "end") return;
  if (G.mode === "timeattack" && label === "ALL CLEAR!" && G.clock > 0){ var tb = TUNE.pts.timeLeft * Math.ceil(G.clock); G.score += tb; G.timeBonus = tb; }
  hideCard(); setStrip(false); setSigns(null);
  G.end = label; G.sub = "end"; G.t = 0; tune(null); R.session.off(); sfx(label === "ALL CLEAR!" ? "clear" : "over");
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time’s up." : "All clear!");
}

/* ---------- movement: grid steps, like Pac-Man. A turn asked for early stays buffered until it can be taken (it is
   cleared only by a new press, a bonk or a new field); a turn asked for just after an opening (up to TUNE.lateTurn of a
   tile) snaps the chick back onto that crossing and takes it, so steering forgives a late thumb ---------- */
function nestAt(x, y){ var N = G.M.nests; for (var k = 0; k < N.length; k++) if (N[k].x === x && N[k].y === y) return k; return -1; }
/* Just for fun: a coop she has just hopped out of takes her again only after TUNE.coolSecs (no rapid in and out) */
/* Just for fun, the later farm rules (CORE.LATE): steps since a rule began (1 on its field, +1 every 3 fields) */
function lateOn(id){ return !!(G && G.play && CORE.lateOn(G.field, id)); }
function lateSteps(f, id){ var e = CORE.LATE.filter(function(x){ return x.id === id; })[0]; return f < e.at ? 0 : Math.floor((f - e.at) / 3) + 1; }
function quickBy(f){ return 1 + TUNE.late.quick * lateSteps(f, "quick"); }
function napSecs(){ var k = G.play ? lateSteps(G.field, "naps") : 0; return TUNE.power[G.mode] * (k ? Math.max(TUNE.late.napMin, TUNE.late.naps - TUNE.late.napStep * (k - 1)) : 1); }
function henWait(){ return lateOn("shy") ? TUNE.late.shy : 1; }
function huntSecs(){ var c = TUNE.playCycle; return lateOn("hunt") ? Math.min(c[0] - TUNE.late.wanderMin, c[1] + TUNE.late.hunt) : c[1]; }
function layoutOf(n){ return CORE.playLayout(n, G.lseed); }
function chickSpeed(){ return TUNE.chick[G.mode] * (G.play && G.field < TUNE.playPace.length ? TUNE.playPace[G.field] : 1); }
function canChick(x, y){ if (!CORE.open(G.M, x, y)) return false; if (G.play && G.M.tile[y * G.M.W + x] === 2 && G.shut[nestAt(x, y)] > 0) return false; return true; }
function canGlitch(x, y){
  var M = G.M; if (!CORE.open(M, x, y)) return false; var i = y * M.W + x;
  if (M.tile[i] === 2) return false;   /* the cats never go into a coop (in Just for fun the coops are the chick's safe spots) */
  if (G.play) return true;
  /* a nest's doorway is always free: in Normal the last 3 tiles before a nest, in the other modes the tile in front of it */
  if (M.approach[i] && M.approach[i] <= (G.mode === "normal" ? 3 : 1)) return false;
  return true;
}
/* moves e by d tiles; at every tile center, onCenter(e) may change things, then pick(e) chooses the way on */
function advance(e, d, can, pick, onCenter){
  var guard = 0;
  while (d > 1e-9 && guard++ < 8){
    if (e.dir < 0){ pick(e); if (e.dir < 0) return; }
    var dx = CORE.DX[e.dir], dy = CORE.DY[e.dir], nx, ny, r;
    if (dx){ nx = dx > 0 ? Math.floor(e.x + 1e-6) + 1 : Math.ceil(e.x - 1e-6) - 1; ny = e.y; r = Math.abs(nx - e.x); }
    else { ny = dy > 0 ? Math.floor(e.y + 1e-6) + 1 : Math.ceil(e.y - 1e-6) - 1; nx = e.x; r = Math.abs(ny - e.y); }
    /* the tile ahead must be open (checked when leaving a center) */
    /* a step that ends a hair short of a center lands on it (Dec 2026 fix: a rounding error used to skip the center, so
       a cat, rarely the chick, walked on through the fence) */
    if (d < r - 1e-6){ e.x += dx * d; e.y += dy * d; return; }
    e.x = nx; e.y = ny; d -= r;
    if (onCenter && onCenter(e)) return;
    pick(e);
  }
}
function atCenter(e){ return Math.abs(e.x - Math.round(e.x)) < 1e-6 && Math.abs(e.y - Math.round(e.y)) < 1e-6; }
/* keys 1-4 walk the chick to a nest on the cheapest path, where tiles at or next to an awake Glitch cost a lot more,
   so it goes round them when it can (and turns back mid-tile if one steps in front of it) */
function glitchCost(){
  var gl = G.gl.filter(function(q){ return !q.dead && !q.scared && q.boot < .6; });
  return function(tx, ty){ var k = 0; for (var i = 0; i < gl.length; i++){ var d = Math.abs(Math.round(gl[i].x) - tx) + Math.abs(Math.round(gl[i].y) - ty); k += d === 0 ? 40 : d === 1 ? 12 : d === 2 ? 3 : 0; } return k; };
}
function autoDodge(c){
  if (G.auto < 0 || c.dir < 0 || atCenter(c)) return;
  var ax = c.x + CORE.DX[c.dir] * .6, ay = c.y + CORE.DY[c.dir] * .6;
  for (var i = 0; i < G.gl.length; i++){ var q = G.gl[i]; if (q.dead || q.scared || q.boot > 0) continue;
    if (Math.abs(q.x - ax) + Math.abs(q.y - ay) < 1.1 && Math.abs(q.x - c.x) + Math.abs(q.y - c.y) < 1.6){ c.dir = (c.dir + 2) % 4; c.want = c.dir; return; } }
}
function chickPick(c){
  var x = Math.round(c.x), y = Math.round(c.y);
  if (G.auto > -1){ var N = G.M.nests[G.auto], p = CORE.path(G.M, x, y, N.x, N.y, glitchCost()); if (p && p.length) c.want = p[0]; }
  if (c.want > -1 && canChick(x + CORE.DX[c.want], y + CORE.DY[c.want])){ c.dir = c.want; }
  else if (c.dir > -1 && !canChick(x + CORE.DX[c.dir], y + CORE.DY[c.dir])) c.dir = -1;
  if (c.dir === 1) c.face = 1; else if (c.dir === 3) c.face = -1;
}
function chickCenter(c){
  var M = G.M, x = Math.round(c.x), y = Math.round(c.y), i = y * M.W + x;
  if (G.seeds[i]){
    var sv = G.seeds[i], pw = sv >= 2; G.seeds[i] = 0; c.peck = .14;
    if (sv !== 3){ G.seedsLeft--; G.pecked++; }   /* 3: a yarn ball that grew back (a bonus, not needed to clear) */
    G.score += pw ? TUNE.pts.power : TUNE.pts.seed;
    if (pw && G.play && M.seed[i] === 2) G.regrow.push({i: i, t: TUNE.regrow});
    if (pw){ scare(); } else peckTick();
    spark(MX + x * T + 4, MY + y * T + 2, pw ? 6 : 3);
    if (G.seedsLeft <= 0 && G.play){ fieldClear(); return true; }
    if (G.seedsLeft <= 0){ G.score += TUNE.pts.field; G.fields++; popup(sx(MX + x * T + 4), sy(MY + y * T - 4), "FIELD +" + TUNE.pts.field, P.sage); sfx("field"); }
  }
  if (M.tile[i] === 2 && G.play){ hideIn(nestAt(x, y)); return true; }
  if (M.tile[i] === 2){ var k = M.nests.filter(function(n){ return n.x === x && n.y === y; })[0].k; c.dir = -1; c.want = -1; lockIn(k); return true; }
  return false;
}
/* Just for fun (owner, 12 Dec 2026): the coops are safe spots ON the corners, open to the row and to the column. Walk in
   either way and the chick hides; every cat turns round and walks back to its start. Any arrow (a new press) hops her
   straight out: left or right onto the row, up or down onto the column (doorFor). She hops out on her own after
   TUNE.hideSecs (by the door farther from the cats). The same coop takes her again only after TUNE.coolSecs. */
function hideIn(k){
  var c = G.chick;
  G.hide = {k: k, t: TUNE.hideSecs, held: c.dir}; G.hides++;
  c.dir = -1; c.want = -1;
  G.gl.forEach(function(q){ if (q.dead > 0) return; q.home = true; if (q.dir > -1 && !q.boot) q.dir = (q.dir + 2) % 4; });
  sfx("right", 2); toast("SAFE! MOVE TO HOP OUT", 2.5);
  say("Safe in the coop! The cats walk home. " + (R.coarse() ? "Swipe or use the pad" : "Press any arrow key") + " to hop out, or wait " + TUNE.hideSecs + " seconds.");
}
function horiz(d){ return d === 1 || d === 3; }
function doorFor(N, d){
  var ds = N.doors;
  if (d > -1){ for (var i = 0; i < ds.length; i++) if (horiz(ds[i].d) === horiz(d)) return ds[i]; return ds[0]; }
  var best = ds[0], bd = -1;   /* on her own: the door farther from the awake cats */
  ds.forEach(function(o){ var m = 99; G.gl.forEach(function(q){ if (!q.dead) m = Math.min(m, Math.abs(q.x - o.x) + Math.abs(q.y - o.y)); }); if (m > bd){ bd = m; best = o; } });
  return best;
}
function hopOut(d){
  var h = G.hide, c = G.chick, o = doorFor(G.M.nests[h.k], d); G.hide = null; G.shut[h.k] = TUNE.coolSecs;
  c.x = o.x; c.y = o.y; c.dir = -1; c.want = d > -1 ? o.d : -1; c.inv = TUNE.hopInv; c.peck = .14;
  if (horiz(o.d)) c.face = o.d === 1 ? 1 : -1;
  G.gl.forEach(function(q){ q.home = false; });
  sfx("step"); burst(px(c.x), py(c.y), 6, [P.cream, P.gold]);
  if (chickCenter(c)) return;   /* a seed on the tile she lands on is pecked at once */
  if (c.want > -1) chickPick(c);
  say("Out you hop!");
}
/* Just for fun, field 2 on (TUNE.hen): every 20-25 s (24-30 s on fields 2-3) a hen pops out of a coop the chick is not in, wanders for a few
   seconds while the nearest awake cat chases her (not the chick), then runs home. The cats never catch a hen: she is
   faster than them, steps away from her chaser, and has no "caught" at all. */
function canHen(x, y){ var M = G.M; if (!CORE.open(M, x, y)) return false; return M.tile[y * M.W + x] !== 2 || (G.hen && G.hen.home && nestAt(x, y) === G.hen.k); }
function henPick(e){
  var x = Math.round(e.x), y = Math.round(e.y), M = G.M, back = e.dir > -1 ? (e.dir + 2) % 4 : -1;
  if (e.home){ var N = M.nests[e.k], p = CORE.path(M, x, y, N.x, N.y, null, true); e.dir = p && p.length ? p[0] : -1; return; }
  var opts = []; for (var d = 0; d < 4; d++) if (d !== back && canHen(x + CORE.DX[d], y + CORE.DY[d])) opts.push(d);
  if (!opts.length){ e.dir = back > -1 && canHen(x + CORE.DX[back], y + CORE.DY[back]) ? back : -1; return; }
  var q = G.gl[e.cat];
  if (q && !q.dead){ var best = -1, bd = -1;   /* away from her chaser, with a little chance */
    opts.forEach(function(d){ var dd = Math.abs(x + CORE.DX[d] - q.x) + Math.abs(y + CORE.DY[d] - q.y) + G.rng() * 1.5; if (dd > bd){ bd = dd; best = d; } }); e.dir = best; return; }
  e.dir = opts[Math.floor(G.rng() * opts.length)];
}
function henOut(){
  var M = G.M, ks = M.nests.map(function(n){ return n.k; }).filter(function(k){ return !(G.hide && G.hide.k === k); });
  var k = ks[Math.floor(G.rng() * ks.length)], N = M.nests[k], o = N.doors[Math.floor(G.rng() * N.doors.length)];
  var cat = -1, cd = Infinity;
  G.gl.forEach(function(q, i){ if (q.dead || q.scared || q.boot > 0) return; var d = Math.abs(q.x - N.x) + Math.abs(q.y - N.y); if (d < cd){ cd = d; cat = i; } });
  G.hen = {k: k, x: N.x, y: N.y, dir: o.d, face: o.d === 3 ? -1 : 1, t: TUNE.hen.out, home: false, cat: cat, anim: 0, gave: false, joy: 0};
  if (cat > -1) G.gl[cat].hen = TUNE.hen.out;
  G.hensOut++;
  if (!G.henSeen){ G.henSeen = true; toast("A HEN! CATCH HER FOR AN EGG!", 2.5); say("A hen is out! The nearest cat chases her for a while."); }
}
function hens(dt){
  if (!G.play || G.field < TUNE.hen.from) return;
  var e = G.hen;
  if (!e){ G.henT -= dt; if (G.henT <= 0){ var ev = G.field < TUNE.hen.early ? TUNE.hen.everyEarly : TUNE.hen.every; G.henT = (ev[0] + G.rng() * (ev[1] - ev[0])) * henWait(); henOut(); } return; }
  e.anim += dt; e.t -= dt;
  if (e.joy > 0){ e.joy -= dt; if (e.joy > 0) return; }   /* the happy pose: she stands still, then runs home */
  if (!e.gave && !G.hide && G.sub === "chase" && Math.abs(e.x - G.chick.x) + Math.abs(e.y - G.chick.y) <= .62){ henEgg(e); return; }
  if (!e.home && e.t <= 0){ e.home = true; if (e.cat > -1) G.gl[e.cat].hen = 0; if (atCenter(e)) e.dir = -1; }
  if (e.cat > -1 && G.gl[e.cat].dead) e.cat = -1;
  var spd = e.home ? TUNE.hen.home : TUNE.hen.speed;
  if (e.dir < 0 && atCenter(e)) henPick(e);
  advance(e, spd * dt, canHen, henPick, function(h){ if (h.home && nestAt(Math.round(h.x), Math.round(h.y)) === h.k){ G.hen = null; G.hensHome++; return true; } return false; });
  if (G.hen && G.hen.dir === 1) G.hen.face = 1; else if (G.hen && G.hen.dir === 3) G.hen.face = -1;
}
/* the chick runs into a hen: she gives an egg (a life, up to TUNE.maxLives; when full, TUNE.hen.egg points), clucks,
   throws her wings up for TUNE.hen.joy s, lets her cat go, and runs home to her coop */
function henEgg(e){
  e.gave = true; e.joy = TUNE.hen.joy; e.home = true; e.t = 0; G.henEggs++;
  if (e.cat > -1){ G.gl[e.cat].hen = 0; e.cat = -1; }
  var fx = MX + e.x * T + 4, fy = MY + e.y * T + 4, hx = sx(fx), hy = sy(fy - 8);
  sfx("cluck"); burst(fx, fy - 2, 10, [P.cream, P.gold]);
  if (G.lives < TUNE.maxLives){ G.lives++; popup(hx, hy, "+1 EGG", P.cream); toast("+1 EGG", 2); say("The hen gave you an egg! You have " + G.lives + " eggs now."); }
  else { G.score += TUNE.hen.egg; popup(hx, hy, "+" + TUNE.hen.egg, P.gold); toast(TUNE.maxLives + " EGGS ALREADY! +" + TUNE.hen.egg, 2); say("The hen gave you an egg, but you already have " + TUNE.maxLives + ", so you get " + TUNE.hen.egg + " points instead."); }
}
/* yarn grows back (Just for fun): 30 s after it was eaten, on its own tile only, as a bonus (not needed to clear) */
function regrow(dt){
  for (var k = G.regrow.length - 1; k >= 0; k--){ var r = G.regrow[k]; r.t -= dt;
    if (r.t <= 0){ G.regrow.splice(k, 1); if (!G.seeds[r.i]){ G.seeds[r.i] = 3; G.regrown++; } } }
}
function scare(){
  sfx("power"); G.power = napSecs(); G.chain = 0;
  G.gl.forEach(function(q){ if (q.dead) return; q.scared = 1; });   /* every cat naps on the spot (moveGlitches) */
  toast("YARN! CATS ARE NAPPING!", 2.2); say("Yarn! The cats nap for a few seconds. Catch them!");
}
function glitchTarget(q){
  var c = G.chick, cx = Math.round(c.x), cy = Math.round(c.y);
  /* Just for fun: the cats hunt for 6 seconds, then wander for 7 (as the ghosts' scatter in Pac-Man), so there is room to breathe */
  if (G.play && q.hen > 0 && G.hen && !G.hen.home) return {x: Math.round(G.hen.x), y: Math.round(G.hen.y)};   /* chasing a hen */
  if (G.play && (G.chaseT + q.role * .7) % TUNE.playCycle[0] > huntSecs()) return null;
  if (q.role === 0) return {x: cx, y: cy};
  if (q.role === 1){ var d = c.dir > -1 ? c.dir : c.want > -1 ? c.want : 0; return {x: cx + CORE.DX[d] * 4, y: cy + CORE.DY[d] * 4}; }
  return null;   /* the wanderer: random turns */
}
function glitchPick(q){
  var x = Math.round(q.x), y = Math.round(q.y), opts = [], back = q.dir > -1 ? (q.dir + 2) % 4 : -1;
  if (q.home){   /* walking home (Just for fun, the chick is in a coop): the shortest way back to its port */
    var pt = G.M.ports[q.role], hp = CORE.path(G.M, x, y, pt.x, pt.y);
    q.dir = hp && hp.length ? hp[0] : -1; return; }
  for (var d = 0; d < 4; d++) if (d !== back && canGlitch(x + CORE.DX[d], y + CORE.DY[d])) opts.push(d);
  if (!opts.length){ q.dir = back > -1 && canGlitch(x + CORE.DX[back], y + CORE.DY[back]) ? back : -1; return; }
  var tg = q.scared ? null : glitchTarget(q);
  if (!tg){ q.dir = opts[Math.floor(G.rng() * opts.length)]; return; }
  var best = opts[0], bd = Infinity;
  opts.forEach(function(d){ var nx = x + CORE.DX[d], ny = y + CORE.DY[d], dd = (nx - tg.x) * (nx - tg.x) + (ny - tg.y) * (ny - tg.y); if (dd < bd){ bd = dd; best = d; } });
  q.dir = best;
}
function moveChick(dt){
  var c = G.chick;
  if (G.hide) return;
  if (c.dizzy > 0){ c.dizzy -= dt; return; }
  /* a reverse is allowed at once, mid-tile */
  if (c.want > -1 && c.dir > -1 && c.want === (c.dir + 2) % 4 && G.auto < 0){ c.dir = c.want; c.face = c.dir === 1 ? 1 : c.dir === 3 ? -1 : c.face; }
  lateTurn(c);
  autoDodge(c);
  if (c.dir < 0 && atCenter(c)) chickPick(c);
  var before = c.dir;
  advance(c, chickSpeed() * dt, canChick, chickPick, chickCenter);
  if (c.dir > -1) c.anim += dt;
  if (before > -1 && c.dir < 0 && G.sub === "chase") c.stopT = 0;
}
/* the cornering grace: the chick has just passed a crossing (by TUNE.lateTurn of a tile at most) where the asked-for
   way is open: back onto the crossing, and take the turn */
function lateTurn(c){
  if (c.want < 0 || c.dir < 0 || c.want === c.dir || c.want === (c.dir + 2) % 4 || G.auto > -1 || atCenter(c)) return false;
  var bx = c.x, by = c.y, dx = CORE.DX[c.dir], dy = CORE.DY[c.dir];
  if (dx) bx = dx > 0 ? Math.floor(c.x + 1e-6) : Math.ceil(c.x - 1e-6); else by = dy > 0 ? Math.floor(c.y + 1e-6) : Math.ceil(c.y - 1e-6);
  if (Math.abs(bx - c.x) + Math.abs(by - c.y) > TUNE.lateTurn + 1e-6 || !canChick(bx + CORE.DX[c.want], by + CORE.DY[c.want])) return false;
  c.x = bx; c.y = by; c.dir = c.want; if (c.dir === 1) c.face = 1; else if (c.dir === 3) c.face = -1;
  return true;
}
function moveGlitches(dt){
  for (var i = 0; i < G.gl.length; i++){ var q = G.gl[i];
    q.frame += dt * (RM ? 0 : 9);
    if (q.dead > 0){ q.dead -= dt; if (q.dead <= 0){ var p = G.M.ports[q.role]; q.x = p.x; q.y = p.y; q.dir = -1; q.dead = 0; q.boot = 1; q.scared = 0; } continue; }
    if (q.boot > 0){ q.boot -= dt; continue; }
    if (q.daze > 0){ q.daze -= dt; continue; }
    if (q.scared) continue;   /* napping (a yarn ball): it stays right where it is until G.power runs out */
    if (q.home){ var hp = G.M.ports[q.role];   /* home: wait there while the chick hides, then back to work */
      if (atCenter(q) && Math.round(q.x) === hp.x && Math.round(q.y) === hp.y){ q.dir = -1; if (!G.hide) q.home = false; continue; } }
    if (q.dir < 0 && atCenter(q)) glitchPick(q);
    advance(q, q.speed * dt, canGlitch, glitchPick, null);
  }
}
function collide(){
  var c = G.chick; if (c.inv > 0 || c.dizzy > 0 || G.hide) return;
  for (var i = 0; i < G.gl.length; i++){ var q = G.gl[i]; if (q.dead > 0 || q.boot > 0 || q.home) continue;
    if (Math.abs(q.x - c.x) + Math.abs(q.y - c.y) > .62) continue;
    if (q.scared){ G.chain++; var pts = TUNE.pts.scare * Math.pow(2, Math.min(3, G.chain - 1)); G.score += pts; G.scared++; q.dead = TUNE.respawn; q.scared = 0;
      var px = MX + q.x * T + 4, py = MY + q.y * T + 4; popup(sx(px), sy(py - 6), "+" + pts, P.teal); burst(px, py, 14, GCOL[q.role]); sfx("scare", G.chain - 1); say("You caught " + GSAY[q.role].toLowerCase() + " napping! It goes back to the barn. " + pts + " points."); continue; }
    return bonk(q);
  }
}
function bonk(q){
  var c = G.chick; G.bonks++; G.streakBonks = (G.streakBonks || 0) + 1; c.dizzy = .7; c.inv = TUNE.inv + .7; c.want = -1; c.dir = -1;
  burst(MX + c.x * T + 4, MY + c.y * T + 4, 10, [P.cream, P.gold]); if (!RM) G.shake = .3;
  if (G.mode === "normal"){
    sfx("bonk"); q.daze = 1.6; q.dir = q.dir > -1 ? (q.dir + 2) % 4 : -1;
    toast("BONK! BACK TO THE MIDDLE.", 2); say("Bonk! " + GSAY[q.role] + " bumped you back to the middle.");
    G.knock = .7;
  } else if (G.mode === "timeattack"){
    sfx("hurt"); G.clock = Math.max(0, G.clock - TUNE.bonkSecs); popup(W / 2 + 4, 14, "−" + TUNE.bonkSecs + " S", P.orange);
    toast("BONK! −" + TUNE.bonkSecs + " SECONDS", 2); say("Bonk! " + GSAY[q.role] + " cost you " + TUNE.bonkSecs + " seconds.");
    G.knock = .7;
  } else {
    sfx("hurt"); G.lives--; toast("OUCH! −1 EGG", 2); say("Ouch! " + GSAY[q.role] + " got you. You lose an egg." + (G.lives <= 0 ? "" : " " + G.lives + (G.lives === 1 ? " egg" : " eggs") + " left."));
    if (G.lives <= 0){ G.sub = "chase"; G.endAfter = true; G.knock = .9; return; }
    G.knock = .7;
  }
}
function toast(t, s){ G.toast = t; G.toastT = s || 2; }

/* ---------- one fixed step (1/120 s) ---------- */
function step(dt){
  if (state === "title"){ title.t += dt; return; }
  if (state !== "play" || paused || !G) return;
  G.t += dt; clk += dt; if (G.shake > 0) G.shake -= dt; if (G.toastT > 0) G.toastT -= dt; if (G.hint > 0) G.hint -= dt;
  particles(dt);
  var sub = G.sub, c = G.chick;
  if (c.peck > 0) c.peck -= dt; if (c.inv > 0 && sub === "chase") c.inv -= dt;
  if (sub === "ready"){ if (G.t > TUNE.readySecs){ if (G.play) startField(0); else nextQ(); } return; }
  if (sub === "stage"){ if (G.t > TUNE.stageSecs){ G.banner = null; if (G.play) startField(G.pendingStage); else { setMaze(G.pendingStage); startQ(); } } return; }
  if (sub === "end"){ if (G.t > TUNE.endSecs) results(); return; }
  if (sub === "judge"){ if (G.t > (G.pick === G.cur.right ? TUNE.okSecs : TUNE.wrongSecs) && !G.hold) next(); updateNext(); return; }
  if (G.mode === "timeattack" && (sub === "read" || sub === "chase")){
    var before = Math.ceil(G.clock); G.clock -= dt;
    if (G.clock <= 10 && Math.ceil(G.clock) < before && G.clock > 0) sfx("tick");
    if (G.clock <= 0){ G.clock = 0; return over("TIME UP!"); }
  }
  if (sub === "read"){
    G.readT += dt; updateBar();
    var left = G.readMax - G.readT; if (left < 3 && Math.ceil(left) !== G.ticked && left > 0){ G.ticked = Math.ceil(left); sfx("tick"); }
    if (G.readT >= G.readMax){ G.forceGo = true; go(); }
    else if (G.mode === "normal" && G.readT > 25 && !G.nudged){ G.nudged = true; var cs = ov.querySelector("#card .cs"); if (cs){ cs.textContent = "Ready? Tap GO! when you are. Take all the time you need."; cs.classList.add("nudge"); } }
    return;
  }
  /* chase */
  if (G.knock > 0){ G.knock -= dt; if (G.knock <= 0){ G.knock = 0; if (G.endAfter) return over("GAME OVER"); resetActors(false); G.chick.inv = TUNE.inv; } return; }
  G.chaseT += dt;
  if (G.play){ for (var sk = 0; sk < 4; sk++) if (G.shut[sk] > 0) G.shut[sk] = Math.max(0, G.shut[sk] - dt);
    if (G.hide){ G.hide.t -= dt; if (G.hide.t <= 0) hopOut(-1); }
    G.gl.forEach(function(q){ if (q.hen > 0) q.hen -= dt; });
    hens(dt); regrow(dt); }
  if (G.power > 0){ G.power -= dt; if (G.power <= 0){ G.power = 0; G.gl.forEach(function(q){ q.scared = 0; }); } }
  /* a finger held on the pad keeps asking for its arrow (after a bump cleared the turn, too) */
  if (padPtr != null && padHeld > -1 && G.chick.want < 0 && !G.hide && !(G.chick.dizzy > 0)) G.chick.want = padHeld;
  moveChick(dt); if (G.sub !== "chase") return;
  moveGlitches(dt); collide();
  if (G.chaseT > 6 && G.k < 2 && G.mode === "normal" && !G.hinted){ G.hinted = true; toast(R.coarse() ? "SWIPE OR USE THE PAD" : "USE THE ARROW KEYS OR WASD", 3); }
}
function particles(dt){
  for (var k = 0; k < PARTS.length; k++){ var p = PARTS[k]; if (p.life <= 0) continue; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 110 * dt; }
  for (k = 0; k < POPS.length; k++){ var q = POPS[k]; if (q.life <= 0) continue; q.life -= dt * .9; q.y -= 14 * dt; }
}

/* ---------- drawing ----------
   g draws on the visible canvas at the screen's own pixel density (HS device px per game px, set in hiFit), so the
   Chick Code art keeps its fine pixels while the game's layout stays 160 x 240. */
var HS = 1, DRAW = {seeds: true, actors: true};   /* DRAW: the test hook _draw() can leave the seeds or the actors out */
function draw(now){
  g.setTransform(HS, 0, 0, HS, 0, 0); g.imageSmoothingEnabled = false;
  if (state === "title"){ drawTitle(now); return; }
  if (!G) return;
  var sx = 0, sy = 0, i;
  if (G.shake > 0 && !RM){ sx = Math.random() < .5 ? -1 : 1; sy = Math.random() < .5 ? -1 : 0; }
  g.save(); g.translate(sx, sy);
  g.fillStyle = P.night2; g.fillRect(-2, -2, W + 4, H + 4);
  if (G.M){
    g.fillStyle = root.ChickPix ? root.ChickPix.C.g1 : "#a9d18e"; g.fillRect(0, MY, W, FH);
    g.save(); g.translate(G.M.ox, G.M.oy); g.scale(G.M.Z, G.M.Z);
    g.drawImage(G.art, 0, MY, W, T * G.M.H);
    if (DRAW.seeds) seeds(now); nests(now); if (DRAW.actors){ henDraw(now); glitches(now); chick(now); } sparks();
  }
  for (i = 0; i < PARTS.length; i++){ var p = PARTS[i]; if (p.life <= 0) continue; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); }
  if (G.M) g.restore();
  for (i = 0; i < POPS.length; i++){ var q = POPS[i]; if (q.life <= 0) continue; txt(q.t, q.x, q.y, q.c, {align: "center", shadow: P.ink}); }
  hud(); strip(); signs(); bottomBar();
  if (G.sub === "ready") big("GET READY!", P.gold, G.play ? "3 EGGS · PECK EVERY SEED" : G.mode === "timeattack" ? "150 SECONDS" : G.mode === "endless" ? "ENDLESS" : "10 QUESTIONS", 116);
  else if (G.sub === "stage" && G.banner) big(G.banner.a, P.gold, G.banner.b, 116);
  else if (G.sub === "end") big(G.end, G.end === "ALL CLEAR!" ? P.gold : P.pink, "", 124);
  else if (G.sub === "read") readDim();
  if (paused){ g.fillStyle = "rgba(34,20,14,.85)"; g.fillRect(0, 0, W, H); }
  g.restore();
}
/* the field's scale: the small Just for fun fields are drawn with bigger tiles so they fill the same area as the 19 x 17
   mazes (FH px between the fences; in Just for fun also the sign rows above and below, PH px, so a 13 x 15 farm gets
   12 px tiles: about 26 CSS px on a 360-390 px phone). Where the field covers a sign row, no fence is drawn there. Field drawing works in "field px" as for a 19 x 17 maze (tile x at MX + x * T); the
   canvas transform puts field px p on screen at M.ox + M.Z * p (Z: 1, or 1.25 to 1.75 for the small fields). */
var FH = T * 17, PH = SBY + SH - SAY;
function fieldFit(M){
  var fh = G && G.play ? PH : FH, top = MY + (FH - fh) / 2;
  var z = Math.min((W - 4) / (M.W * T), fh / (M.H * T)); M.Z = z = Math.max(1, Math.floor(z * 8 + 1e-9) / 8);
  M.ox = (W - M.W * T * z) / 2 - z * MX; M.oy = top + (fh - M.H * T * z) / 2 - z * MY;
}
function sx(x){ return G.M ? G.M.ox + G.M.Z * x : x; }   /* field px to screen px (for the score pop-ups) */
function sy(y){ return G.M ? G.M.oy + G.M.Z * y : y; }
function px(x){ return Math.round(MX + x * T + 4); }
function py(y){ return Math.round(MY + y * T + 4); }
/* seeds (owner, 12 Dec 2026: easier to spot; smaller and softer, 12 Dec 2026 later): a plump grain of 6 x 6 grain px in
   the middle of its tile, golden with a soft dark-brown outline and a light shine, on a soft shadow. A grain px is 65% of a
   field px, scaled with the tile but at most 1 game px (so the big tiles of the small fields keep small seeds), drawn
   in whole device px (at least 2) so it stays crisp. The middle of every path tile is kept clear of the coops, ramps,
   gates and highlights, so nothing ever covers a seed (tools/check_coop.py checks the pixels, at GRAINS: the boxes drawn
   last, in device px). */
var GRAIN = ["..KK..", ".KYyK.", "KYyyoK", "KyyyoK", ".KooK.", "..KK.."], GRAIN_C = {K: "#6b4423", Y: "#fff3b0", y: "#ffc93c", o: "#e09a1c"}, GRAINS = {};
function grain(i, cx, cy, tf){
  var q = Math.max(2, Math.round(HS * Math.min(.65 * G.M.Z, 1))), x = Math.round(tf.a * (cx + 4) + tf.e - 3 * q), y = Math.round(tf.d * (cy + 4) + tf.f - 3 * q);
  GRAINS[i] = {x: x, y: y, q: q}; grainPx(x, y, q);
}
/* a grain centered on (x, y) in the current canvas units, gp game px a grain px (the title screen, the bottom bar) */
function grainAt(x, y, gp){
  var tf = g.getTransform(), q = Math.max(2, Math.round(HS * gp)); g.setTransform(1, 0, 0, 1, 0, 0);
  grainPx(Math.round(tf.a * x + tf.e - 3 * q), Math.round(tf.d * y + tf.f - 3 * q), q); g.setTransform(tf);
}
/* the grain itself, in device px (the canvas transform is reset around it): q device px a grain px */
function grainPx(x, y, q){
  g.fillStyle = "rgba(59,36,25,.24)"; g.fillRect(x + q, y + 6 * q, 4 * q, Math.max(1, Math.round(q / 2)));
  for (var r = 0; r < 6; r++) for (var c = 0; c < 6; c++){ var k = GRAIN[r][c]; if (k === ".") continue; g.fillStyle = GRAIN_C[k]; g.fillRect(x + c * q, y + r * q, q, q); }
}
function seeds(now){
  var M = G.M, bob = RM ? 0 : Math.floor(now / 350) % 2, tf = g.getTransform(); GRAINS = {};
  for (var y = 0; y < M.H; y++) for (var x = 0; x < M.W; x++){ var s = G.seeds[y * M.W + x]; if (!s) continue;
    var cx = MX + x * T, cy = MY + y * T;
    if (s === 1){ g.setTransform(1, 0, 0, 1, 0, 0); grain(y * M.W + x, cx, cy, tf); g.setTransform(tf); }
    else { g.fillStyle = "rgba(59,36,25,.22)"; g.fillRect(cx + 1.5, cy + 7, 5, 1); g.drawImage(SP.yarn, cx - .5, cy - 1 - bob * .5, 9, 9); }
  }
  /* a yarn ball growing back: for its last TUNE.sprout seconds a small ball swells on its tile, blinking softly */
  if (G.play) G.regrow.forEach(function(r){ if (r.t > TUNE.sprout || G.seeds[r.i]) return;
    var k = 1 - r.t / TUNE.sprout, z = 3 + 5 * k, x = r.i % M.W, y = (r.i - x) / M.W, cx = MX + x * T + 4, cy = MY + y * T + 4;
    g.globalAlpha = RM ? .7 : Math.floor(now / 160) % 2 ? .9 : .45; g.drawImage(SP.yarn, cx - z / 2, cy - z / 2, z, z); g.globalAlpha = 1;
    if (!RM && k < .5){ g.fillStyle = "#7fb26c"; g.fillRect(cx - .5, cy + z / 2, 1, 2); } });
}
/* the shapes that go with the letters (so a coop never depends on color): triangle, circle, square, diamond, 5 x 5 */
var SHP = [["..#..", ".###.", ".###.", "#####", "#####"], [".###.", "#####", "#####", "#####", ".###."], ["#####", "#####", "#####", "#####", "#####"], ["..#..", ".###.", "#####", ".###.", "..#.."]];
function shape(k, x, y, col){ g.fillStyle = col; var s = SHP[k]; for (var r = 0; r < 5; r++) for (var c = 0; c < 5; c++) if (s[r][c] === "#") g.fillRect(x + c, y + r, 1, 1); }
/* a little hen coop (art.js coop()), 15 x 16 screen px, with a sign board on its front: the letter in the game's pixel
   capitals (5 x 7), so A-D read clearly at phone size. plate: the board's color; letter: null draws an egg instead. */
var CC = {K: "#3b2419", roof: "#7a3f2c", roof2: "#94523a", wall: "#f8edd8", wall2: "#ead8b8", door2: "#6e4630", M: "#d9a640", Y: "#ffd65c", W: "#fffcf0"};
function coopAt(x0, y0, letter, plate){
  function r(x, y, w, h, c){ g.fillStyle = c; g.fillRect(x0 + x, y0 + y, w, h); }
  r(1, 16, 14, 1, "rgba(59,36,25,.25)");
  for (var i = 0; i < 6; i++){ var w = 5 + 2 * i, x = (15 - w) / 2; r(x, i, w, 1, i === 0 ? CC.K : i % 2 ? CC.roof : CC.roof2); r(x, i, 1, 1, CC.K); r(x + w - 1, i, 1, 1, CC.K); }
  r(0, 6, 15, 1, CC.K);
  r(1, 7, 13, 9, CC.wall); r(1, 7, 1, 9, CC.K); r(13, 7, 1, 9, CC.K); r(1, 15, 13, 1, CC.K); r(2, 12, 11, 1, CC.wall2);
  /* the round door with straw: tall without a sign, short under the sign board */
  var d = letter ? 12 : 10;
  r(5, d + 1, 5, 14 - d, CC.door2); r(6, d, 3, 1, CC.K); r(5, d + 1, 1, 14 - d, CC.K); r(9, d + 1, 1, 14 - d, CC.K); r(6, 14, 3, 1, CC.M); r(7, 13, 1, 1, CC.Y);
  /* the sign board with the letter, over the gable */
  if (letter){ r(3, 0, 9, 11, CC.K); r(4, 1, 7, 9, plate); txt(letter, x0 + 7.5, y0 + 2, CC.K, {align: "center"}); }
}
function coopBox(n){ var tx = MX + n.x * T, ty = MY + n.y * T; return {x: n.x < G.M.W / 2 ? tx + T - 15 : tx, y: n.y < G.M.H / 2 ? ty + T - 16 : ty}; }
function nests(now){
  if (G.play) return playCoops(now);
  var M = G.M, judged = G.sub === "judge" && G.cur;
  M.nests.forEach(function(n){
    var k = n.k, right = judged && k === G.cur.right, picked = judged && k === G.pick, b = coopBox(n);
    /* the glow round the coop stops at the edge pixel of an open neighbor tile, so it never covers a seed */
    var tx = MX + n.x * T, ty = MY + n.y * T, hx = CORE.open(M, n.x - 1, n.y) ? tx - 1 : b.x - 2, hy = CORE.open(M, n.x, n.y - 1) ? ty - 1 : b.y - 1;
    var hw = (CORE.open(M, n.x + 1, n.y) ? tx + T + 1 : b.x + 17) - hx, hh = (CORE.open(M, n.x, n.y + 1) ? ty + T + 1 : b.y + 18) - hy;
    if (right){ g.fillStyle = "rgba(255,214,92,.5)"; g.fillRect(hx, hy, hw, hh); }
    else if (picked){ g.fillStyle = "rgba(246,150,140,.45)"; g.fillRect(hx, hy, hw, hh); }
    coopAt(b.x, b.y, CORE.LETTERS[k], right ? "#ffd65c" : picked ? "#c9b9ad" : "#fffcf0");
    if (right && !RM && Math.floor(now / 250) % 2) burstDots(b.x + 7, b.y + 9);
  });
}
/* Just for fun: a coop ON its corner (Dec 2026, two ways in). A little hen house stands on the fence beside the corner (its
   roof away from the paths), and the corner tile itself is its straw porch, open on two sides: a ramp onto the row
   (left or right) and an open gate with a ramp onto the column (up or down). A wooden rail closes the fence side.
   Drawn in field px round the coop tile (tx, ty); fh: the row path's side (1 right, -1 left), fv: the column path's
   side (1 below, -1 above). */
var CW = {straw: "#e9bf55", straw2: "#c9952f", fleck: "#fff0a8", ramp: "#8c5c3e", ramp2: "#c08a5c", rail: "#8c5c3e"};
function cornerBox(n){ var hd = n.doors.filter(function(o){ return horiz(o.d); })[0], vd = n.doors.filter(function(o){ return !horiz(o.d); })[0];
  return {tx: MX + n.x * T, ty: MY + n.y * T, fh: hd ? (hd.d === 1 ? 1 : -1) : (n.x < G.M.W / 2 ? 1 : -1), fv: vd ? (vd.d === 2 ? 1 : -1) : (n.y < G.M.H / 2 ? 1 : -1)}; }
function coopCorner(b, hidden, shut){
  var tx = b.tx, ty = b.ty, fh = b.fh, fv = b.fv;
  /* r: a rect in tile-local px (x 0..7 across the tile, toward the row path as x grows) */
  function r(x, y, w, h, c){ g.fillStyle = c; g.fillRect(fh > 0 ? tx + x : tx + T - x - w, ty + y, w, h); }
  /* the house: 9 px wide, on the fence column beside the tile (x -8..0); top coops reach up into the fence row, bottom
     coops down into it; its door (x -2..0) opens into the porch level with the tile */
  var hy = fv > 0 ? -9 : -3, hh = 16;   /* roof top, total height */
  r(-8, hy + hh, 9, 1, "rgba(59,36,25,.25)");
  r(-5, hy, 3, 1, CC.K); r(-6, hy + 1, 5, 1, CC.roof2); r(-7, hy + 2, 7, 1, CC.roof); r(-8, hy + 3, 9, 1, CC.roof2); r(-8, hy + 4, 9, 1, CC.K);
  r(-6, hy + 1, 1, 1, CC.K); r(-2, hy + 1, 1, 1, CC.K); r(-7, hy + 2, 1, 1, CC.K); r(-1, hy + 2, 1, 1, CC.K); r(-8, hy + 3, 1, 1, CC.K); r(0, hy + 3, 1, 1, CC.K);
  r(-8, hy + 5, 9, hh - 6, CC.wall); r(-8, hy + 5, 1, hh - 5, CC.K); r(0, hy + 5, 1, hh - 5, CC.K); r(-8, hy + hh - 1, 9, 1, CC.K); r(-7, hy + hh - 4, 7, 1, CC.wall2);
  var wy = fv > 0 ? hy + 6 : hy + hh - 6; r(-6, wy, 2, 2, CC.K); r(-6, wy, 1, 1, CC.Y);   /* a little window, on the fence side */
  /* the door into the porch */
  r(-2, 1, 3, 6, CC.door2); r(-2, 0, 3, 1, CC.K); r(-3, 1, 1, 6, CC.K); r(0, 1, 1, 6, CC.door2);
  /* the porch: golden straw on the tile, framed by a rail on the fence side */
  r(1, 1, 7, 6, CW.straw); r(2, 2, 1, 1, CW.straw2); r(5, 3, 2, 1, CW.straw2); r(3, 5, 1, 1, CW.fleck); r(6, 5, 1, 1, CW.fleck); r(4, 2, 1, 1, CW.fleck);
  var ry = fv > 0 ? 0 : 6; r(1, ry, 7, 2, CW.rail); r(1, ry + (fv > 0 ? 0 : 1), 7, 1, CC.K);
  /* the gate onto the column path: two dark posts, the gate leaf swung open (sticking out along the path), a ramp */
  var gy = fv > 0 ? 7 : 0, out = fv > 0 ? 1 : -1;
  r(1, gy, 7, 1, CW.straw2);
  r(1, fv > 0 ? 6 : -1, 1, 3, CC.K); r(7, fv > 0 ? 6 : -1, 1, 3, CC.K);
  if (!shut){ r(0, fv > 0 ? 8 : -4, 1, 4, CW.rail); r(-1, fv > 0 ? 8 : -4, 1, 4, CC.K); }
  r(2, gy + out, 5, 1, CW.ramp2);   /* one row of ramp on the door tile's edge, clear of its seed */
  /* the ramp onto the row path */
  r(8, 1, 1, 6, CW.straw); r(8, 5, 1, 1, CW.ramp2); r(8, 6, 1, 1, CW.ramp); r(7, fv > 0 ? 0 : 6, 2, 1, CC.K);   /* the ramp stays on the door tile's edge (px 0), clear of its seed */
  if (shut) gateBars(r, fv);
}
/* a coop cooling down (G.shut): a wooden gate across the column opening and a bar across the row opening */
function gateBars(r, fv){
  var gy = fv > 0 ? 6 : 0;
  r(1, gy - 1, 7, 4, CC.K); r(1, gy, 7, 2, CW.rail); r(1, gy, 7, 1, CW.ramp2); r(2, gy - 1, 1, 4, CC.K); r(6, gy - 1, 1, 4, CC.K);
  r(7, 0, 2, 8, CC.K); r(8, 1, 1, 6, CW.rail); r(8, 1, 1, 1, CW.ramp2); r(8, 4, 1, 1, CW.ramp2);
}
function playCoops(now){
  G.M.nests.forEach(function(n){ var b = cornerBox(n);
    coopCorner(b, G.hide && G.hide.k === n.k, G.shut[n.k] > 0);
    if (G.hide && G.hide.k === n.k) hiding(b, now);
  });
}
/* the chick in the porch, looking out at the row, with a gold timer bar on the house that runs down to the hop out */
function hiding(b, now){
  var spr = b.fh < 0 ? SP.f0 : SP.c1, bob = RM ? 0 : Math.floor(now / 400) % 2 * .5;
  worn(spr, b.tx - 1, b.fv > 0 ? b.ty - 2 - bob : b.ty + bob, 10);   /* the 2 px over the tile go on the fence side, off the door tile's seed */
  var w = 9 * Math.max(0, G.hide.t) / TUNE.hideSecs, hx = b.fh > 0 ? b.tx - 8 : b.tx + T - 1, by = b.fv > 0 ? b.ty + 8.5 : b.ty - 6;
  g.fillStyle = P.ink; g.fillRect(hx, by, 9, 2); g.fillStyle = P.gold; g.fillRect(b.fh > 0 ? hx : hx + 9 - w, by, w, 2);
}
function burstDots(cx, cy){ g.fillStyle = P.gold; g.fillRect(cx - 10, cy - 10, 1, 1); g.fillRect(cx + 9, cy - 10, 1, 1); g.fillRect(cx - 10, cy + 8, 1, 1); g.fillRect(cx + 9, cy + 8, 1, 1); }
/* the cats: full body, FRONT moving down, BACK moving up, SIDE facing the way they go (idle, step, idle, step); a yarn
   ball sends them into the NAP loaf (they stop where they are and nap until it wears off) */
var CS = 11 / 24;   /* cat art px to screen px: 24 art px = 11 screen px */
function catSprite(q, now){
  var S = SP.cat[q.role], f = RM ? 0 : Math.floor(q.frame) % 4, d = q.dir;
  if (q.scared) return {c: S.nap, bob: 0};
  if (d === 1) return {c: S.right[f], bob: 0}; if (d === 3) return {c: S.left[f], bob: 0};
  if (d === 0) return {c: S.back, bob: f % 2}; return {c: S.front, bob: d === 2 ? f % 2 : 0};
}
function glitches(now){
  var warn = G.power > 0 && G.power < 1.6;
  G.gl.forEach(function(q){
    var cx = px(q.x), by = py(q.y) + 4;
    if (q.dead > 0){ /* a little puff where it was caught */
      if (q.dead > TUNE.respawn - .5 && !RM){ g.fillStyle = "rgba(255,252,240,.75)"; for (var i = 0; i < 6; i++) g.fillRect(cx - 4 + ((i * 37) % 9), by - 8 + ((i * 53) % 7), 1, 1); }
      return; }
    var s = catSprite(q, now), c = s.c;
    if (q.scared && warn && !RM && Math.floor(now / 400) % 2) c = SP.cat[q.role].front;   /* waking up */
    var k = c.width === 24 && c.height === 13 ? CS * 1.15 : CS, w = c.width * k, h = c.height * k, x = cx - w / 2, y = by - h - s.bob * .4;   /* the nap loaf a little larger */
    g.fillStyle = "rgba(59,36,25,.22)"; g.fillRect(cx - 4, by - 1, 8, 1);
    if (q.boot > 0 && G.sub === "chase"){ g.globalAlpha = .45 + .25 * Math.max(0, 1 - q.boot); g.drawImage(c, x, y, w, h); g.globalAlpha = 1; return; }
    if (q.daze > 0){ g.globalAlpha = .75; g.drawImage(c, x, y, w, h); g.globalAlpha = 1; txt("z", cx + 3, y - 6, P.cream, {shadow: P.ink}); return; }
    g.drawImage(c, x, y, w, h);
    if (q.scared && !RM && Math.floor(now / 500) % 2) txt("z", cx + 3, y - 7, P.cream, {shadow: P.ink});
    else if (q.hen > 0 && G.hen && !G.hen.home) txt("!", cx + 3, y - 7, P.gold, {shadow: P.ink});   /* after the hen */
  });
}
/* the hen: front going down (or standing), back going up, side stepping left or right; wings up while she gives an egg */
function henDraw(now){
  var e = G.hen; if (!e) return;
  var f = RM ? 0 : Math.floor(e.anim * 8) % 2, S = SP.hen, spr, bob = 0;
  if (e.joy > 0){ spr = S.happy; bob = RM ? 0 : Math.floor(e.joy * 10) % 2; }
  else if (e.dir === 1 || e.dir === 3) spr = (e.face < 0 ? S.left : S.right)[f];
  else { spr = e.dir === 0 ? S.back : S.front; bob = e.dir > -1 ? f : 0; }
  var x = px(e.x) - 5, y = py(e.y) - 6 - bob * .5;
  g.fillStyle = "rgba(59,36,25,.22)"; g.fillRect(x + 2, py(e.y) + 4, 6, 1);
  g.drawImage(spr, x, y, 10, 10);
}
/* a chick sprite s px across, with the hat from the Prize Counter if one is worn (shared/prizes.js ICAPrizes.drawWorn) */
function worn(spr, x, y, s){ var PZ = root.ICAPrizes; if (PZ && PZ.drawWorn) PZ.drawWorn(g, spr, x, y, s); else g.drawImage(spr, x, y, s, s); }
/* peck sparkles from the Prize Counter (shared/prizes.js), in field px: the chick is drawn at half size, so a sparkle pixel is .5 */
function spark(x, y, n){ var PZ = root.ICAPrizes; if (PZ && PZ.sparkle) try { PZ.sparkle(g, x, y, {n: n, s: .5}); } catch(e){} }
function sparks(){ var PZ = root.ICAPrizes; if (PZ && PZ.sparkles) try { PZ.sparkles(g); } catch(e){} }
function chick(now){
  if (G.hide) return;   /* drawn in the coop door (hiding()) */
  var c = G.chick, x = px(c.x) - 5, y = py(c.y) - 6, f = c.face < 0, spr;
  if (G.knock > 0 || c.dizzy > 0) spr = f ? SP.f3 : SP.cd;
  else if (c.peck > 0) spr = f ? SP.f2 : SP.cp;
  else spr = (RM || c.dir < 0 || Math.floor(c.anim * 8) % 2 === 0) ? (f ? SP.f0 : SP.c1) : (f ? SP.f1 : SP.c2);
  g.fillStyle = "rgba(59,36,25,.22)"; g.fillRect(x + 2, y + 10, 6, 1);
  /* can't be bonked for a moment: a soft ring instead of blinking (no flashing) */
  if (c.inv > 0 && G.sub === "chase" && !(G.knock > 0)){ g.fillStyle = "rgba(124,196,194,.55)"; g.fillRect(x - 1, y + 10, 12, 1); g.fillRect(x - 1, y - 1, 12, 1); g.fillRect(x - 1, y, 1, 10); g.fillRect(x + 10, y, 1, 10); }
  worn(spr, x, y, 10);
  if (G.knock > 0 || c.dizzy > 0){ var a = (RM ? 0 : now / 120) % 4; txt("*", x + 1 + (a < 2 ? 0 : 6), y - 7, P.gold, {shadow: P.ink}); }
}
function pad6(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
/* an egg (a life in Just for fun), 5 x 6 */
var EGG = ["..##..", ".####.", ".####.", "######", "######", "######", ".####."];
function eggIcon(x, y, on){ for (var r = 0; r < EGG.length; r++) for (var c = 0; c < 6; c++) if (EGG[r][c] === "#"){ g.fillStyle = !on ? P.dot : (c === 4 && r > 2) || r === 6 ? "#e2cfae" : c === 1 && r < 3 ? "#ffffff" : "#fff6e0"; g.fillRect(x + c, y + r, 1, 1); } }
function hud(){
  g.fillStyle = P.night2; g.fillRect(0, 0, W, HUD);
  txt(pad6(G.score), 3, 1, P.gold);
  if (G.play){ if (G.top === undefined){ var tb = AFX.top(store(), boardOf()); G.top = tb == null ? 0 : tb; }
    /* YOUR BEST between the score and the eggs; with 4 or 5 eggs there is no room for "YOUR", so it shows as BEST */
    var ne = Math.max(TUNE.lives, G.lives), bx0 = 41, bx1 = W - 9 - (ne - 1) * 8 - 3, bn = AFX.num(Math.max(G.top, G.score)), bl = R.measure(px1("YOUR BEST " + bn), 1) <= bx1 - bx0 ? "YOUR BEST " + bn : "BEST " + bn;
    txt(bl, Math.round((bx0 + bx1) / 2), 1, P.cream, {align: "center"}); for (var e = 0; e < ne; e++) eggIcon(W - 9 - (ne - 1 - e) * 8, 1, e < G.lives); return; }
  if (G.mode === "timeattack"){ var s = Math.max(0, Math.ceil(G.clock)); txt(Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + s % 60, W / 2 + 4, 1, s <= 10 ? P.orange : P.cream, {align: "center"}); }
  else if (G.k >= 0) txt(G.plan ? "Q" + Math.min(G.k + 1, nQ()) + "/" + nQ() : "Q" + (G.k + 1), W / 2 + 4, 1, P.cream, {align: "center"});
  if (G.mode !== "normal"){ var max = Math.max(TUNE.lives, G.lives); for (var i = 0; i < max; i++) eggIcon(W - 9 - (max - 1 - i) * 8, 1, i < G.lives); }   /* lives are eggs in both kinds of play (owner, Dec 2026) */
  else if (G.streak > 1) txt("×" + G.streak, W - 3, 1, P.teal, {align: "right"});
}
/* the question strip (its text is the HTML layer, #qs); in Just for fun: the field and the seeds left */
function strip(){ g.fillStyle = P.ink; g.fillRect(0, QY, W, QH); g.fillStyle = "#1a0f0a"; g.fillRect(1, QY + 1, W - 2, QH - 2);
  if (G.play){
    R.text(g, G.sub === "ready" ? "JUST FOR FUN" : "FIELD " + ((G.sub === "stage" ? G.pendingStage : G.field) + 1), W / 2, QY + 5, P.gold, {align: "center", scale: 2, shadow: P.ink});
    if (G.sub === "chase" && G.hide){ txt("SAFE! OUT IN " + Math.ceil(G.hide.t), W / 2, QY + 25, P.gold, {align: "center"}); return; }
    txt(G.sub === "chase" ? "SEEDS LEFT " + G.seedsLeft : G.M ? layoutOf(G.sub === "stage" ? G.pendingStage : G.field).name : "PECK EVERY SEED!", W / 2, QY + 25, G.sub === "chase" ? P.cream : P.stone3, {align: "center"});
    return; }
  if (G.sub === "read" || G.sub === "ready" || G.sub === "stage"){
    R.text(g, G.sub === "read" ? "READ IT…" : G.M ? CORE.LAYOUTS[(G.sub === "stage" ? G.pendingStage : G.stage) % 3].name : "COOP CORNERS", W / 2, QY + 7, P.gold, {align: "center", scale: G.sub === "read" ? 2 : 1, shadow: P.ink});
    if (G.sub === "read") txt(G.mode === "normal" ? "THE FIELD WAITS FOR YOU" : "IT STARTS BY ITSELF!", W / 2, QY + 25, G.mode === "normal" ? P.stone3 : P.orange, {align: "center"});
    else if (SP.chick) worn(SP.chick, W / 2 - 10, QY + 15, 20);
  } }
/* a wooden fence (Just for fun has no answer signs) */
function fence(y){
  g.fillStyle = P.night2; g.fillRect(0, y, W, SH);
  g.fillStyle = "#3b2419"; g.fillRect(0, y + 6, W, 5); g.fillRect(0, y + 13, W, 5);
  g.fillStyle = "#a8744f"; g.fillRect(0, y + 7, W, 3); g.fillRect(0, y + 14, W, 3);
  for (var x = 4; x < W; x += 13){ g.fillStyle = "#3b2419"; g.fillRect(x - 1, y + 2, 6, 19); g.fillStyle = "#c08a5c"; g.fillRect(x, y + 3, 4, 17); g.fillStyle = "#e2b98a"; g.fillRect(x, y + 3, 1, 17); }
}
/* the four signs: a wooden board, a letter and shape badge on the outer edge (the answer text is HTML, .cc-sign) */
function signs(){
  if (G.play){ var M = G.M, ft = M ? sy(MY) : H, fb = M ? sy(MY + T * M.H) : 0;
    if (ft >= SAY + SH - .01) fence(SAY); if (fb <= SBY + .01) fence(SBY); return; }
  var near = nearNest(), judged = G.sub === "judge" && G.cur;
  SIGNS.forEach(function(s, k){
    var right = judged && k === G.cur.right, picked = judged && k === G.pick, hot = !judged && G.sub === "chase" && near === k;
    var edge = right ? P.gold : picked ? P.pink : hot ? P.cream : P.ink;
    g.fillStyle = edge; g.fillRect(s.x, s.y, s.w, SH); g.fillStyle = P.woodDk; g.fillRect(s.x + 1, s.y + 1, s.w - 2, SH - 2);
    g.fillStyle = "#5a3a2a"; g.fillRect(s.x + 1, s.y + 1, s.w - 2, 1);
    var bx = k % 2 ? s.x + s.w - 14 : s.x + 1;
    g.fillStyle = right ? P.gold : P.cream; g.fillRect(bx, s.y + 1, 13, SH - 2);
    txt(CORE.LETTERS[k], bx + 7, s.y + 3, P.ink, {align: "center"});
    g.fillStyle = P.ink; g.fillRect(bx + 3, s.y + 12, 7, 7); shape(k, bx + 4, s.y + 13, NCOL[k]);
  });
}
function nearNest(){
  if (!G.M || G.sub !== "chase") return -1; var c = G.chick, b = -1, bd = 5;
  G.M.nests.forEach(function(n){ var d = Math.abs(n.x - c.x) + Math.abs(n.y - c.y); if (d < bd){ bd = d; b = n.k; } });
  return b;
}
function bottomBar(){
  g.fillStyle = P.night2; g.fillRect(0, BAR, W, H - BAR); g.fillStyle = P.ink; g.fillRect(0, BAR, W, 1);
  if (G.toast && G.toastT > 0 && G.sub === "chase"){ txt(G.toast, W / 2, BAR + 4, P.gold, {align: "center"}); return; }
  grainAt(4, BAR + 6, .85); txt("x" + G.pecked, 9, BAR + 4, P.cream);
  if (G.power > 0 && G.sub === "chase"){ var nl = "CATS NAPPING", nx0 = 36 + R.measure(nl, 1) + 4, nw = W - 4 - nx0, w = Math.round(nw * Math.min(1, G.power / napSecs()));
    txt(nl, 36, BAR + 4, P.pink); g.fillStyle = P.dot; g.fillRect(nx0, BAR + 6, nw, 3); g.fillStyle = P.pink; g.fillRect(nx0, BAR + 6, w, 3); }
  else if (G.play) txt(G.sub === "chase" ? (Math.floor(G.chaseT / 4) % 2 ? "HIDE IN A COOP!" : "PECK EVERY SEED!") : "JUST FOR FUN", W / 2 + 10, BAR + 4, P.stone3, {align: "center"});
  else if (G.sub === "read") txt(G.mode === "normal" ? "TAKE YOUR TIME" : "READ FAST!", W / 2 + 10, BAR + 4, P.stone3, {align: "center"});
  else if (G.sub === "chase") txt(G.k === 0 && G.mode === "normal" ? (R.coarse() ? "SWIPE OR USE THE PAD" : "USE THE ARROW KEYS") : "FIND YOUR COOP!", W / 2 + 10, BAR + 4, P.stone3, {align: "center"});
  else if (G.M) txt((G.play ? layoutOf(G.sub === "stage" ? G.pendingStage : G.field) : CORE.LAYOUTS[(G.sub === "stage" ? G.pendingStage : G.M.k) % 3]).name, W / 2 + 10, BAR + 4, P.stone2, {align: "center"});
}
function readDim(){ g.fillStyle = "rgba(26,15,10,.4)"; g.fillRect(0, MY, W, T * 17); }
function big(t, col, sub, y){ g.fillStyle = "rgba(34,20,14,.9)"; g.fillRect(0, y - 4, W, sub ? 34 : 22); var sc = R.measure(t, 2) > W - 10 ? 1 : 2; R.text(g, t, W / 2, y, col, {align: "center", scale: sc, shadow: P.ink}); if (sub) txt(sub, W / 2, y + 18, P.cream, {align: "center", shadow: P.ink}); }
/* the title: the logo, a little farm field with the four lettered coops, the chick running and Mochi after her, Mugi */
var TBX = 20, TBY = 62, TBW = 120, TBH = 100, titleArt = null;
function titleField(){
  var CP = root.ChickPix, c = document.createElement("canvas"); c.width = TBW * AS; c.height = TBH * AS; var q = c.getContext("2d");
  q.fillStyle = "#a9d18e"; q.fillRect(0, 0, c.width, c.height); if (!CP) return c;
  CP.use(q); var cols = Math.ceil(c.width / AT), rows = Math.ceil(c.height / AT), pr = [4, 5], x, y;   /* the path: tile rows 4-5 (screen y 32-48) */
  for (y = 0; y < rows; y++) for (x = 0; x < cols; x++){
    if (pr.indexOf(y) > -1) CP.pathTile(x * AT, y * AT, x + y, [y === 5, true, y === 4, true]);
    else ((x * 7 + y * 3) % 5 === 0 ? CP.flowers(x * AT, y * AT, x + y * 3) : CP.grass(x * AT, y * AT, x * 3 + y));
  }
  [[3, 1, "b"], [7, 1, "t"], [11, 2, "b"], [3, 7, "t"], [8, 7, "b"], [11, 7, "b"], [5, 2, "b"]].forEach(function(d){ (d[2] === "t" ? CP.tree : CP.bush)(d[0] * AT, d[1] * AT); });
  return c;
}
function drawTitle(now){
  var t = title.t, play = kindOf() === "play";
  g.fillStyle = P.night; g.fillRect(0, 0, W, H);
  g.fillStyle = P.dot; for (var y = 3; y < H; y += 9) for (var x = 3 + ((y / 9) % 2) * 5; x < W; x += 10) g.fillRect(x, y, 1, 1);
  R.text(g, "COOP", W / 2, 10, P.cream, {align: "center", scale: 3, shadow: P.ink});
  R.text(g, "CORNERS", W / 2, 36, P.gold, {align: "center", scale: 2, shadow: P.ink});
  if (!titleArt) titleArt = titleField();
  g.fillStyle = P.ink; g.fillRect(TBX - 2, TBY - 2, TBW + 4, TBH + 4); g.fillStyle = "#ecaa3e"; g.fillRect(TBX - 1, TBY - 1, TBW + 2, TBH + 2);
  g.drawImage(titleArt, TBX, TBY, TBW, TBH);
  [[TBX + 2, TBY + 2], [TBX + TBW - 17, TBY + 2], [TBX + 2, TBY + TBH - 18], [TBX + TBW - 17, TBY + TBH - 18]].forEach(function(p, k){ coopAt(p[0], p[1], play ? null : CORE.LETTERS[k], "#fffcf0"); });
  /* grain along the path, the chick pecking her way right, Mochi behind; a yarn ball and a napping Soba at the bottom */
  var cyc = RM ? .45 : (t % 6) / 6, chx = TBX + 14 + cyc * 96, pyy = TBY + 40;
  for (var sx = TBX + 14; sx < TBX + TBW - 6; sx += 8) if (sx > chx + 4) grainAt(sx + 1, pyy, .65);
  if (SP.chick) worn(RM || Math.floor(now / 250) % 2 ? SP.chick : SP.step, Math.round(chx) - 8, pyy - 15, 16);
  var gx = Math.round(chx) - 30, cf = RM ? 0 : Math.floor(now / 130) % 4;
  if (gx - 9 >= TBX && SP.cat) g.drawImage(SP.cat[0].right[cf], gx - 9, pyy - 15, 18, 15);
  if (SP.cat){ g.drawImage(SP.cat[1].nap, TBX + 64, TBY + 76, 18, 9.75); if (!RM && Math.floor(now / 600) % 2) txt("z", TBX + 82, TBY + 68, P.cream, {shadow: P.ink}); }
  if (SP.yarn) g.drawImage(SP.yarn, TBX + 46, TBY + 78, 8, 8);
  txt(play ? "Peck every seed," : "Read the question,", W / 2, 170, P.cream, {align: "center"});
  txt(play ? "dodge the barn cats!" : "run to the right coop!", W / 2, 180, P.cream, {align: "center"});
  if (SP.mugi) g.drawImage(SP.mugi, 6, 194, 20, 32);
  /* the start card (Retro.StartCard) covers the bottom: game type, mode, course, your best and Start */
  var cn = play ? "JUST FOR FUN" : courseOf() ? "QUIZ RUN · " + courseName(courseOf()) : "FINISH A LESSON FIRST"; cn = String(cn).toUpperCase();
  if (R.measure(cn, 1) > 124){ while (cn.length > 4 && R.measure(cn + "…", 1) > 124) cn = cn.slice(0, -1); cn = cn.replace(/[\s·,:]+$/, "") + "…"; }   /* too long: shortened with … */
  txt(cn, W / 2 + 6, 227, P.stone3, {align: "center"});
}

/* ---------- the HTML layer over the canvas: question strip, answer signs, reading and answer cards ---------- */
function pos(el, x, y, w, h){ el.style.left = (x / W * 100) + "%"; el.style.top = (y / H * 100) + "%"; el.style.width = (w / W * 100) + "%"; el.style.height = (h / H * 100) + "%"; }
var U = 2.5;
/* the site's text size setting (Settings: Smaller / Normal / Larger) scales the text layer too */
function TX(){ var z = document.documentElement.getAttribute("data-size"); return z === "large" ? 1.18 : z === "small" ? .92 : 1; }
function fitText(el, start, min){
  if (!el || el.hidden) return; var s = start; el.style.fontSize = s + "px";
  var guard = 0; while ((el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) && s > min && guard++ < 40){ s -= .5; el.style.fontSize = s + "px"; }
}
function refit(){
  if (!ov) return;
  var qs = ov.querySelector("#qs .qt"); if (qs) fitText(qs, Math.max(11, Math.min(21, U * 5.2 * TX())), 9);
  /* the four signs share one size: as big as the longest answer allows (short answers like a kanji are not left tiny) */
  var ts = [].slice.call(ov.querySelectorAll(".cc-sign .t")).filter(function(t){ return t.innerHTML; }), min = 99;
  ts.forEach(function(t){ fitText(t, Math.max(12, Math.min(24, U * 6.2 * TX())), 8.5); min = Math.min(min, parseFloat(t.style.fontSize)); });
  ts.forEach(function(t){ t.style.fontSize = min + "px"; });
  var cq = ov.querySelector("#card .cq");
  if (cq) fitText(cq, Math.max(15, Math.min(32, U * 7.6 * TX())), 11);
  var cw = ov.querySelector("#card .cw"); if (cw) fitText(cw, Math.max(12, Math.min(21, U * 5.2 * TX())), 9.5);
}
function setStrip(on){
  var el = ov.querySelector("#qs");
  if (!on || !G || !G.cur){ el.innerHTML = ""; el.hidden = true; return; }
  el.hidden = false; el.innerHTML = '<span class="qt">' + md(G.cur.q.q) + '</span>'; refit();
}
function setSigns(c){
  ov.querySelectorAll(".cc-sign").forEach(function(s, k){ var t = s.querySelector(".t"); t.innerHTML = c ? md(c.opts[k].t) : ""; s.hidden = !c; s.classList.remove("ok", "no"); });
  refit();
}
/* a "why" without its "Right." or "Correct." opener (it reads oddly under NOT QUITE, and RIGHT! already says it) */
function whyOf(o){ return String((o && o.why) || "").replace(/^\s*(Right|Correct|Yes|Exactly|That's right|That’s right)\s*[.!:,;–—-]\s*/i, ""); }
function qCourse(q){ var t = ICA.tracks[CORE.trackOf(q.unit)]; return t ? t.name : ""; }
function showRead(){
  var c = G.cur, card = ov.querySelector("#card");
  setStrip(false); setSigns(c);
  var hdr = (G.plan ? "QUESTION " + (G.k + 1) + " OF " + nQ() : "QUESTION " + (G.k + 1)) + " · " + esc(qCourse(c.q).toUpperCase());
  card.className = "cc-card read"; card.hidden = false; midCard(card, 3, T * 17 - 6);
  card.innerHTML = '<p class="ch">' + hdr + '</p><div class="cq"><div class="qi">' + md(c.q.q) + '</div></div>' +
    '<p class="cs">' + (G.mode === "normal" ? 'The answers are on the signs. The field waits: tap GO! when you’re ready.' : 'The answers are on the signs. The field starts when the bar runs out.') + '</p>' +
    (G.mode === "normal" ? '' : '<div class="cbar" aria-hidden="true"><i></i></div>') + '<button type="button" class="cgo" id="go">GO! <span aria-hidden="true">▶</span></button>';
  refit(); updateBar();
  var b = card.querySelector("#go"); if (b && !R.coarse()) b.focus({preventScroll: true});
}
/* a card centered on the field, as tall as its text (up to maxH), so the field and the cats still show around it */
function midCard(card, x, maxH){ pos(card, x, MY, W - 2 * x, maxH); card.style.height = "auto"; card.style.maxHeight = (maxH / H * 100) + "%"; card.style.top = ((MY + T * 17 / 2) / H * 100) + "%"; card.style.transform = "translateY(-50%)"; }
function updateBar(){ var i = ov && ov.querySelector("#card .cbar i"); if (i && G) i.style.transform = "scaleX(" + Math.max(0, 1 - G.readT / G.readMax).toFixed(3) + ")"; }
function showJudge(e){
  var c = e.cur, card = ov.querySelector("#card"), rt = c.opts[c.right], ok = e.ok;
  ov.querySelectorAll(".cc-sign").forEach(function(s, k){ s.classList.toggle("ok", k === c.right); s.classList.toggle("no", !ok && k === e.pick); });
  var why = whyOf(rt);
  card.className = "cc-card judge " + (ok ? "good" : "bad"); card.hidden = false; midCard(card, 6, 96);
  card.innerHTML = '<p class="ct">' + (ok ? "RIGHT! +" + AFX.num(e.pts) + (G.streak > 1 ? ' <span class="sk">' + G.streak + ' IN A ROW</span>' : '') : "NOT QUITE") + '</p>' +
    '<p class="ca"><b class="cl">' + CORE.LETTERS[c.right] + '</b> ' + md(rt.t) + '</p>' +
    '<div class="cw">' + md(why) + (!ok && c.opts[e.pick] && c.opts[e.pick].why ? '<span class="cx"> ' + CORE.LETTERS[e.pick] + ': ' + md(whyOf(c.opts[e.pick])) + '</span>' : '') + '</div>' +
    '<button type="button" class="cgo" id="nx">NEXT <span aria-hidden="true">▶</span></button>';
  refit(); updateNext();
  var b = card.querySelector("#nx"); if (b && !R.coarse()) b.focus({preventScroll: true});
}
function updateNext(){ var b = ov && ov.querySelector("#nx"); if (b) b.disabled = G.t < .5; }
function hideCard(){ var card = ov.querySelector("#card"); card.hidden = true; card.innerHTML = ""; }

/* ---------- page ---------- */
var PAUSE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 3 L17 10 L5 17 Z" fill="currentColor"/></svg>';
function setPaused(b){
  if (state !== "play" || !G || G.sub === "end") b = false;
  if (paused === b) return; paused = b; var pz = document.getElementById("pz"), mn = document.getElementById("menu");
  if (pz){ pz.setAttribute("aria-pressed", String(b)); pz.setAttribute("aria-label", b ? "Resume" : "Pause"); pz.innerHTML = b ? PLAY_SVG : PAUSE_SVG; }
  if (mn){ mn.innerHTML = b ? menuHTML() : ""; mn.hidden = !b; }
  ov.classList.toggle("off", b);
  if (b){ sfx("pause"); tune(null); R.session.off(); padUp(); say("Paused."); var rb = document.getElementById("resume"); if (rb) rb.focus({preventScroll: true}); }
  else { R.session.on(); music(); say("Game resumed."); cv.focus({preventScroll: true}); }
}
function howHTML(){
  var play = kindOf() === "play";
  return '<p class="rg-keys">' + (R.coarse() ? '<b>Swipe</b> on the field, or hold the <b>pad</b> under it, to steer the chick. Taps on the field do nothing' + (play ? '.' : ', so you can’t choose an answer by accident. Tap <b>GO!</b> when you’ve read the question.') :
    'Steer with the arrow keys or <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>. Press a direction early to turn at the next corner (a little late works too!). ' + (play ? '' : 'Press <kbd>Space</kbd> for GO and NEXT. Press <kbd>1</kbd> to <kbd>4</kbd> to send the chick to coop A to D. ') + 'Press <kbd>P</kbd> to pause.') + '</p>';
}
function rulesHTML(){
  if (kindOf() === "play") return '<ul class="rg-keys cc-rules">' +
    '<li><b>Goal:</b> Peck every seed to clear the field. Watch out for the barn cats: one chases you, one tries to block your way, and one wanders around. Getting caught costs an egg, and you start with ' + TUNE.lives + '.</li>' +
    '<li><b>Safe coops:</b> Go into any corner coop to hide. The cats will give up and walk home. ' + (R.coarse() ? 'Swipe or use the pad' : 'Press any arrow key') + ' to hop back onto the path, or wait ' + TUNE.hideSecs + ' seconds.</li>' +
    '<li><b>Yarn balls:</b> Grab a yarn ball to make the cats nap for a few seconds. Run into them for bonus points! Yarn balls come back after a while.</li>' +
    '<li><b>Bonus hens:</b> From Field ' + (TUNE.hen.from + 1) + ' on, a hen sometimes comes out, and a cat chases her. Catch her to get an extra egg (up to ' + TUNE.maxLives + ')! If you already have ' + TUNE.maxLives + ', you get ' + TUNE.hen.egg + ' points instead.</li></ul>';
  return '<p class="rg-keys">Read the question; ' + (modeOf() === "normal" ? 'the field waits until you press GO.' : 'the field starts on its own when the bar runs out (or press GO).') + ' The four answers hang on the signs: <b>A</b> <span aria-hidden="true">▲</span> top left, <b>B</b> <span aria-hidden="true">●</span> top right, <b>C</b> <span aria-hidden="true">■</span> bottom left, <b>D</b> <span aria-hidden="true">◆</span> bottom right. Walk into the coop with your answer to choose it. Peck seeds for bonus points; a <b>yarn ball</b> makes the cats nap for a few seconds, and you can catch them. ' +
    (modeOf() === "normal" ? 'In Normal, a cat only bumps you back to the middle.' : modeOf() === "timeattack" ? 'A wrong coop costs an egg; a cat costs ' + TUNE.bonkSecs + ' seconds.' : 'A cat or a wrong coop costs an egg.') + '</p>';
}
/* Just for fun, the farm rules now on (from field 15), for the pause menu and the screen reader */
var LATE_ICON = {quick: "🐾", naps: "💤", shy: "🐔", yarn: "🧶", hunt: "🐈"};
function lateSay(id){
  var c = TUNE.playCycle;
  return {quick: "Faster cats: they are " + Math.round(100 * (quickBy(G.field) - 1)) + "% faster now, and a little faster every 3 fields.",
    naps: "Shorter naps: a yarn ball makes the cats nap for only about " + Math.round(napSecs()) + " seconds.",
    shy: "Hens are shy: they come out less often.",
    yarn: "Less yarn: one fewer yarn ball on each field.",
    hunt: "Cats chase longer: " + huntSecs() + " seconds of chasing, then " + (c[0] - huntSecs()) + " seconds of wandering."}[id];
}
/* the game's own yarn ball as a small picture for the pause menu (the emoji without ChickPix) */
function yarnIcon(){ try { if (SP.yarn && SP.yarn.toDataURL) return '<img class="cc-yarn" src="' + SP.yarn.toDataURL() + '" width="18" height="18" alt="" style="image-rendering:pixelated;vertical-align:-3px">'; } catch(e){} return LATE_ICON.yarn; }
function lateHTML(){
  if (!G || !G.play) return "";
  var on = CORE.LATE.filter(function(e){ return CORE.lateOn(G.field, e.id); });
  if (!on.length) return "";
  return '<p class="rg-keys cc-late-h"><b>Active farm rules</b> (a new one every 3 fields)</p><ul class="rg-keys cc-rules cc-late">' +
    on.map(function(e){ return '<li><span aria-hidden="true">' + (e.id === "yarn" ? yarnIcon() : LATE_ICON[e.id]) + '</span> ' + lateSay(e.id) + '</li>'; }).join("") + '</ul>';
}
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume"><span aria-hidden="true">▶</span> Resume</button>' + lateHTML() + rulesHTML() + howHTML() +
    '<div class="rg-opts"><label><input type="checkbox" id="optpeck"' + (peckOn ? " checked" : "") + '> Pecking sound</label></div>' +
    '<div class="mrow"><button class="btn" id="quit">Game menu</button><a class="btn" href="index.html" id="back2" aria-label="Back to the Arcade"><span aria-hidden="true">‹ </span>Arcade</a></div></div>';
}
/* play tokens (Dec 2026, shared/prizes.js): a Just for fun run costs 1 token, charged here as the run starts (and again on
   Play again); Quiz run is free. With no token left, the out-of-tokens screen. Without prizes.js nothing is charged. */
function PZ(){ var Z = root.ICAPrizes; return Z && Z.useToken ? Z : null; }
function tokLine(){ var Z = PZ(); return Z ? Z.tokenLine() : ""; }
function charge(){ var Z = PZ(); if (!Z || Z.useToken("coopplay")) return true; outOfTokens(); return false; }
function outOfTokens(){
  var Z = PZ(); state = "title"; paused = false; G = null; tune(null); R.play(false); R.session.off(); ov.hidden = true;
  var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("cab").hidden = true; document.getElementById("panel").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("res").innerHTML = Z.outHTML({game: "Coop Corners: Just for fun", base: "../", learn: [{id: "tk-learn", label: "Play Quiz run (free)"}]});
  sfx("tick"); window.scrollTo(0, 0); var h = document.getElementById("tk-out-h"); if (h) h.focus({preventScroll: true});
}
function start(){
  R.unlock();
  var play = kindOf() === "play";
  if (play && !charge()) return;
  if (!play){
    var tr = courseTracks();
    if (!tr.length){ var tp = document.getElementById("toplay"); if (tp) tp.focus(); say("Quiz run uses questions from lessons you have finished. Finish a lesson first, or choose Just for fun."); return; }
    if (!ready(tr)){ DATA.pending = true; ensure(tr); syncStart(); return; }
    if (qCount() < MIN_QS){ syncHint(); say(courseHint()); return; }
    cfg().course = tr[0]; ICA.save();
  }
  sfx("start"); state = "play"; paused = false; var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false;
  panelPlay(); newGame(play ? "play" : modeOf()); R.play(true); ov.hidden = false; ov.classList.remove("off"); music(); R.session.on(); cv.focus({preventScroll: true}); screen.fit(); sizeCrt(); window.scrollTo(0, 0);
}
function toTitle(){ state = "title"; paused = false; G = null; tune(null); R.play(false); var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  ov.hidden = true; hideCard(); setStrip(false); setSigns(null);
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false; panelTitle(); screen.fit(); sizeCrt(); }
function sndBtns(){
  var on = AFX.soundOn(), mu = AFX.musicOn();
  return '<button class="iconbtn" id="snd" aria-pressed="' + on + '" aria-label="Sound effects" title="Sound ' + (on ? "on" : "off") + '"><span aria-hidden="true">' + (on ? "🔊" : "🔇") + '</span></button>' +
    '<button class="iconbtn' + (mu ? "" : " off") + '" id="mus" aria-pressed="' + mu + '" aria-label="Music" title="Music ' + (mu ? "on" : "off") + '"><span aria-hidden="true">♪</span></button>';
}
function syncSnd(){ var s = document.getElementById("sndw"); if (s) s.innerHTML = sndBtns(); }
/* the hint under the course picker: how many questions the finished lessons give (once the course file is in) */
function qCount(){ var tr = courseTracks(); if (!tr.length || !ready(tr)) return -1; var pl = pools(tr); return pl[tr[0]].length; }
function courseHint(){
  var c = courseOf(); if (!c) return "";
  var n = doneTracks()[c] || 0, q = qCount(), ls = n + (n === 1 ? " lesson" : " lessons");
  if (q < 0) return courseName(c) + ": questions from the " + ls + " you have finished.";
  if (q < MIN_QS) return (q === 0 ? "There are no questions from your " + ls + " in " + courseName(c) + " yet." : q === 1 ? "There is only 1 question from your " + ls + " in " + courseName(c) + " so far." : "There are only " + q + " questions from your " + ls + " in " + courseName(c) + " so far.") +
    " You need at least " + MIN_QS + ". Finish another lesson there, or pick another course.";
  return courseName(c) + ": " + q + " questions from the " + ls + " you have finished.";
}
function syncHint(){ var h = document.getElementById("crh"); if (h) h.textContent = courseHint(); }
function syncStart(){
  var b = document.getElementById("start"); if (!b) return;
  var ok = kindOf() === "play" || ready(courseTracks());
  if (kindOf() === "quiz") syncHint();
  b.innerHTML = ok ? 'START <span aria-hidden="true">▶</span>' : "LOADING " + (DATA.of > 1 ? '<span aria-hidden="true">' + DATA.got + "/" + DATA.of + '</span><span class="sr-only">' + DATA.got + " of " + DATA.of + "</span> " : "") + "…"; b.setAttribute("aria-busy", String(!ok));
  if (ok && DATA.pending && state === "title"){ DATA.pending = false; start(); }
}
var KINDS = [["quiz", "Quiz run", "Questions from the lessons you have finished: read, then run to the coop with the right answer."], ["play", "Just for fun", "No questions. Peck every seed to clear the field. Run into a coop to hide from the cats. You have " + TUNE.lives + " eggs."]];
var startCard = null;
function panelTitle(){
  var m = modeOf(), row = MODES.filter(function(x){ return x[0] === m; })[0], cr = courseOf(), kd = kindOf(), best = AFX.top(store(), boardOf());
  document.getElementById("pz").hidden = true;
  var ids = courseIds(), dn = doneTracks();
  var kinds = '<div><h2 id="kd-l">Game type</h2></div><div class="segs" role="group" aria-labelledby="kd-l">' + KINDS.map(function(x){ return '<button type="button" data-ckind="' + x[0] + '" aria-pressed="' + (x[0] === kd) + '">' + x[1] + '</button>'; }).join("") + '</div>';
  if (kd === "play"){
    document.getElementById("panel").innerHTML = kinds + '<p class="rg-hint" id="kdh" aria-live="polite">' + esc(KINDS[1][2]) + '</p>' +
      '<div class="rg-best" id="best"><span>MUGI’S BEST <b>' + AFX.num(mugiTop(PLAY_BOARD)) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' + tokLine() +
      '<div class="rg-go"><button class="btn primary" id="start">START <span aria-hidden="true">▶</span></button></div>' +
      '<p class="intro">Peck every seed while dodging the barn cats: one <b>chases</b> you, one tries to <b>block your way</b>, and one <b>wanders</b> around. A <b>yarn ball</b> makes them nap, so you can catch them! Run into any coop and the cats give up and walk home. You hop out after ' + TUNE.hideSecs + ' seconds, or ' + (R.coarse() ? 'when you swipe or use the pad' : 'press an arrow key') + '. The first fields are small, with one cat.</p>' +
      '<div class="rg-opts">' + R.crtOpt(crtOn()) + '</div>' + howHTML();
    syncStart(); if (startCard) startCard.refresh(); return;
  }
  if (!cr){   /* no finished lesson in any course yet */
    document.getElementById("panel").innerHTML = kinds +
      '<div class="cc-none" role="status"><p><b>Quiz run uses questions from lessons you have finished.</b> You haven’t finished a lesson yet. Finish one in any course, and its questions will show up here.</p>' +
      '<p>Until then, you can peck seeds and dodge the barn cats in Just for fun!</p></div>' +
      '<div class="rg-go"><button class="btn primary" id="toplay">Just for fun <span aria-hidden="true">▶</span></button></div>' +
      '<div class="rg-opts">' + R.crtOpt(crtOn()) + '</div>';
    if (startCard) startCard.refresh(); return;
  }
  document.getElementById("panel").innerHTML = kinds +
    '<div><h2 id="md-l">Mode</h2></div><div class="segs" role="group" aria-labelledby="md-l">' + MODES.map(function(x){ return '<button type="button" data-cmode="' + x[0] + '" aria-pressed="' + (x[0] === m) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" id="mdh" aria-live="polite">' + esc(row[2]) + '</p>' +
    '<div><h2 id="cr-l">Course</h2></div><select id="crs" class="cc-sel" aria-labelledby="cr-l" aria-describedby="crh">' +
      ids.map(function(id){ return '<option value="' + id + '"' + (cr === id ? " selected" : "") + '>' + esc(courseName(id)) + ' (' + dn[id] + (dn[id] === 1 ? ' lesson' : ' lessons') + ' done)</option>'; }).join("") + '</select>' +
    '<p class="rg-hint" id="crh" aria-live="polite">' + esc(courseHint()) + '</p>' +
    '<div class="rg-best" id="best"><span>MUGI’S BEST <b>' + AFX.num(mugiTop(BOARD[m])) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    '<div class="rg-go"><button class="btn primary" id="start">START <span aria-hidden="true">▶</span></button></div>' +
    '<p class="intro">Choose a course, then answer questions from the lessons you have finished in it. The field <b>freezes</b> while you read. The four answers hang on signs by the four coops: <b>A</b> top left, <b>B</b> top right, <b>C</b> bottom left, <b>D</b> bottom right. Then run the IT Chick to the right corner before the <b>cats</b> catch her, pecking seeds on the way!</p>' +
    '<div class="rg-opts">' + R.crtOpt(crtOn()) + '</div>' + howHTML();
  syncStart();
  if (startCard) startCard.refresh();
}
function panelPlay(){
  document.getElementById("pz").hidden = false; document.getElementById("pz").innerHTML = PAUSE_SVG;
  document.getElementById("panel").innerHTML = '<p class="rg-note" id="note" aria-hidden="true"></p>';
}
function sizeCrt(){ if (scr) scr.classList.toggle("crt-on", crtOn()); }

/* ---------- results: score, the questions, what you learned (with lesson links), the board ---------- */
function lessonLink(q){
  var t = DATA.lessons[q.lesson];
  return t ? ' — From: <a href="../quests/index.html#' + esc(q.lesson) + '">' + esc(t) + '</a>' : "";
}
function results(){
  if (G.play) return playResults();
  state = "res"; paused = false; tune("lively"); R.session.off(); R.play(false); ov.hidden = true;
  var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  var st = store(), key = BOARD[G.mode], prev = AFX.top(st, key), isBest = G.score > 0 && (prev == null || G.score > prev), first = prev == null && G.score > 0;
  var entry = G.score > 0 ? AFX.add(st, key, G.score) : null;
  cfg().recent = G.log.map(function(e){ return e.q.id; }).concat(cfg().recent || []).slice(0, 60);
  /* misses go to the Arcade's miss list, so Today's Challenge brings them back (as the lesson games do) */
  var a = st.arcade; a.miss = a.miss || {}; G.log.forEach(function(e){ if (!e.ok) a.miss[e.q.id] = Date.now(); else if (a.miss[e.q.id]) delete a.miss[e.q.id]; });
  ICA.save();
  var n = G.log.length, acc = n ? Math.round(100 * G.right / n) : 0, grade = AFX.grade(G.right, n, G.mode === "endless" ? 5 : 10);
  AFX.sfx(isBest ? "best" : G.wrongs === 0 ? "clear" : "end");
  var mood = (isBest && !first) || grade === "S" || grade === "A" ? "yay" : grade === "B" ? "hello" : "think";
  var line = grade === "S" ? "Every coop right! The cats never stood a chance." + (first ? " First score saved, too." : isBest ? " And a new best!" : "") :
    first ? "First score saved! Play again to beat it." : isBest ? "New best! That chick knows her corners." :
    grade === "A" ? "Sharp! Just a mistake or two. The notes below explain them." : grade === "B" ? "Nice run. Read the notes, then go again!" : "Good practice. Read slowly: the field waits for you in Normal.";
  /* what you learned: the misses first, then right answers, one per lesson, three at most */
  var pick = [], seen = {};
  G.log.filter(function(e){ return !e.ok; }).concat(G.log.filter(function(e){ return e.ok; })).forEach(function(e){ if (pick.length < 3 && !seen[e.q.lesson]){ seen[e.q.lesson] = 1; pick.push(e); } });
  var notes = pick.map(function(e){ var rt = e.cur.opts[e.cur.right];
    var why = whyOf(rt);
    return '<li><span class="lq">' + md(e.q.q) + '</span><br><b>' + (e.ok ? '<span aria-hidden="true">✓ </span>' : '') + md(rt.t) + (/[.!?…)]$/.test(CORE.plain(rt.t)) ? '' : '.') + '</b> ' + md(why) + lessonLink(e.q) + '</li>'; }).join("");
  var rows = G.log.map(function(e, i){ var rt = e.cur.opts[e.cur.right];
    return '<li><span class="' + (e.ok ? 'ok' : 'no') + '" aria-hidden="true">' + (e.ok ? '✓' : '✗') + '</span><span class="cq2"><span class="sr-only">' + (e.ok ? 'Right. ' : 'Wrong. ') + '</span>' + md(e.q.q) + '<br><span class="ra">' + CORE.LETTERS[e.cur.right] + ': ' + md(rt.t) + (e.ok ? '' : ' <span class="yp">(your answer: ' + CORE.LETTERS[e.pick] + ')</span>') + '</span></span></li>'; }).join("");
  var brow = AFX.board(st, key).slice(0, 4), base = "../";
  var board = '<div class="rg-board" aria-label="Top five"><h3>COOP CORNERS · ' + esc(MODES.filter(function(m){ return m[0] === G.mode; })[0][1].toUpperCase()) + ' · TOP 5</h3>' +
    AFX.boardRows(st, key, entry, base) + '</div>';
  var label = G.mode === "endless" ? "ENDLESS · " + n + " QUESTIONS" : G.mode === "timeattack" ? "TIME ATTACK" : "NORMAL";
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh"><h2 class="rt" id="rh">COOP CORNERS · ' + esc(label) + '</h2>' +
    '<div class="endl' + (G.end === "ALL CLEAR!" ? '' : ' out') + '">' + esc(G.end) + '</div>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow">' + gradeHTML(grade) + '<div class="final">SCORE<b>' + AFX.num(G.score) + '</b>' +
    G.right + ' of ' + n + ' right · accuracy ' + acc + '%<br>' + plural(G.pecked, 'seed') + ' pecked · ' + plural(G.scared, 'cat') + ' caught napping' + (G.best > 1 ? '<br>best streak: ' + G.best + ' in a row' : '') + (G.timeBonus ? '<br>time bonus +' + AFX.num(G.timeBonus) : '') + '</div></div>' +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt=""><p><b>Mugi:</b> ' + esc(AFX.mugiSay(st, key, G.score, line)) + '</p></div>' +
    '<div class="rg-learn"><h3>WHAT YOU LEARNED</h3><ul>' + notes + '</ul></div>' +
    '<div class="rg-rules cc-qs"><h3>YOUR QUESTIONS</h3><ol>' + rows + '</ol></div>' + board +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. " + endSay() + " Score " + G.score + ". " + G.right + " of " + n + " right. Accuracy " + acc + " percent.");
  var ag = document.getElementById("again"); if (ag) ag.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
/* results helpers: "1 seed" / "2 seeds"; the end banner in words for the screen reader; the grade with hidden words (a plain
   div's aria-label is often not read) */
function plural(n, w){ return n + " " + w + (n === 1 ? "" : "s"); }
function endSay(){ return G.end === "GAME OVER" ? "Game over." : G.end === "TIME UP!" ? "Time’s up." : "All clear!"; }
function gradeHTML(gr){ return '<div class="grade"><span class="sr-only">Grade </span>' + gr + (gr === "S" ? '<span class="sr-only">, the top grade</span>' : '') + '</div>'; }
/* Just for fun results: score, fields, seeds, cats caught, the board */
function playResults(){
  state = "res"; paused = false; tune("lively"); R.session.off(); R.play(false); ov.hidden = true;
  var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  var st = store(), key = PLAY_BOARD, prev = AFX.top(st, key), isBest = G.score > 0 && (prev == null || G.score > prev), first = prev == null && G.score > 0;
  var entry = G.score > 0 ? AFX.add(st, key, G.score) : null; ICA.save();
  AFX.sfx(isBest ? "best" : "end");
  var f = G.fields, mood = isBest || f >= 2 ? "yay" : f ? "hello" : "think";
  var line = first ? "First score saved! Play again to beat it." : isBest ? "New best! Those cats never saw you coming." :
    f >= 3 ? f + " fields! The cats are getting tired." : f ? "Field clear! Try to grab the yarn when the cats get close." : "Tip: peck along the edges first, and leave a yarn ball until the cats come close.";
  var brow = AFX.board(st, key).slice(0, 4), base = "../";
  var board = '<div class="rg-board" aria-label="Top five"><h3>COOP CORNERS · JUST FOR FUN · TOP 5</h3>' +
    AFX.boardRows(st, key, entry, base) + '</div>';
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh"><h2 class="rt" id="rh">COOP CORNERS · JUST FOR FUN</h2>' +
    '<div class="endl out">' + esc(G.end) + '</div>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow"><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>Reached field ' + (G.field + 1) + '<br>' + plural(G.pecked, 'seed') + ' pecked · ' + plural(G.scared, 'cat') + ' caught napping</div></div>' +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt=""><p><b>Mugi:</b> ' + esc(AFX.mugiSay(st, key, G.score, line)) + '</p></div>' + board +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. " + endSay() + " Score " + G.score + ". You reached field " + (G.field + 1) + " and pecked " + plural(G.pecked, "seed") + ".");
  var ag = document.getElementById("again"); if (ag) ag.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
function confirmQuit(then){
  if (state !== "play" || !G || G.sub === "end"){ then(); return; }
  setPaused(true);
  var d = document.createElement("dialog"); d.className = "rg-dlg"; d.setAttribute("aria-labelledby", "qdt");
  d.innerHTML = '<h2 id="qdt">Quit Coop Corners?</h2><p>Your score for this game won’t be saved.</p><div class="row"><button class="btn" value="stay" autofocus>Keep playing</button><button class="btn primary" value="quit">Quit</button></div>';
  document.body.appendChild(d);
  d.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) d.close(b.value); });
  d.addEventListener("close", function(){ var v = d.returnValue; d.parentNode.removeChild(d); if (v === "quit"){ AFX.musicStop(); R.session.off(); then(); } else { cv.focus({preventScroll: true}); } });
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}

/* ---------- input: keys, swipes on the coop, the thumb pad ---------- */
/* fresh: a new press (a key going down, a finger landing on the pad or sliding to another arrow, a swipe). In a coop,
   only a new press hops the chick out, so an arrow still held from walking in does not pull her straight back out. */
function steer(d, fresh){
  if (!G || paused || state !== "play") return;
  if (G.sub === "read"){ if (G.t < TUNE.guard) return; G.chick.want = d; G.auto = -1; go(); return; }
  if (G.sub !== "chase") return;
  if (G.hide){ if ((fresh !== false || d !== G.hide.held) && !(G.knock > 0)) hopOut(d); return; }
  G.auto = -1; G.chick.want = d;
}
function autoNest(k){ if (!G || paused || state !== "play") return; if (G.sub === "read"){ if (G.t < TUNE.guard) return; G.auto = k; go(); return; } if (G.sub === "chase"){ G.auto = k; G.chick.want = -1; } }
var KEYDIR = {ArrowUp: 0, w: 0, W: 0, ArrowRight: 1, d: 1, D: 1, ArrowDown: 2, s: 2, S: 2, ArrowLeft: 3, a: 3, A: 3};
function typing(t){ return t && ((t.tagName === "INPUT" && t.type !== "checkbox") || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable); }
function blocked(){ return document.querySelector("dialog[open]") || document.getElementById("sheetbg"); }
function onKey(e){
  if (e.altKey || e.ctrlKey || e.metaKey || typing(e.target) || blocked()) return;
  var k = e.key;
  if (state === "title"){
    if (k === "Enter" || k === " " || k === "Spacebar"){ var fe = document.activeElement; if (fe && fe !== cv && fe.closest && fe.closest("button, a, input, select, textarea, summary, label, [role=button]")) return; start(); e.preventDefault(); }
    return; }
  if (state !== "play") return;
  if ((k === "p" || k === "P" || k === "Escape") && G && G.sub !== "end"){ setPaused(!paused); e.preventDefault(); return; }
  if (paused) return;
  if (KEYDIR[k] != null){ steer(KEYDIR[k], !e.repeat); e.preventDefault(); return; }
  if (/^[1-4]$/.test(k) && !G.play){ autoNest(+k - 1); e.preventDefault(); return; }
  if (k === " " || k === "Spacebar" || k === "Enter"){
    var ae = document.activeElement; if (ae && (ae.tagName === "A" || (ae.tagName === "BUTTON" && ae.id !== "go" && ae.id !== "nx"))) return;
    if (G.sub === "read") go(); else if (G.sub === "judge") next(); else if ((G.sub === "stage" || G.sub === "ready") && G.t > .6) G.t = 99;
    e.preventDefault();
  }
}
var sw = null, padPtr = null, padHeld = -1;
function padDir(e){
  var r = pad.querySelector(".dp").getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
  if (Math.abs(dx) < 14 && Math.abs(dy) < 14) return -1;
  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0);
}
function padShow(d){ pad.querySelectorAll(".dp [data-d]").forEach(function(a){ a.classList.toggle("on", +a.getAttribute("data-d") === d); }); }
function padUp(){ padPtr = null; padHeld = -1; padShow(-1); }
function bindPointers(){
  scr.addEventListener("pointerdown", function(e){
    if (e.button > 0 || (e.target.closest && e.target.closest("button, a, input, select, .rg-menu"))) return;
    R.unlock();
    if (state === "title") return;   /* the start card's Start button starts a game */
    if (state !== "play" || paused) return;
    if (e.target.closest && e.target.closest(".cc-pad")){ padPtr = e.pointerId; try { scr.setPointerCapture(e.pointerId); } catch(x){} var d = padDir(e); padShow(d); padHeld = d; if (d > -1) steer(d, true); e.preventDefault(); return; }
    sw = {id: e.pointerId, x: e.clientX, y: e.clientY}; try { scr.setPointerCapture(e.pointerId); } catch(x){}
  });
  scr.addEventListener("pointermove", function(e){
    if (padPtr === e.pointerId){ var d = padDir(e), moved = d !== padHeld; padShow(d); padHeld = d; if (d > -1 && G && (moved || G.chick.want !== d)) steer(d, moved); e.preventDefault(); return; }
    if (!sw || sw.id !== e.pointerId) return;
    var dx = e.clientX - sw.x, dy = e.clientY - sw.y;
    if (Math.abs(dx) + Math.abs(dy) < 12) return;
    var sd = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0); steer(sd, !sw.done || sd !== sw.d); sw.x = e.clientX; sw.y = e.clientY; sw.done = true; sw.d = sd; e.preventDefault();
  }, {passive: false});
  /* a short quick flick that never moved far enough mid-swipe still steers when the finger lifts */
  function up(e){ if (padPtr === e.pointerId) padUp();
    if (sw && sw.id === e.pointerId){ var dx = e.clientX - sw.x, dy = e.clientY - sw.y;
      if (!sw.done && e.type === "pointerup" && Math.abs(dx) + Math.abs(dy) >= 8) steer(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0));
      sw = null; } }
  scr.addEventListener("pointerup", up); scr.addEventListener("pointercancel", up);
}

/* the visible canvas at the screen's own pixel density: HS device px for each of the game's 160 x 240 px */
function hiFit(){
  var dpr = root.devicePixelRatio || 1, cw = parseFloat(cv.style.width) || cv.offsetWidth || W;
  var dw = Math.max(W, Math.round(cw * dpr)), dh = Math.round(dw * H / W);
  if (cv.width !== dw || cv.height !== dh){ cv.width = dw; cv.height = dh; }
  HS = dw / W; g = cv.getContext("2d"); g.setTransform(HS, 0, 0, HS, 0, 0); g.imageSmoothingEnabled = false;
}
function mount(){
  app = document.getElementById("app");
  app.innerHTML = '<div class="rg-bar"><a class="btn small bk" href="index.html" id="back"><span aria-hidden="true">‹ </span>Arcade</a><span class="gt">COOP CORNERS</span>' +
    '<button class="iconbtn" id="pz" aria-label="Pause" aria-pressed="false" hidden>' + PAUSE_SVG + '</button><span id="sndw" style="display:contents">' + sndBtns() + '</span></div>' + R.session.card("../") +
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="0" role="img" aria-label="Coop Corners game screen. Each question is read out with its four answers and their corners. Use the arrow keys to steer the chick. Press Space for GO and NEXT, 1 to 4 to walk to a coop, and P to pause." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div>' +
    '<div class="cc-ov" id="ov" hidden><div class="cc-q" id="qs" aria-hidden="true" hidden></div>' +
      [0, 1, 2, 3].map(function(k){ return '<div class="cc-sign s' + k + '" aria-hidden="true" hidden><span class="t"></span></div>'; }).join("") +
      '<div class="cc-card" id="card" role="group" aria-label="Question" hidden></div></div>' +
    '<div class="cc-pad" aria-hidden="true"><div class="dp">' + ["up", "right", "down", "left"].map(function(n, d){ return '<span class="ar ' + n + '" data-d="' + d + '"></span>'; }).join("") + '<span class="hub"></span></div><span class="lbl">Hold the pad or swipe to steer</span></div>' +
    '<div class="rg-menu" id="menu" hidden></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p>' +
    '<section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = document.getElementById("cv"); scr = document.getElementById("scr"); live = document.getElementById("live"); ov = document.getElementById("ov"); pad = scr.querySelector(".cc-pad");
  pos(ov.querySelector("#qs"), 1, QY + 1, W - 2, QH - 2);
  ov.querySelectorAll(".cc-sign").forEach(function(s, k){ var S = SIGNS[k]; pos(s, k % 2 ? S.x + 2 : S.x + 15, S.y + 1, S.w - 17, SH - 2); });
  pos(ov.querySelector("#card"), 3, MY + 2, W - 6, T * 17 - 4);
  var cab = document.getElementById("cab");
  /* coop.html#play (or ?play) opens on Just for fun, #quiz on Quiz run (the Review cabinet); with neither, Just for fun (the hub's "Just for fun" cards link #play, its "Play and learn" cards #quiz; the
     link always wins over the last choice) */
  function fromHash(){ var h = location.hash + "&" + location.search.replace(/^\?/, "&"); if (/(^#|[?&])play\b/.test(h)) setKind("play"); else if (/(^#|[?&])quiz\b/.test(h)) setKind("quiz"); else setKind("play"); }
  fromHash(); root.addEventListener("hashchange", function(){ if (state === "title"){ fromHash(); panelTitle(); } });
  screen = R.Screen(cv, W, H, {box: scr, thumb: 226, overlays: [scr.querySelector(".crt"), ov], onFit: function(S){ hiFit(); U = cv.offsetWidth / W; ov.style.setProperty("--u", U + "px"); ov.style.setProperty("--tx", TX()); refit(); },
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});
  screen.present = function(){};   /* draw() paints the visible canvas itself (hiFit) */
  hiFit(); sprites();
  bindPointers();
  document.addEventListener("keydown", onKey);
  startCard = R.StartCard(scr, cv, {
    groups: function(){
      var kd = kindOf(), cr = courseOf(), gs = [{label: "Game type", opts: KINDS.map(function(x){ return [x[0], x[1]]; }), cur: kd,
        set: function(k){ setKind(k); panelTitle(); if (kindOf() === "quiz") ensure(courseTracks()); }}];
      if (kd === "quiz" && cr){
        gs.push({label: "Mode", opts: MODES.map(function(x){ return [x[0], x[1]]; }), cur: modeOf(), set: function(m){ setMode(m); panelTitle(); }});
        gs.push({label: "Course", select: true, opts: courseIds().map(function(id){ return [id, courseName(id)]; }), cur: cr,
          set: function(v){ cfg().course = v; ICA.save(); ensure(courseTracks()); panelTitle(); }});
      }
      return gs; },
    hint: function(){
      if (kindOf() === "play") return KINDS[1][2];
      if (!courseOf()) return "Quiz run uses questions from lessons you have finished. Finish a lesson first, or play Just for fun.";
      return MODES.filter(function(x){ return x[0] === modeOf(); })[0][2]; },
    note: function(){ var b = AFX.top(store(), boardOf()); return b != null ? "Your best: " + AFX.num(b) : ""; },
    label: function(){ return kindOf() === "quiz" && !courseOf() ? "Just for fun" : "Start"; },
    start: function(){ if (kindOf() === "quiz" && !courseOf()){ setKind("play"); panelTitle(); return; } start(); }});
  loop = R.Loop(step, function(t){ draw(t); screen.present(); startCard.frame(state === "title"); }); loop.start();
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ setPaused(true); loop.stop(); } else loop.start(); });
  root.addEventListener("blur", function(){ if (state === "play") setPaused(true); });
  ICA.onSheet = function(o){ if (o && state === "play") setPaused(true); };
  ICA.onSettings = function(k){ if (k === "size"){ setTimeout(function(){ ov.style.setProperty("--tx", TX()); refit(); }, 0); } if (k === "sound" || k === "vol"){ syncSnd(); AFX.applyVolume && AFX.applyVolume(); if (!AFX.soundOn()) AFX.musicStop(); } };
  app.addEventListener("click", function(e){
    var t;
    if ((t = e.target.closest("[data-ckind]"))){ setKind(t.getAttribute("data-ckind")); sfx("tick"); panelTitle(); var kb = app.querySelector('[data-ckind="' + kindOf() + '"]'); if (kb) kb.focus(); if (kindOf() === "quiz") ensure(courseTracks()); return; }
    if ((t = e.target.closest("[data-cmode]"))){ setMode(t.getAttribute("data-cmode")); sfx("tick"); panelTitle(); var nb = app.querySelector('[data-cmode="' + modeOf() + '"]'); if (nb) nb.focus(); return; }
    if (e.target.closest("#start")){ start(); return; }
    if (e.target.closest("#toplay")){ setKind("play"); sfx("tick"); panelTitle(); var pb = app.querySelector('[data-ckind="play"]'); if (pb) pb.focus(); return; }
    if (e.target.closest("#again")){ start(); return; }
    if (e.target.closest("#tk-learn")){ setKind("quiz"); sfx("tick"); toTitle(); var sb = document.getElementById("start"); if (sb) sb.focus({preventScroll: true}); return; }
    if (e.target.closest("[data-tk-buy]")){ var Z = PZ(); if (Z && Z.buyTokens()){ sfx("start"); toTitle(); var sb2 = document.getElementById("start"); if (sb2) sb2.focus({preventScroll: true}); } return; }
    if (e.target.closest("#go")){ if (G) G.t = Math.max(G.t, TUNE.guard); go(); return; }
    if (e.target.closest("#nx")){ next(); return; }
    if (e.target.closest("#quit")){ confirmQuit(toTitle); return; }
    if (e.target.closest("#pz")){ setPaused(!paused); return; }
    if (e.target.closest("#resume")){ setPaused(false); return; }
    if (e.target.closest("#snd")){ R.setSound(!AFX.soundOn()); syncSnd(); sfx("tick"); if (AFX.soundOn() && (state === "play" || state === "res") && !paused) music(); return; }
    if (e.target.closest("#mus")){ R.setMusic(!AFX.musicOn()); syncSnd(); if (AFX.musicOn() && (state === "play" || state === "res") && !paused) music(); return; }
    if ((t = e.target.closest("[data-brk]"))){ R.session.reset(); var bc = t.closest(".brk"); bc.parentNode.removeChild(bc); return; }
    if ((t = e.target.closest("#back, #back2"))){ if (state === "play" && G && G.sub !== "end"){ e.preventDefault(); confirmQuit(function(){ location.href = "index.html"; }); } }
  });
  app.addEventListener("change", function(e){
    if (e.target.id === "optcrt"){ cfg().crt = e.target.checked; ICA.save(); sizeCrt(); }
    if (e.target.id === "optpeck"){ setPeck(e.target.checked); if (peckOn) sfx("peck"); }
    if (e.target.id === "crs"){ cfg().course = e.target.value; ICA.save(); syncHint(); ensure(courseTracks()); syncStart(); }
  });
  /* the course list needs the track names; then the chosen courses' lessons load in the background */
  loadScripts(["data/tracks.js"], function(){ panelTitle(); ensure(courseTracks()); });
  panelTitle(); sizeCrt();
}

/* the music (owner, 11 Dec 2026): her mix "mix-quest" from shared/chipmusic-styles.js; the game's own tune "coop" if that file is missing */
function song(){ var CM = root.ChipMusic; return CM && CM.has && CM.has("mix-quest") ? "mix-quest" : "coop"; }
/* the game's own tune: G major, 150 bpm, a skipping farmyard lead over a walking bass (original, made with ChipMusic) */
if (root.ChipMusic && root.ChipMusic.add) root.ChipMusic.add("coop", {bpm: 150, prog: ["G", "Em", "C", "D", "G", "Bm", "C", "D"], leadLen: .7,
  lead: [[79,1],[0,1],[83,1],[86,1],[83,1],[79,1],[81,2], [76,1],[79,1],[83,2],[81,1],[79,1],[76,2], [72,1],[76,1],[79,1],[84,1],[83,2],[79,2], [81,1],[78,1],[74,1],[78,1],[81,4],
         [86,1],[0,1],[83,1],[79,1],[86,2],[83,2], [78,1],[83,1],[86,1],[83,1],[90,2],[86,2], [84,1],[83,1],[79,1],[76,1],[79,2],[84,2], [78,2],[81,2],[79,4]],
  bass: [[0,0],[2,7],[4,12],[6,7],[8,0],[10,7],[12,12],[14,7]], k: [0,8,10], s: [4,12]});

root.CoopCorners = {mount: mount, CORE: CORE, TUNE: TUNE,
  /* for tests (tools/check_coop.py) */
  _g: function(){ return G; }, _state: function(){ return state; }, _start: start, _go: function(){ if (G) G.t = Math.max(G.t, TUNE.guard); go(); }, _next: function(){ if (G) G.t = Math.max(G.t, .6); next(); },
  _peck: setPeck, _peckOn: function(){ return peckOn; },
  /* renders one effect offline and gives its peak and RMS (dBFS) at the effects bus, plain and through a phone-speaker
     high-pass (2nd order at 400 Hz) */
  _sfxLevel: function(kind, arg){ var Off = root.OfflineAudioContext || root.webkitOfflineAudioContext; if (!Off) return Promise.resolve(null);
    function run(hp){ var c = new Off(1, 44100, 44100), dst = c.destination; if (hp){ var h = c.createBiquadFilter(); h.type = "highpass"; h.frequency.value = 400; h.connect(dst); dst = h; }
      CSFX[kind](mkBus(c, dst), arg); return c.startRendering().then(function(b){ var x = b.getChannelData(0), pk = 0, ss = 0, n = 0;
        for (var i = 0; i < x.length; i++){ var a = Math.abs(x[i]); if (a > pk) pk = a; if (a > 1e-4){ ss += x[i] * x[i]; n++; } }
        var db = function(v){ return v > 0 ? +(20 * Math.log10(v)).toFixed(1) : -120; }; return {peak: db(pk), rms: db(n ? Math.sqrt(ss / n) : 0)}; }); }
    return Promise.all([run(false), run(true)]).then(function(r){ return {kind: kind, raw: r[0], phone: r[1]}; }); },
  _steer: steer, _maze: function(s){ if (G && !G.play){ setMaze(s); resetActors(true); } },
  /* draws one frame now (o.seeds, o.actors: false leaves them out) and says where the field is: device px = HS * (ox + Z * field px) */
  _draw: function(o){ o = o || {}; DRAW = {seeds: o.seeds !== false, actors: o.actors !== false}; try { draw(o.now || 0); } finally { DRAW = {seeds: true, actors: true}; }
    return G && G.M ? {HS: HS, ox: G.M.ox, oy: G.M.oy, Z: G.M.Z, MX: MX, MY: MY, T: T, w: cv.width, h: cv.height, grains: GRAINS} : null; }, _field: function(n){ if (G && G.play) startField(n); }, _chickSpeed: function(){ return G ? chickSpeed() : 0; }, _late: function(){ return G ? {nap: napSecs(), hen: henWait(), hunt: huntSecs(), quick: quickBy(G.field), seed: G.lseed} : null; }, _auto: autoNest, _scare: function(){ if (G) scare(); }, _kind: function(k){ setKind(k); if (state === "title") panelTitle(); }, _pools: pools, _tracks: courseTracks, _ready: function(){ return ready(courseTracks()); }, _refit: refit,
  _new: function(mode, course){ if (mode === "play") setKind("play"); else { setKind("quiz"); setMode(mode); } if (course) cfg().course = course; start(); },
  /* runs the game without drawing, as fast as it goes, with bot(G, dt) called every step */
  _run: function(secs, bot){ var n = Math.round(secs * 120); for (var k = 0; k < n && state === "play"; k++){ if (bot) bot(G, 1 / 120); step(1 / 120); } return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);

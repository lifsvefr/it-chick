/* IT CHICK Academy · Chick Code (labs/chick.html): learn programming by guiding the IT Chick.
   Same world as the first-launch intro ("The way to school", shared/intro.js): pixel art from shared/chickpix.js on a
   160 x 120 canvas, sounds from shared/arcadefx.js, and a live code panel that lights each line as it runs.
   The code shown is Python. Nothing here runs Python: a program is a list of lines (built with buttons, or typed in the
   last levels and read by a small, strict reader), turned into a tree and SIMULATED on the level's map. Levels with
   more than one map run the same program on each map, so only a general program wins.
   Part 1 of this file (CC.*) is pure logic and also loads in Node (tools/check_chickcode.js). Part 2 is the page.
   Kind by design: no timers, no lives, no streaks. A bonk is a bug to fix, never a failure screen. */
(function(root){
"use strict";
var CC = {};
var WORD = {U:"up", D:"down", L:"left", R:"right"}, BYWORD = {up:"U", down:"D", left:"L", right:"R"};
var DIRS = {U:[0,-1], D:[0,1], L:[-1,0], R:[1,0]}, ARROW = {U:"↑", D:"↓", L:"←", R:"→"};
var CONDS = {path_up:"U", path_down:"D", path_left:"L", path_right:"R", on_grain:1, at_goal:1};
var HEADS = {"for":1, "if":1, "else":1, "while":1, "def":1};
CC.WORD = WORD; CC.ARROW = ARROW; CC.CONDS = CONDS;

/* ---------- lines as Python text ---------- */
function exprText(e){ return e && typeof e === "object" ? ("str" in e ? '"' + e.str + '"' : exprText(e.a) + " " + e.op + " " + exprText(e.b)) : String(e); }
CC.text = function(l){
  switch (l.k){
    case "move": return "chick." + WORD[l.d] + "()";
    case "for": return "for " + (l.i || "i") + " in range(" + l.n + "):";
    case "if": case "while": return l.k + " " + (l.cmp ? exprText(l.cmp) : l.c === "true" ? "True" : (l.not ? "not " : "") + "chick." + l.c + "()") + ":";
    case "else": return "else:";
    case "def": return "def " + l.name + "():";
    case "call": return l.name + "()";
    case "set": return l.v + " = " + exprText(l.e);
    case "pick": return "chick.pick()";
    case "say": return "chick.say(" + exprText(l.e) + ")";
    case "print": return "print(" + exprText(l.e) + ")";
  }
  return "";
};
CC.source = function(lines){ return lines.map(function(l){ return new Array(l.depth + 1).join("    ") + CC.text(l); }).join("\n"); };
CC.isHead = function(l){ return !!HEADS[l.k]; };

/* ---------- reading typed Python (the last levels) ---------- */
/* Strict on purpose, and every refusal says which line and what to change. Returns {lines} or {err:{ln, msg}}. */
var NAME = "[A-Za-z_][A-Za-z_0-9]*", RESERVED = /^(for|in|if|else|while|def|not|True|False|range|chick|and|or|return|print)$/;
function dist(a, b){ var d = [], i, j; for (i = 0; i <= a.length; i++){ d[i] = [i]; } for (j = 1; j <= b.length; j++) d[0][j] = j;
  for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
  return d[a.length][b.length]; }
function nearest(w, list){ var best = null, bd = 3; list.forEach(function(x){ var k = dist(w.toLowerCase(), x); if (k < bd){ bd = k; best = x; } }); return best; }
function expr(s){
  s = s.trim(); var m;
  if ((m = /^"([^"\\]*)"$/.exec(s) || /^'([^'\\]*)'$/.exec(s))) return {str:m[1]};
  if (/^\d+$/.test(s)) return +s;
  if (new RegExp("^" + NAME + "$").test(s) && !RESERVED.test(s)) return s;
  if ((m = new RegExp("^(" + NAME + "|\\d+)\\s*([+-])\\s*(" + NAME + "|\\d+)$").exec(s)) && !RESERVED.test(m[1]) && !RESERVED.test(m[3])) return {a: /^\d+$/.test(m[1]) ? +m[1] : m[1], op: m[2], b: /^\d+$/.test(m[3]) ? +m[3] : m[3]};
  return null;
}
var CMDS = ["up", "down", "left", "right", "pick", "say"], QS = Object.keys(CONDS);
function readLine(s){   // one line without its indent or comment -> a line object, or a message (string) saying what to fix
  var m, t = s.replace(/\s+/g, " ").trim(), low = t.replace(/("[^"]*"|'[^']*')|[^"']+/g, function(x, q){ return q ? x : x.toLowerCase(); });
  if (/[“”‘’]/.test(t)) return "Your keyboard typed curly quotes (“ ”). Python needs straight ones. Use the \" key under the box.";
  if ((m = /^chick ?\. ?(up|down|left|right) ?\( ?\)$/.exec(t))) return {k:"move", d:BYWORD[m[1]]};
  if (/^chick ?\. ?pick ?\( ?\)$/.test(t)) return {k:"pick"};
  if ((m = /^chick ?\. ?say ?\((.*)\)$/.exec(t))){ var e = expr(m[1]); return e === null ? "chick.say() needs a number, a variable name or some text in quotes inside the parentheses, like chick.say(grains)." : {k:"say", e:e}; }
  if ((m = /^print ?\((.*)\)$/.exec(t))){ var e3 = expr(m[1]); return e3 === null ? (/^[^"']*["'][^"']*$/.test(m[1]) ? "Text needs a quote mark at both ends, like print(\"Hello!\")." : "print() needs a number, a variable name or some text in quotes inside the parentheses, like print(\"Hello!\").") : {k:"print", e:e3}; }
  if ((m = new RegExp("^(if|while) (" + NAME + "|\\d+) ?(>=|<=|==|!=|>|<) ?(" + NAME + "|\\d+) ?:$").exec(t)) && !RESERVED.test(m[2]) && !RESERVED.test(m[4])){ var num = function(x){ return /^\d+$/.test(x) ? +x : x; }; return {k:m[1], cmp:{a:num(m[2]), op:m[3], b:num(m[4])}}; }
  if ((m = new RegExp("^for (" + NAME + ") in range ?\\( ?(\\d+|" + NAME + ") ?\\) ?:$").exec(t))){ if (RESERVED.test(m[1])) return "“" + m[1] + "” is a Python word, so it can’t be the loop’s counter. Try: for i in range(3):"; return {k:"for", i:m[1], n: /^\d+$/.test(m[2]) ? +m[2] : m[2]}; }
  if ((m = /^(if|while) (not )?chick ?\. ?([a-z_]+) ?\( ?\) ?:$/.exec(t))){
    if (!CONDS[m[3]]){ var q = nearest(m[3], QS); return "The chick can’t answer “" + m[3] + "”." + (q ? " Did you mean chick." + q + "()?" : " It can answer: " + QS.map(function(x){ return x + "()"; }).join(", ") + "."); }
    return {k:m[1], c:m[3], not:!!m[2]};
  }
  if (/^while True ?:$/.test(t)) return {k:"while", c:"true", not:false};
  if (/^else ?:$/.test(t)) return {k:"else"};
  if ((m = new RegExp("^def (" + NAME + ") ?\\( ?\\) ?:$").exec(t))){ if (RESERVED.test(m[1]) || BYWORD[m[1]]) return "Pick another name for your command: “" + m[1] + "” is already taken."; return {k:"def", name:m[1]}; }
  if ((m = new RegExp("^(" + NAME + ") ?\\+= ?(\\d+|" + NAME + ")$").exec(t)) && !RESERVED.test(m[1])) return {k:"set", v:m[1], e:{a:m[1], op:"+", b: /^\d+$/.test(m[2]) ? +m[2] : m[2]}};
  if ((m = new RegExp("^(" + NAME + ") ?= ?(.+)$").exec(t)) && !RESERVED.test(m[1]) && !/^=/.test(m[2])){ var e2 = expr(m[2]); return e2 === null ? "After the = sign, write a number, a variable name, or a small sum like " + m[1] + " + 1." : {k:"set", v:m[1], e:e2}; }
  if ((m = new RegExp("^(" + NAME + ") ?\\( ?\\)$").exec(t)) && !RESERVED.test(m[1])){ if (BYWORD[m[1]] || m[1] === "pick") return "Who should do it? Put chick. in front: chick." + m[1] + "()"; return {k:"call", name:m[1]}; }
  /* not valid: work out the kindest, most exact thing to say */
  var canon = low.replace(/\btrue\b/, "True");   /* text in quotes keeps its capitals */   // all lowercase except True; compared with t so an unreadable line can't loop here
  if (t !== canon && typeof readLine(canon) === "object") return "Python cares about capital letters. Write this line like this: " + canon;
  if (/^(for|if|while|def|else)\b/.test(t) && !/:$/.test(t) && typeof readLine(t + ":") === "object") return "A line that starts with “" + /^\w+/.exec(t)[0] + "” ends with a colon. Add : at the end.";
  if (/[()]/.test(t) && (t.split("(").length !== t.split(")").length)) return "The parentheses don’t match. Every ( needs a ).";
  if (/^print\b/i.test(t) && !/\(/.test(t)) return "print needs parentheses around what it shows, like print(\"Hello!\").";
  if ((m = /^(if|while) .*[^=!<>]=[^=]/.exec(t))) return "To ask “is it equal?”, Python uses two equals signs: ==. One = gives a name a value.";
  if ((m = /^chick ?\. ?([a-z_]+)$/i.exec(t))) return "Add () after " + m[1] + ". The parentheses tell Python to do the command now: chick." + m[1].toLowerCase() + "()";
  if ((m = /^chick ?\. ?([A-Za-z_]+) ?\(.*\)$/.exec(t))){ var c = nearest(m[1], CMDS.concat(QS)); return "The chick doesn’t know “" + m[1] + "”." + (c ? " Did you mean chick." + c + "()?" : " It knows: up(), down(), left(), right()."); }
  if (/^chick\b/i.test(t)) return "Commands for the chick look like this: chick.right() with a dot after chick and () at the end.";
  if (/^(up|down|left|right)\b/i.test(t)) return "Who should move? Write it like this: chick." + /^\w+/.exec(low)[0] + "()";
  if (/^for\b/.test(t)) return "A loop line looks like this: for i in range(3):";
  if (/^(if|while)\b/.test(t)) return "A question line looks like this: " + /^\w+/.exec(t)[0] + " chick.path_up():";
  if (/^def\b/.test(t)) return "A new command starts like this: def hop():";
  if (/^else\b/.test(t)) return "Write else: on its own line, with a colon and nothing else.";
  return "I can’t read this line yet. Check the spelling, the dot after chick and the () at the end.";
}
CC.read = function(text){
  var raw = String(text).replace(/\r/g, "").split("\n"), lines = [], stack = [0], prev = null;
  for (var i = 0; i < raw.length; i++){
    var s = raw[i].replace(/\t/g, "    ").replace(/^((?:[^#"']|"[^"]*"|'[^']*')*)#.*$/, "$1").replace(/\s+$/, "");
    if (!s.trim()) continue;
    var ind = /^ */.exec(s)[0].length, top = stack[stack.length - 1];
    if (ind > top){
      if (!prev || !CC.isHead(prev)) return {err:{ln:i, msg:"This line starts with spaces, but the line above it doesn’t end with a colon. Only lines inside a loop, an if, an else or a def are pushed to the right."}};
      if (stack.length - 1 !== prev.depth) return {err:{ln:i, msg:"The spaces at the start of this line don’t match the lines around it."}};
      stack.push(ind);
    } else if (ind < top){
      while (stack.length > 1 && stack[stack.length - 1] > ind) stack.pop();
      if (stack[stack.length - 1] !== ind) return {err:{ln:i, msg:"The spaces at the start of this line don’t line up with any line above. Lines in the same block start at the same place."}};
    }
    var l = readLine(s);
    if (typeof l === "string") return {err:{ln:i, msg:l}};
    l.depth = stack.length - 1; l.ln = i; lines.push(l); prev = l;
  }
  return {lines:lines};
};

/* ---------- lines -> tree ---------- */
function Oops(ln, msg){ this.ln = ln; this.msg = msg; }
CC.tree = function(lines){
  function block(i, depth){
    var nodes = [];
    while (i < lines.length){
      var l = lines[i], n;
      if (l.depth < depth) break;
      if (l.depth > depth) throw new Oops(l.ln, "This line is pushed to the right, but the line above it doesn’t end with a colon.");
      if (l.k === "else") throw new Oops(l.ln, "else: needs an if just above it, starting at the same place.");
      if (l.k === "def" && depth > 0) throw new Oops(l.ln, "Start a def at the left edge, not inside another block.");
      if (CC.isHead(l)){
        var sub = block(i + 1, depth + 1);
        if (!sub.nodes.length) throw new Oops(l.ln, "This line ends with a colon, so Python expects at least one line inside it, pushed to the right. It’s empty.");
        n = {k:l.k, ln:l.ln, body:sub.nodes}; ["n", "c", "not", "name", "i", "cmp"].forEach(function(f){ if (l[f] !== undefined) n[f] = l[f]; });
        i = sub.i;
        if (l.k === "if" && lines[i] && lines[i].depth === depth && lines[i].k === "else"){
          var es = block(i + 1, depth + 1);
          if (!es.nodes.length) throw new Oops(lines[i].ln, "else: is empty. Put at least one line inside it, pushed to the right.");
          n.other = es.nodes; n.elseLn = lines[i].ln; i = es.i;
        }
        nodes.push(n);
      } else { n = {}; for (var f in l) n[f] = l[f]; nodes.push(n); i++; }
    }
    return {nodes:nodes, i:i};
  }
  try { return {body: block(0, 0).nodes}; } catch(e){ if (e instanceof Oops) return {err:{ln:e.ln, msg:e.msg}}; throw e; }
};

/* ---------- the world and the simulation ---------- */
var FREE = ".SGo", THING = {g:"the grass", f:"the flowers", b:"a bush", t:"a tree", p:"the puddle (it can’t swim)", A:"the Academy wall", m:"Mugi"};
CC.world = function(map){
  var w = {map:map, grains:{}, total:0, cols:map[0].length, rows:map.length};
  map.forEach(function(r, y){ for (var x = 0; x < r.length; x++){ var k = r[x]; if (k === "S") w.start = {x:x, y:y}; if (k === "G") w.goal = {x:x, y:y}; if (k === "o"){ w.grains[x + "," + y] = 1; w.total++; } } });
  w.cell = function(x, y){ var r = map[y]; return r ? r[x] : undefined; };
  w.free = function(x, y){ var k = w.cell(x, y); return k !== undefined && FREE.indexOf(k) > -1; };
  return w;
};
function Stop(r){ this.r = r; }
/* Runs a tree on one map. Returns {ev:[events], res:"win"|"short"|"bonk"|"loop"|"error"|"task", ...}.
   A run is judged when the program ENDS: the chick must be standing on the sparkle then (so a loop that counts too far,
   or steps after arriving, do not win; `past` marks a run that touched the sparkle and went on). With task {grains:true}
   every grain must also be picked up and the right number said. */
CC.run = function(body, map, task){
  var w = CC.world(map), ev = [], vars = {}, fns = {}, x = w.start.x, y = w.start.y, said = null, picked = 0, deep = 0, passed = false, out, printed = [];
  function push(e){ ev.push(e); if (ev.length > 500) throw new Stop({res:"loop", ln:e.ln}); }
  function val(e, ln){
    function one(a){ if (typeof a === "number") return a; if (a && typeof a === "object" && "str" in a) return a.str; if (!(a in vars)) throw new Stop({res:"error", ln:ln, msg:"“" + a + "” has no value yet. Give it one first, on a line above: " + a + " = 0"}); return vars[a]; }
    return e && typeof e === "object" && !("str" in e) ? (e.op === "+" ? one(e.a) + one(e.b) : one(e.a) - one(e.b)) : one(e);
  }
  function test(n){
    if (n.cmp){ var a = val(n.cmp.a, n.ln), b = val(n.cmp.b, n.ln), o = n.cmp.op; return o === ">" ? a > b : o === "<" ? a < b : o === ">=" ? a >= b : o === "<=" ? a <= b : o === "==" ? a === b : a !== b; }
    var v; if (n.c === "true") v = true; else if (n.c === "on_grain") v = !!w.grains[x + "," + y]; else if (n.c === "at_goal") v = x === w.goal.x && y === w.goal.y;
    else { var d = DIRS[CONDS[n.c]]; v = w.free(x + d[0], y + d[1]); }
    return n.not ? !v : v;
  }
  function exec(nodes){
    for (var i = 0; i < nodes.length; i++){
      var n = nodes[i], v;
      if (n.k === "move"){
        var d = DIRS[n.d], nx = x + d[0], ny = y + d[1];
        if (!w.free(nx, ny)){ var k = w.cell(nx, ny); push({t:"bonk", ln:n.ln, d:n.d}); throw new Stop({res:"bonk", ln:n.ln, what: k === undefined ? "the edge of the map" : THING[k] || "something"}); }
        x = nx; y = ny; push({t:"move", ln:n.ln, d:n.d, x:x, y:y});
        if (x === w.goal.x && y === w.goal.y) passed = true;
      } else if (n.k === "for"){
        var c = val(n.n, n.ln);
        if (c < 1) push({t:"head", ln:n.ln});
        for (var r = 0; r < c; r++){ push({t:"head", ln:n.ln, k:r + 1, of:c}); exec(n.body); }
      } else if (n.k === "if"){
        v = test(n); push({t:"test", ln:n.ln, v:v, k:"if", other:!!n.other, cmp:!!n.cmp});
        if (v) exec(n.body); else if (n.other){ push({t:"head", ln:n.elseLn}); exec(n.other); }
      } else if (n.k === "while"){
        for (var rr = 0;; rr++){ v = test(n); push({t:"test", ln:n.ln, v:v, k:"while", first:!rr, cmp:!!n.cmp}); if (!v) break; exec(n.body); }
      } else if (n.k === "def"){ fns[n.name] = n; push({t:"def", ln:n.ln, name:n.name}); }
      else if (n.k === "call"){
        if (!fns[n.name]) throw new Stop({res:"error", ln:n.ln, msg:"Python doesn’t know “" + n.name + "()” yet. It reads from top to bottom, so the def " + n.name + "(): lines must come before the line that uses it."});
        if (++deep > 30) throw new Stop({res:"loop", ln:n.ln});
        push({t:"call", ln:n.ln, name:n.name}); exec(fns[n.name].body); deep--;
      } else if (n.k === "set"){ v = val(n.e, n.ln); vars[n.v] = v; push({t:"set", ln:n.ln, v:n.v, val:v}); }
      else if (n.k === "pick"){ var key = x + "," + y, ok = !!w.grains[key]; if (ok){ delete w.grains[key]; picked++; } push({t:"pick", ln:n.ln, ok:ok, x:x, y:y}); }
      else if (n.k === "say"){ said = val(n.e, n.ln); push({t:"say", ln:n.ln, val:said}); }
      else if (n.k === "print"){ v = val(n.e, n.ln); printed.push(v); push({t:"print", ln:n.ln, val:v}); }
    }
  }
  try { exec(body); } catch(s){ if (!(s instanceof Stop)) throw s; out = s.r; }
  if (!out){
    var at = x === w.goal.x && y === w.goal.y, left = w.total - picked;
    if (!at) out = {res:"short"};
    else if (!task) out = {res:"win"};
    else if (task.print && !printed.length) out = {res:"task", why:"noprint"};
    else if (typeof task.print === "string" && printed.map(String).indexOf(task.print) < 0) out = {res:"task", why:"printtext", want:task.print, got:printed[printed.length - 1]};
    else if (!task.grains) out = {res:"win"};
    else if (left) out = {res:"task", why:"left", n:left};
    else if (said === null) out = {res:"task", why:"quiet"};
    else if (said !== w.total) out = {res:"task", why:"count", said:said, total:w.total};
    else out = {res:"win"};
  }
  if (out.res !== "win" && passed) out.past = true;
  out.ev = ev; out.x = x; out.y = y; out.vars = vars; out.picked = picked; out.total = w.total; out.printed = printed; out.said = out.said != null ? out.said : said;
  return out;
};
/* Check a whole program against a level: every map must be won. Returns {ok, map (index of first problem), run, err}. */
CC.check = function(lines, level){
  lines.forEach(function(l, i){ if (l.ln == null) l.ln = i; });
  var t = CC.tree(lines); if (t.err) return {ok:false, err:t.err};
  for (var m = 0; m < level.maps.length; m++){ var r = CC.run(t.body, level.maps[m], level.task); if (r.res !== "win") return {ok:false, map:m, run:r, body:t.body}; }
  return {ok:true, body:t.body};
};
/* a shortest walk from start to sparkle, for the "show me the way" dots */
CC.route = function(map){
  var w = CC.world(map), q = [[w.start.x, w.start.y]], from = {}, k0 = w.start.x + "," + w.start.y; from[k0] = null;
  while (q.length){
    var p = q.shift(), key = p[0] + "," + p[1];
    if (p[0] === w.goal.x && p[1] === w.goal.y){ var path = []; while (key !== k0){ var c = key.split(","); path.unshift([+c[0], +c[1]]); key = from[key]; } return path; }
    ["R", "U", "D", "L"].forEach(function(d){ var nx = p[0] + DIRS[d][0], ny = p[1] + DIRS[d][1], nk = nx + "," + ny; if (w.free(nx, ny) && !(nk in from)){ from[nk] = key; q.push([nx, ny]); } });
  }
  return [];
};
/* what to say after a run that didn't win (kind, exact, and it names the line) */
CC.explain = function(r, level, mapIndex){
  var n = r.ln != null ? "Line " + (r.ln + 1) : "A line", also = level.maps.length > 1 && mapIndex > 0;
  var pre = also ? "It worked on Path " + "ABC".slice(0, mapIndex).split("").join(" and Path ") + "! On Path " + "ABC"[mapIndex] + ", something is different. " : "";
  var qs = (r.ev || []).filter(function(e){ return e.t === "test" && !e.cmp; }), lq = qs[qs.length - 1];
  if (lq && (r.res === "short" || r.res === "bonk") && !r.past) pre += "The last question was on line " + (lq.ln + 1) + ", and the answer there was " + (lq.v ? "yes" : "no") + ". ";
  if (r.past && (r.res === "bonk" || r.res === "short")) return {bubble:"?", text: pre + "The chick reached the sparkle, but the program kept going" + (r.res === "bonk" ? " and " + n.toLowerCase() + " sent it into " + r.what : " and it walked on") + ". The program has to finish with the chick on the sparkle. Which steps are extra?", tip:"A program does everything you wrote, even after the job is done. Count how many times each step needs to happen."};
  if (r.res === "bonk") return {bubble:"BUG!", text: pre + "Bonk! " + n + " sent the chick into " + r.what + ". That’s a bug. The problem can be this line, a line before it, or a line that’s missing. Compare what the program does with what the road needs.", tip:"Debugging means finding the line that went wrong and fixing it. Every programmer does it, every day."};
  if (r.res === "short") return {bubble:"?", text: pre + "The program ended, but the chick isn’t on the sparkle yet. Which line is wrong or missing?", tip:"When a program stops early, follow it line by line with your finger and see where the chick is at the end."};
  if (r.res === "loop") return {bubble:"@_@", text: pre + "The chick is getting dizzy. " + n + " keeps repeating and never finishes. Check what the loop is waiting for.", tip:"A loop that never ends is called an infinite loop. Something inside the loop has to change what its question is asking about."};
  if (r.res === "error") return {bubble:"?", text: pre + n + ": " + r.msg, tip:"Python reads one line at a time, from the top. It can only use names it has already seen."};
  if (r.why === "left") return {bubble:"?", text: pre + "The chick reached the sparkle, but " + (r.n === 1 ? "one grain is" : r.n + " grains are") + " still on the path. Pick up every grain on the way.", tip:"chick.pick() only works while the chick is standing on a grain."};
  if (r.why === "printtext") return {bubble:"?", text: pre + "Python printed " + r.got + ", but the task asks for exactly " + r.want + ". Python prints exactly what is between the quotes, capital letters and ! included.", tip:"Text in quotes is shown exactly as written."};
  if (r.why === "noprint") return {bubble:"...", text: pre + "The chick is on the sparkle, but nothing was printed. Add a print() line.", tip:"print() shows something on the screen: text in quotes, a number, or the value of a variable."};
  if (r.why === "quiet") return {bubble:"...", text: pre + "Every grain is picked up, but the chick didn’t say how many. End with chick.say(" + (level.v || "grains") + ").", tip:"A variable keeps a value for later. chick.say() reads it out."};
  return {bubble:String(r.said), text: pre + "The chick said " + r.said + ", but it picked up " + r.total + ". Look at where the counting line is: it should run once for each grain.", tip:"A counter starts at 0 and goes up by 1 each time the thing you are counting happens."};
};

/* ---------- questions in watch and guess levels ---------- */
/* The right answer is worked out from the level's own program, so it can never disagree with what the learner sees.
   q.type: "stop" (which mark the chick ends on), "moves" (steps taken), "runs" (times line q.line ran), "test" (what line
   q.line answered the q.nth time), "say" (the number said), "print" (what line q.line printed), "var" (a variable at the end). */
CC.answer = function(level){
  var q = level.q, t = CC.tree(CC.fromText(level.start || level.sol).map(function(l, i){ l.ln = i; return l; }));
  if (t.err) return null;
  var r = CC.run(t.body, level.maps[q.map || 0], level.task), ln = (q.line || 1) - 1, evs;
  if (q.type === "stop"){ for (var i = 0; i < q.marks.length; i++) if (q.marks[i][0] === r.x && q.marks[i][1] === r.y) return "ABCD"[i]; return null; }
  if (q.type === "moves") return String(r.ev.filter(function(e){ return e.t === "move"; }).length);
  if (q.type === "runs"){ evs = r.ev.filter(function(e){ return e.ln === ln && e.t !== "bonk"; });
    var head = r.ev.some(function(e){ return e.ln === ln && e.t === "head" && e.of; }); return String(head ? evs.filter(function(e){ return e.of; }).length : evs.length); }
  if (q.type === "test"){ evs = r.ev.filter(function(e){ return e.ln === ln && e.t === "test"; }); var e1 = evs[(q.nth || 1) - 1]; return e1 ? (e1.cmp ? (e1.v ? "True" : "False") : (e1.v ? "yes" : "no")) : null; }
  if (q.type === "say") return r.said == null ? null : String(r.said);
  if (q.type === "print"){ evs = r.ev.filter(function(e){ return e.ln === ln && e.t === "print"; }); return evs.length ? String(evs[0].val) : null; }
  if (q.type === "var") return q.v in r.vars ? String(r.vars[q.v]) : null;
  return null;
};

/* ---------- the block editor (pure): state = {lines, cur, depth} ---------- */
/* cur is the line the caret sits under (-1 = top); depth is how far the next line will be pushed right. */
CC.ed = {
  natural: function(s){ var l = s.lines[s.cur]; return l ? l.depth + (CC.isHead(l) ? 1 : 0) : 0; },
  min: function(s){ var n = s.lines[s.cur + 1]; return n ? n.depth + (n.k === "else" ? 1 : 0) : 0; },
  select: function(s, i){ s.cur = Math.max(-1, Math.min(s.lines.length - 1, i)); s.depth = CC.ed.natural(s); },
  out: function(s){ if (s.depth > CC.ed.min(s)){ s.depth--; return true; } return false; },
  elseAt: function(s){   // the depth at which else: could go here, or -1
    var nx = s.lines[s.cur + 1];
    for (var d = s.depth; d >= 0; d--){
      if (nx && (nx.depth > d || (nx.depth === d && nx.k === "else"))) continue;
      for (var j = s.cur; j >= 0; j--){ var l = s.lines[j]; if (l.depth < d) break; if (l.depth === d){ if (l.k === "if" && j < s.cur) return d; break; } }
    }
    return -1;
  },
  insert: function(s, l){
    if (l.k === "else"){ var d = CC.ed.elseAt(s); if (d < 0) return false; l.depth = d; }
    else if (l.k === "def"){ if (s.depth !== 0) return false; l.depth = 0; }
    else l.depth = s.depth;
    s.lines.splice(s.cur + 1, 0, l); s.cur++; s.depth = CC.ed.natural(s); return true;
  },
  span: function(s, i){   // the lines that go when line i is deleted: a header takes its block (and an if takes its else)
    var l = s.lines[i], j = i + 1;
    if (CC.isHead(l)){
      while (j < s.lines.length && s.lines[j].depth > l.depth) j++;
      if (l.k === "if" && s.lines[j] && s.lines[j].k === "else" && s.lines[j].depth === l.depth){ j++; while (j < s.lines.length && s.lines[j].depth > l.depth) j++; }
    }
    return j - i;
  },
  remove: function(s){
    var l = s.lines[s.cur]; if (!l) return false;
    var n = CC.ed.span(s, s.cur); for (var k = 0; k < n; k++) if (s.lines[s.cur + k].lock) return false;
    s.lines.splice(s.cur, n); CC.ed.select(s, s.cur - 1); return true;
  },
  choices: function(s, level){   // what the selected line can be changed to (the ✎ change row): [{label, set}]
    var l = s.lines[s.cur]; if (!l || (l.lock && !l.open)) return null;
    var i, out = [];
    if (l.k === "move") return "URDL".split("").map(function(d){ return {label: ARROW[d] + " " + WORD[d], set:{d:d}, on: l.d === d}; });
    if (l.k === "for" && typeof l.n === "number"){ for (i = 1; i <= (level.nmax || 8); i++) out.push({label:String(i), set:{n:i}, on: l.n === i}); return out; }
    if (l.k === "set" && typeof l.e === "number"){ for (i = level.vmin || 0; i <= (level.vmax || 9); i++) out.push({label:String(i), set:{e:i}, on: l.e === i}); return out; }
    if ((l.k === "if" || l.k === "while") && !l.cmp){
      var list = (level.conds || {})[l.k] || []; if (list.length < 2) return null;
      return list.map(function(c){ return {label: (c[1] ? "not " : "") + c[0] + "()", set:{c:c[0], not:!!c[1]}, on: l.c === c[0] && !!l.not === !!c[1]}; });
    }
    return null;
  },
  cycle: function(s, level){   // change the caret line's number, direction or question
    var l = s.lines[s.cur]; if (!l || (l.lock && !l.open)) return false;
    if (l.k === "move"){ l.d = "URDL"["URDL".indexOf(l.d) + 1] || "U"; return true; }
    if (l.k === "for" && typeof l.n === "number"){ l.n = l.n >= (level.nmax || 8) ? 2 : l.n + 1; return true; }
    if (l.k === "set" && typeof l.e === "number"){ l.e = l.e >= 9 ? 0 : l.e + 1; return true; }
    if (l.k === "if" || l.k === "while"){
      var list = (level.conds || {})[l.k] || [], at = -1; list.forEach(function(c, i){ if (c[0] === l.c && !!c[1] === !!l.not) at = i; });
      if (list.length < 2) return false; var nx = list[(at + 1) % list.length]; l.c = nx[0]; l.not = !!nx[1]; return true;
    }
    return false;
  }
};
/* a level's starting program or solution, written as Python text, as line objects (lock: how many leading lines are fixed) */
CC.fromText = function(text, lock, open){
  if (!text) return [];
  var r = CC.read(text); if (r.err) throw new Error("level text, line " + (r.err.ln + 1) + ": " + r.err.msg);
  r.lines.forEach(function(l, i){ delete l.ln; if (lock && (lock === true || i < lock)) l.lock = true; if (open && open.indexOf(i) > -1) l.open = true; });
  return r.lines;
};

if (typeof module !== "undefined" && module.exports){ module.exports = CC; return; }
root.ChickCode = CC;

/* ======================================================================================================================
   Part 2: the page
   ====================================================================================================================== */
var P = root.ChickPix, W = P.W, H = P.H, T = P.T, RM = P.RM, C = P.C, PATHS = ".SGmpo";
var LAB = root.CCLAB, BY = {}; LAB.levels.forEach(function(l, i){ BY[l.id] = l; l.n = i + 1; });
var esc = ICA.esc;
function store(){ var s = ICA.load(); s.labs = s.labs || {}; s.labs.chick = s.labs.chick || {}; return s.labs.chick; }
CC.done = function(id){ var r = store()[id]; return !!(r && r.done); };
function FXon(){ var FX = root.ArcadeFX; if (FX && !FX._cc){ FX._cc = 1; FX.fxVol = function(){ return ICA.vol("fx"); }; FX.musicVol = function(){ return ICA.vol("music"); }; } return FX; }
function sfx(k, a){ try { var FX = FXon(); if (FX) FX.sfx(k, a); } catch(e){} }
var CHEEP = {};
function cheep(t){
  var n = /Cheep.*Cheep/.test(t) ? "cheep-cheep" : /\?/.test(t) ? "cheep-a" : "cheep-b", v = 1;
  try { v = ICA.vol("fx"); if ((ICA.load().settings || {}).sound === "off") v = 0; } catch(e){}
  if (!v) return;
  try { var a = CHEEP[n] || (CHEEP[n] = new Audio(ICA.base + "shared/fx/" + n + ".mp3")); a.pause(); a.currentTime = 0; a.volume = Math.max(0, Math.min(1, v * 0.6));   /* the cheeps sit under the music, not on top of it */ var p = a.play(); if (p && p.catch) p.catch(function(){}); } catch(e){}
}
/* the lab's own volume slider: the same control as the intro's, but it only moves the EFFECTS volume (Settings → Sound has the rest) */
function fxControl(){
  var cur = function(){ var n = parseFloat(((ICA.load().settings || {}).vol || {}).fx); return isNaN(n) ? 100 : n; }, last = cur() || 50;
  var w = document.createElement("div"); w.className = "volctl pi-vol";
  w.innerHTML = '<button type="button" class="vc-b"></button><input type="range" min="0" max="100" step="5" aria-label="Sound effects volume">';
  var b = w.firstChild, r = w.lastChild;
  function icon(v){ return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/>' + (v ? '<path d="M15.5 9.2a4 4 0 0 1 0 5.6"/>' + (v > 40 ? '<path d="M18.4 6.4a8 8 0 0 1 0 11.2"/>' : '') : '<path d="M16 9.5l5 5M21 9.5l-5 5"/>') + '</svg>'; }
  function show(v){ r.value = v; b.innerHTML = icon(v); b.setAttribute("aria-label", v ? "Mute sound effects" : "Sound effects on"); r.setAttribute("aria-valuetext", v ? v + "%" : "Off"); r.style.setProperty("--p", v + "%"); }
  function set(v){ var s = ICA.load(); s.settings = s.settings || {}; s.settings.vol = s.settings.vol || {}; s.settings.vol.fx = v; ICA.save(true); if (v) last = v; show(v); }
  r.addEventListener("input", function(){ set(+r.value); }); r.addEventListener("change", function(){ ICA.save(); sfx("tap"); });
  b.addEventListener("click", function(){ set(+r.value ? 0 : (last || 50)); ICA.save(); sfx("tap"); });
  show(cur()); return w;
}

/* Level kinds (data/lab-chick.js `kind`). Every idea is taught in the same order, so nothing is asked before it is shown:
   watch (a finished program runs one line per tap, then one question) · predict (guess first, then watch it run) ·
   fix (one bug) · complete (part of the program is given) · build (an empty program) · stretch (the idea plus an older one) ·
   type (typed Python, `type:true`). */
var KIND = {watch:"Watch", predict:"Guess", fix:"Fix", complete:"Finish", build:"Build", stretch:"Challenge", type:"Type"};
CC.kind = function(l){ return l.type ? "type" : l.kind || "build"; };
var CONDQ = {path_up:["Is there a path up?", "Is there NO path up?"], path_down:["Is there a path down?", "Is there NO path down?"],
  path_left:["Is there a path to the left?", "Is there NO path to the left?"], path_right:["Is there a path to the right?", "Is there NO path to the right?"],
  on_grain:["Is the chick on a grain?", "Is the chick NOT on a grain?"], at_goal:["Is the chick on the sparkle?", "Is the chick NOT on the sparkle yet?"], "true":["True? (The answer is always yes.)", ""]};
function speedF(){ try { return (ICA.load().labs || {}).chickSlow ? 2 : 1; } catch(e){ return 1; } }

/* the intro's volume control (voices, music and effects together) and the intro's theme tune, from the first tap */
function soundControl(){ try { ICA.startVolDefaults(); return ICA.volControl("pi-vol"); } catch(e){ return fxControl(); } }
var tuneOn = false;
function tune(){ if (tuneOn || !root.ICATheme) return; tuneOn = true; try { if (ICA.vol("music")) ICATheme.loop("chip", {hush:true, fade:3}); } catch(e){} }
document.addEventListener("ica:settings", function(){ try { if (tuneOn && root.ICATheme && !ICATheme.playing() && ICA.vol("music")) ICATheme.loop("chip", {hush:true, fade:2}); } catch(e){} });
document.addEventListener("visibilitychange", function(){ try { if (tuneOn && document.visibilityState === "visible" && root.ICATheme && !ICATheme.playing() && ICA.vol("music")) ICATheme.loop("chip", {hush:true, fade:2}); } catch(e){} });

CC.mount = function(app){
  P.sprites();
  app.addEventListener("pointerdown", tune, true); document.addEventListener("keydown", tune, true);
  var host = document.createElement("div"); host.className = "pintro cc"; app.innerHTML = ""; app.appendChild(host);
  var raf = 0, alive = 0, keyFn = null;
  function clear(){ alive++; cancelAnimationFrame(raf); if (keyFn){ document.removeEventListener("keydown", keyFn); keyFn = null; } }

  /* ---------------- the level list ---------------- */
  function menu(){
    clear(); document.title = "Chick Code · IT CHICK Academy"; host.className = "pintro cc";
    var st = store(), nextId = null; LAB.levels.forEach(function(l){ if (!nextId && !(st[l.id] && st[l.id].done)) nextId = l.id; });
    var doneN = LAB.levels.filter(function(l){ return st[l.id] && st[l.id].done; }).length;
    var h = '<div class="pi-top"><span class="pi-title">CHICK CODE</span></div>' +
      '<div class="cc-hero"><canvas width="60" height="24" aria-hidden="true"></canvas><div><h1>Chick Code</h1><p>Learn how programs work by guiding the IT Chick around town. You watch first, then fix, finish and write your own, and you end by typing real Python.</p></div></div>' +
      '<div class="pi-box cc-still"><div class="pi-who">MUGI</div><img class="pi-face" alt="" src="' + ICA.base + 'shared/mascot/pixel/mugi-px-' + (doneN === LAB.levels.length ? "yay" : doneN ? "tip" : "hello") + '.webp"><p class="pi-text">' +
        esc(doneN === LAB.levels.length ? "You finished every level! Play any of them again whenever you like." : doneN ? "Welcome back! You’ve finished " + doneN + " of " + LAB.levels.length + " levels. There’s no clock here, so take your time." : "Each new idea starts with a level where you just watch it run, one line at a time. Then you try it yourself. No clock, no score.") + '</p></div>';
    LAB.chapters.forEach(function(ch, ci){
      var ls = LAB.levels.filter(function(l){ return l.ch === ci; });
      h += '<section class="cc-ch" aria-labelledby="cch' + ci + '"><h2 id="cch' + ci + '"><span>' + (ci + 1) + '</span> ' + esc(ch.t) + '</h2><p class="cc-chs">' + esc(ch.s) + '</p><div class="cc-lv">' +
        ls.map(function(l){ var d = st[l.id] && st[l.id].done; return '<a href="#' + l.id + '" class="' + (d ? "done" : "") + (l.id === nextId ? " next" : "") + '"><b>' + l.n + '</b><span>' + esc(l.title) + '<em>' + KIND[CC.kind(l)] + '</em></span>' + (d ? '<i aria-label="done">✓</i>' : l.id === nextId ? '<i aria-label="next up">▶</i>' : '') + '</a>'; }).join("") + '</div></section>';
    });
    if (/[?&]from=arcade/.test(location.search)) h += '<p class="cc-foot"><a href="' + ICA.base + 'arcade/index.html">‹ Back to the Arcade</a></p>';
    h += '<p class="cc-foot">' + doneN + ' / ' + LAB.levels.length + ' levels done · Your progress is saved on this device.</p>';
    host.innerHTML = h;
    host.querySelector(".pi-top").appendChild(soundControl());
    var hc = host.querySelector(".cc-hero canvas"), x = hc.getContext("2d"); x.imageSmoothingEnabled = false; x.drawImage(P.SP.happy, 2, 2); x.drawImage(P.SP.mugi, 0, 0, 20, 22, 36, 2, 20, 22);
  }

  /* ---------------- one level ---------------- */
  function level(id){
    clear(); var me = alive, lvl = BY[id], kind = CC.kind(lvl), typed = kind === "type", look = kind === "watch" || kind === "predict", chap = LAB.chapters[lvl.ch];
    document.title = lvl.n + " · " + lvl.title + " · Chick Code"; host.className = "pintro cc" + (typed ? " typed" : "") + (look ? " look" : "");
    var nextL = LAB.levels[lvl.n];
    host.innerHTML =
      '<div class="pi-top"><a class="pi-skip cc-back" href="#">‹ Levels</a><span class="pi-title">LEVEL ' + lvl.n + ' · ' + esc(KIND[kind].toUpperCase()) + ' · ' + esc(lvl.title.toUpperCase()) + '</span></div>' +
      '<div class="cc-task"><b>YOUR TASK</b><p>' + esc(lvl.ask) + '</p></div>' +
      '<div class="pi-stage"><div class="cc-cv"><canvas width="' + W + '" height="' + H + '" aria-hidden="true"></canvas><div class="cc-marks" aria-hidden="true"></div><div class="pi-bubble" hidden></div></div><p class="cc-cap" aria-hidden="true"></p></div>' +
      (lvl.maps.length > 1 ? '<div class="cc-maps" role="group" aria-label="Which path to look at">' + lvl.maps.map(function(m, i){ return '<button type="button" data-map="' + i + '" aria-pressed="' + (i === 0) + '">Path ' + "ABC"[i] + '</button>'; }).join("") + '<span>One program must work on every path.</span></div>' : '') +
      '<div class="pi-box" aria-live="polite"><div class="pi-who"></div><img class="pi-face" alt="" hidden><p class="pi-text"></p><button class="pi-next" type="button" aria-label="Next">▼</button></div>' +
      '<div class="pi-code">' +
        '<div class="pi-learn"><div class="pi-lt"><span>' + (typed ? "TYPE YOUR CODE" : look ? "THE PROGRAM" : "YOUR CODE") + '</span><span class="cc-count"></span></div>' +
          (typed ? '<textarea class="cc-edit" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="6" aria-label="Your Python code"></textarea>' : '') +
          '<div class="pi-src cc-src"' + (typed ? ' hidden' : '') + ' aria-label="The program, as Python code"></div>' +
          '<p class="cc-vars" hidden></p><pre class="cc-out" hidden aria-label="What the program printed"></pre></div>' +
        (typed ? '<div class="cc-keys" role="group" aria-label="Typing helpers"></div>' : '') +
        '<div class="cc-choose" role="group" aria-label="Change the selected line to" hidden></div>' +
        '<div class="pi-pad cc-pad"></div>' +
        '<div class="cc-row"><button type="button" data-c="what">? What is this?</button><button type="button" data-c="slow" aria-pressed="false">🐢 Slow</button>' + (look ? '' : '<button type="button" data-c="hint">💡 Hint</button><button type="button" data-c="reset">↺ Start again</button>') + '</div>' +
        '<p class="pi-tip"></p></div>' +
      '<p class="cc-sr" aria-live="polite"></p><p class="cc-sr cc-desc"></p>';
    host.querySelector(".pi-top").appendChild(soundControl());
    var cv = host.querySelector("canvas"), g = cv.getContext("2d"); g.imageSmoothingEnabled = false;
    var box = host.querySelector(".pi-box"), who = box.querySelector(".pi-who"), face = box.querySelector(".pi-face"), text = box.querySelector(".pi-text"), nextB = box.querySelector(".pi-next");
    var code = host.querySelector(".pi-code"), src = host.querySelector(".cc-src"), pad = host.querySelector(".cc-pad"), tip = host.querySelector(".pi-tip"), bub = host.querySelector(".pi-bubble"), count = host.querySelector(".cc-count"), sr = host.querySelector(".cc-sr"), ta = host.querySelector(".cc-edit");
    var varsEl = host.querySelector(".cc-vars"), outEl = host.querySelector(".cc-out"), chooseEl = host.querySelector(".cc-choose"), marksEl = host.querySelector(".cc-marks"), slowB = host.querySelector('[data-c="slow"]');
    var stage = host.querySelector(".pi-stage"), cap = host.querySelector(".cc-cap"), scale = 2;
    if (look) code.parentNode.insertBefore(box, code.nextSibling);   /* watch and guess: the question comes after the program */
    function capt(t){ cap.textContent = t || ""; }
    function fit(){ scale = Math.max(1, Math.min(3, Math.floor(Math.min(host.clientWidth - 6, 560) / W))); cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; if (cap) cap.style.width = (W * scale + 6) + "px"; drawMarks(); }
    window.addEventListener("resize", function rs(){ if (me !== alive) return window.removeEventListener("resize", rs); fit(); });

    var mapI = 0, world, pos, pose = "chick", hopT = 0, running = false, bonks = 0, hintN = 0, dots = null, t0 = performance.now(), gone = {}, mugiOn = false, won = false;
    var stepping = false, stepGo = null, stepQ = false, pending = false, askedAt = 0, showMarks = false, guess = null, asked = false;
    var S = {lines: CC.fromText(lvl.start || (look ? lvl.sol : ""), look ? true : lvl.lock, lvl.open), cur:-1, depth:0};
    function sel(i){ if (lvl.closed){ var end = -1; S.lines.forEach(function(l, k){ if (l.lock) end = k; }); if (i < end) i = end; } CC.ed.select(S, i); if (lvl.closed && S.lines[S.cur] && S.lines[S.cur].lock) S.depth = 0; }
    sel(lvl.caret != null ? lvl.caret : S.lines.length - 1); if (look) S.cur = -2;
    function setMap(i){
      mapI = i; world = CC.world(lvl.maps[i]); P.use(g, lvl.maps[i]); pos = {x:world.start.x, y:world.start.y, dx:0, dy:0}; pose = "chick"; gone = {}; dots = hintN >= 2 ? CC.route(lvl.maps[i]) : null;
      host.querySelectorAll(".cc-maps button").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.map === i)); });
      describe(); drawMarks();
    }
    function describe(){
      var names = {".":"path", S:"path (the chick starts here)", G:"the sparkle", o:"path with a grain", p:"puddle", g:"grass", f:"flowers", b:"bush", t:"tree", A:"the Academy", m:"Mugi"};
      host.querySelector(".cc-desc").textContent = "The map has " + world.rows + " rows of " + world.cols + " squares. " + lvl.maps[mapI].map(function(r, y){
        if (!/[.SGop]/.test(r)) return "";
        return "Row " + (y + 1) + ": " + r.split("").map(function(k, x){ return /[.SGop]/.test(k) ? "square " + (x + 1) + " " + names[k] : ""; }).filter(Boolean).join(", ") + ". "; }).join("") + "Everything else is grass, bushes and trees, which the chick can’t walk through." +
        (showMarks && lvl.q && lvl.q.marks ? " Letters on the path: " + lvl.q.marks.map(function(m, i){ return "ABCD"[i] + " at row " + (m[1] + 1) + ", square " + (m[0] + 1); }).join("; ") + "." : "");
    }
    /* the letters on the map for "Where will the chick stop?" */
    function drawMarks(){
      if (!marksEl) return; var q = lvl.q;
      if (!showMarks || !q || !q.marks || mapI !== (q.map || 0)){ marksEl.innerHTML = ""; return; }
      marksEl.innerHTML = q.marks.map(function(m, i){ return '<span style="left:' + ((m[0] * T + 10) * scale) + 'px;top:' + ((m[1] * T + 10) * scale) + 'px">' + "ABCD"[i] + '</span>'; }).join("");
    }
    /* drawing */
    var aBox = null; lvl.maps[0].forEach(function(r, y){ for (var x = 0; x < r.length; x++) if (r[x] === "A"){ aBox = aBox || {x0:x, y0:y, x1:x, y1:y}; aBox.x1 = Math.max(aBox.x1, x); aBox.y1 = Math.max(aBox.y1, y); } });
    function isPath(x, y){ var m = lvl.maps[mapI]; if (y < 0 || y >= m.length) return false; x = Math.max(0, Math.min(m[0].length - 1, x)); return PATHS.indexOf(m[y][x]) > -1; }
    function draw(now){
      var t = now - t0, m = lvl.maps[mapI], s = lvl.n * 13;
      m.forEach(function(r, y){ for (var x = 0; x < r.length; x++){ var k = r[x], X = x * T, Y = y * T;
        if (PATHS.indexOf(k) > -1) P.pathTile(X, Y, s, [isPath(x, y - 1), isPath(x + 1, y), isPath(x, y + 1), isPath(x - 1, y)]);
        else if (k === "f") P.flowers(X, Y, s); else P.grass(X, Y, s); } });
      P.pond(t);
      g.globalAlpha = .1; g.fillStyle = C.K; for (var gx = T; gx < W; gx += T) g.fillRect(gx, 0, 1, H); for (var gy = T; gy < H; gy += T) g.fillRect(0, gy, W, 1); g.globalAlpha = 1;
      m.forEach(function(r, y){ for (var x = 0; x < r.length; x++){ if (r[x] === "b") P.bush(x * T, y * T); else if (r[x] === "t") P.tree(x * T, y * T); else if (r[x] === "o" && !gone[x + "," + y]) P.grain(x * T, y * T, t); } });
      if (aBox) P.building(aBox.x0 * T + 2, aBox.y0 * T + 1, (aBox.x1 - aBox.x0 + 1) * T - 4, (aBox.y1 - aBox.y0 + 1) * T - 3);
      if (!(won && aBox)) P.goal(world.goal.x * T, world.goal.y * T, t);
      if (dots) dots.forEach(function(p, i){ if (RM || Math.floor(t / 220) % (dots.length + 3) >= i){ P.px(p[0] * T + 8, p[1] * T + 8, 4, 4, C.F); P.px(p[0] * T + 9, p[1] * T + 9, 2, 2, C.Y); } });
      if (mugiOn){ var mt = null; m.forEach(function(r, y){ var x = r.indexOf("m"); if (x > -1) mt = [x, y]; }); if (mt){ P.shadow(mt[0] * T + 10, mt[1] * T + 18, 7, 2); g.drawImage(P.SP.mugi, mt[0] * T, mt[1] * T - 12 - (RM ? 0 : Math.floor(t / 420) % 2)); } }
      var bob = RM ? 0 : (running && !stepGo ? Math.round(Math.sin(t / 160)) : 0), hop = hopT > now ? -Math.round(Math.sin((hopT - now) / 300 * Math.PI) * 6) : 0;
      var img = P.SP[pose] || P.SP.chick; if (pose === "chick" && running && !stepGo && Math.floor(t / 150) % 2) img = P.SP.step;
      var cx = Math.round(pos.x * T + pos.dx), cy = Math.round(pos.y * T + pos.dy);
      P.shadow(cx + 10, cy + 18, 7, 2); g.drawImage(img, cx, cy + bob + hop - 3);
      if (!bub.hidden){ bub.style.left = (pos.x * T + pos.dx + 10) * scale + "px"; bub.style.top = Math.max(26, (pos.y * T + pos.dy - 4) * scale) + "px"; }
    }

    /* talking */
    var queue = [], after = null;
    function say(lines, then){ queue = lines.slice(); after = then; code.hidden = true; nextLine(); }
    function nextLine(){
      var l = queue.shift();
      if (!l){ var a = after; after = null; nextB.hidden = true; if (a) a(); return; }
      if (typeof l === "string") l = {t:l, who:"mugi", mood:"tip"};
      who.textContent = l.who === "mugi" ? "MUGI" : l.who === "chick" ? "THE IT CHICK" : "";
      face.hidden = l.who !== "mugi"; if (l.who === "mugi") face.src = ICA.base + "shared/mascot/pixel/mugi-px-" + (l.mood || "hello") + ".webp";
      if (l.who === "chick"){ cheep(l.t); hopT = performance.now() + 300; }
      text.textContent = l.t; nextB.hidden = false; if (l.pose) pose = l.pose; if (l.mugi) mugiOn = true;
    }
    function note(t, w, mood){ who.textContent = w === "mugi" ? "MUGI" : ""; face.hidden = w !== "mugi"; if (w === "mugi") face.src = ICA.base + "shared/mascot/pixel/mugi-px-" + (mood || "tip") + ".webp"; text.textContent = t; nextB.hidden = true; }
    function noteHTML(h, mood){ who.textContent = "MUGI"; face.hidden = false; face.src = ICA.base + "shared/mascot/pixel/mugi-px-" + (mood || "tip") + ".webp"; text.innerHTML = h; nextB.hidden = true; }
    box.addEventListener("click", function(e){ if (e.target.closest(".cc-go,.cc-opts,button:not(.pi-next),a")) return; if (!nextB.hidden){ sfx("tap"); nextLine(); } });

    /* the program on screen */
    var TOOLS = typed || look ? [] : lvl.tools || ["moves"], has = function(t){ return TOOLS.indexOf(t) > -1; };
    function padHTML(){
      var b = [];
      if (look){ b.push('<button data-c="step" class="w2 cc-stepb">▷ Step</button><button data-c="run" class="pi-run">▶ Run</button>'); return b.join(""); }
      if (has("moves")) b.push('<button data-c="U" aria-label="Add: go up">↑</button><button data-c="L" aria-label="Add: go left">←</button><button data-c="D" aria-label="Add: go down">↓</button><button data-c="R" aria-label="Add: go right">→</button>');
      if (has("for")) b.push('<button data-c="for" class="w2" aria-label="Add a loop: repeat">↻ repeat</button>');
      if (has("while")) b.push('<button data-c="while" class="w2" aria-label="Add a while loop">↻ while</button>');
      if (has("if")) b.push('<button data-c="if" class="w2" aria-label="Add an if question">if ?</button>');
      if (has("else")) b.push('<button data-c="else" class="w2">else</button>');
      if (has("def")) b.push('<button data-c="def" class="w2 sm" aria-label="Start a new command">def ' + esc(lvl.fn) + '</button>');
      if (has("call")) b.push('<button data-c="call" class="w2 sm" aria-label="Use your command">' + esc(lvl.fn) + '()</button>');
      if (has("set0")) b.push('<button data-c="set0" class="w2 sm">' + esc(lvl.v) + ' = 0</button>');
      if (has("inc")) b.push('<button data-c="inc" class="w4 sm" aria-label="Add the line ' + esc(lvl.v) + ' = ' + esc(lvl.v) + ' + 1">' + esc(lvl.v) + ' = ' + esc(lvl.v) + ' + 1</button>');
      if (has("pick")) b.push('<button data-c="pick" class="w2 sm">chick.pick()</button>');
      if (has("say")) b.push('<button data-c="say" class="w2 sm">chick.say(' + esc(lvl.v) + ')</button>');
      if (has("change")) b.push('<button data-c="chg" class="w2" aria-label="Change the selected line">✎ change</button>');
      if (has("out")) b.push('<button data-c="out" class="w2" aria-label="Step out of the block: the next line goes to the left">⇤ out</button>');
      if (!typed) b.push('<button data-c="del" aria-label="Delete the selected line">⌫</button>');
      b.push('<button data-c="step" class="cc-stepb' + (typed ? " w2" : "") + '" aria-label="Run one line at a time">▷ Step</button>');
      b.push('<button data-c="run" class="pi-run' + (typed ? "" : "") + '">▶ Run</button>');
      return b.join("");
    }
    pad.innerHTML = padHTML(); if (kind === "predict") pad.hidden = true;
    function icon(l){ return l.k === "move" ? ARROW[l.d] : l.k === "for" || l.k === "while" ? "↻" : l.k === "if" || l.k === "else" ? "?" : l.k === "def" ? "★" : l.k === "call" ? "☆" : l.k === "pick" ? "●" : l.k === "say" || l.k === "print" ? "“" : "="; }
    function paint(){
      if (typed) return;
      var h = "", ind = function(d){ return new Array(d + 1).join("    "); }, caret = '<span class="cc-caret" aria-hidden="true">' + ind(S.depth) + '<i>▸</i></span>';
      if (S.cur === -1) h += caret;
      S.lines.forEach(function(l, i){
        var fixed = l.lock && !l.open && !look;
        h += '<button type="button" class="cc-line' + (i === S.cur ? " sel" : "") + (l.lock && !look ? " lock" : "") + (l.lock && l.open ? " open" : "") + '" data-i="' + i + '" aria-pressed="' + (i === S.cur) + '" aria-label="Line ' + (i + 1) + ': ' + esc(CC.text(l)) + (fixed ? " (fixed)" : "") + '"><span class="ic" aria-hidden="true">' + (i + 1) + '</span>' + ind(l.depth) + esc(CC.text(l)) + (fixed ? '<span class="lk" aria-hidden="true">🔒</span>' : '') + '</button>';
        if (i === S.cur) h += caret;
      });
      src.innerHTML = h;
      count.textContent = lvl.max && !look ? S.lines.length + " / " + lvl.max + " LINES" : "";
      count.classList.toggle("full", !!lvl.max && S.lines.length >= lvl.max);
      var eb = pad.querySelector('[data-c="else"]'); if (eb) eb.disabled = CC.ed.elseAt(S) < 0;
      var ob = pad.querySelector('[data-c="out"]'); if (ob) ob.disabled = S.depth <= CC.ed.min(S);
      var db = pad.querySelector('[data-c="def"]'); if (db) db.disabled = S.depth !== 0 || S.lines.some(function(l){ return l.k === "def"; });
      chooser();
    }
    /* ✎ change: pick the value you mean (no pressing until something works) */
    var choosing = false;
    function chooser(){
      if (!chooseEl) return; var ch = choosing && !running ? CC.ed.choices(S, lvl) : null;
      if (!ch){ chooseEl.hidden = true; chooseEl.innerHTML = ""; return; }
      chooseEl.hidden = false;
      chooseEl.innerHTML = '<span>Line ' + (S.cur + 1) + ' should be:</span>' + ch.map(function(o, i){ return '<button type="button" data-o="' + i + '" aria-pressed="' + !!o.on + '">' + esc(o.label) + '</button>'; }).join("");
      chooseEl.querySelectorAll("button").forEach(function(b){ b.onclick = function(){ var o = ch[+b.dataset.o], l = S.lines[S.cur]; for (var k in o.set) l[k] = o.set[k]; sfx("flip"); choosing = false; paint(); }; });
    }
    function listing(raw){   // the read-only view used while a typed program runs
      src.innerHTML = raw.map(function(r, i){ return '<span class="cc-line ro" data-i="' + i + '"><span class="ic" aria-hidden="true">' + (i + 1) + '</span>' + (esc(r) || " ") + '</span>'; }).join("");
    }
    /* the map is sticky on phones, so a line can hide under it: scroll the page until el shows just below the map */
    function reveal(el){
      if (!el) return; var sb = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), stuck = getComputedStyle(stage).position === "sticky";
      var top = stuck ? Math.max(0, sb.bottom) + 8 : 8, bottom = innerHeight - 8;
      if (r.top < top || r.bottom > bottom){ var dy = r.top < top ? r.top - top : Math.min(r.bottom - bottom, r.top - top); window.scrollBy(0, dy); }
    }
    function light(ln, cls){ src.querySelectorAll(".cc-line").forEach(function(s){ var on = +s.dataset.i === ln; s.classList.toggle("now", on && !cls); s.classList.toggle("bad", on && cls === "bad"); if (on){ if (src.scrollHeight > src.clientHeight) src.scrollTop = Math.max(0, s.offsetTop - src.clientHeight / 2); if (running) reveal(s); } }); }
    function add(l){
      if (lvl.max && S.lines.length >= lvl.max){ sfx("no"); note("The chick can only remember " + lvl.max + " lines here. " + (lvl.ch < 2 ? "That’s more steps than the road needs. Count the squares again." : "Is there a shorter way to say the same thing?")); return; }
      if (CC.ed.insert(S, l)) sfx("flip"); else sfx("no");
    }
    code.addEventListener("click", function(e){
      var ln = e.target.closest(".cc-line"), b = e.target.closest("button[data-c]"), c = b && b.dataset.c;
      if (c === "slow"){ var s0 = ICA.load(); s0.labs = s0.labs || {}; s0.labs.chickSlow = !s0.labs.chickSlow; ICA.save(); slowB.setAttribute("aria-pressed", String(!!s0.labs.chickSlow)); sfx("tap"); return; }
      if (c === "what") return what();
      if (running){   /* while stepping: Step runs the next line, Run plays the rest. A tap during an animation counts too. */
        if (c === "step" && stepping){ sfx("tap"); if (stepGo){ var f = stepGo; stepGo = null; f(); } else stepQ = true; }
        else if (c === "run" && stepping){ stepping = false; stepLabels(); if (stepGo){ var f2 = stepGo; stepGo = null; f2(); } }
        return; }
      if (look && ln) return;
      if (look && (c === "step" || c === "run") && performance.now() - askedAt < 900) return;   /* a late tap must not wipe the question */
      if (ln && !typed){ sel(+ln.dataset.i); choosing = false; capt(""); sfx("tap"); paint(); return; }
      if (!b) return;
      if (c !== "run" && c !== "step") capt("");
      if (c === "run") return go(false);
      if (c === "step") return go(true);
      if (c === "hint") return hint();
      if (c === "reset"){ sfx("tap"); choosing = false; if (typed){ ta.value = lvl.start || ""; } else { S.lines = CC.fromText(lvl.start, lvl.lock, lvl.open); sel(lvl.caret != null ? lvl.caret : S.lines.length - 1); } setMap(0); begin(); paint(); return; }
      if (typed) return;
      if (c !== "chg") choosing = false;
      if (WORD[c]) add({k:"move", d:c});
      else if (c === "for") add({k:"for", n:lvl.n0 || 2});
      else if (c === "if" || c === "while"){ var q = ((lvl.conds || {})[c] || [["path_up"]])[0]; add({k:c, c:q[0], not:!!q[1]}); }
      else if (c === "else") add({k:"else"});
      else if (c === "def") add({k:"def", name:lvl.fn});
      else if (c === "call") add({k:"call", name:lvl.fn});
      else if (c === "set0") add({k:"set", v:lvl.v, e:0});
      else if (c === "inc") add({k:"set", v:lvl.v, e:{a:lvl.v, op:"+", b:1}});
      else if (c === "pick") add({k:"pick"});
      else if (c === "say") add({k:"say", e:lvl.v});
      else if (c === "chg"){ if (CC.ed.choices(S, lvl)){ choosing = !choosing; sfx("tap"); } else { sfx("no"); note(S.lines[S.cur] && S.lines[S.cur].lock ? "That line is fixed. Tap the line you want to change first." : "Tap a line with a number, a direction or a question in it, then ✎ change."); } }
      else if (c === "out"){ if (CC.ed.out(S)) sfx("tap"); else sfx("no"); }
      else if (c === "del"){ if (CC.ed.remove(S)){ sfx("tap"); if (lvl.closed) sel(S.cur); } else { sfx("no"); if (lvl.closed) sel(S.cur); if (S.lines[S.cur] && S.lines[S.cur].lock) note("That line is fixed for this level. The other lines are yours to change."); } }
      paint();
    });
    if (typed){
      ta.value = lvl.start || "";
      var keys = host.querySelector(".cc-keys");
      keys.innerHTML = (lvl.keys || ["chick.", "up()", "down()", "left()", "right()", "␣␣␣␣", ":"]).map(function(k){ return '<button type="button" data-k="' + esc(k) + '"' + (k === "␣␣␣␣" ? ' aria-label="Four spaces"' : "") + '>' + esc(k) + '</button>'; }).join("") +
        '<button type="button" data-k="⇤" aria-label="Remove four spaces from the start of this line">⇤</button><button type="button" data-k="\n" aria-label="New line">⏎</button>';
      keys.addEventListener("click", function(e){ var b = e.target.closest("button"); if (!b || running) return; var k = b.dataset.k === "␣␣␣␣" ? "    " : b.dataset.k, a = ta.selectionStart, z = ta.selectionEnd;
        var lineStart = ta.value.lastIndexOf("\n", a - 1) + 1;
        if (k === "⇤"){ var lead = /^ */.exec(ta.value.slice(lineStart))[0].length, cut = Math.min(4, lead); if (cut){ ta.value = ta.value.slice(0, lineStart) + ta.value.slice(lineStart + cut); a = Math.max(lineStart, a - cut); } ta.focus(); ta.selectionStart = ta.selectionEnd = a; sfx(cut ? "flip" : "no"); return; }
        if (k === "\n"){ var cur = ta.value.slice(lineStart, a), keep = /^ */.exec(cur)[0]; k = "\n" + keep + (/:\s*$/.test(cur) ? "    " : ""); }
        ta.value = ta.value.slice(0, a) + k + ta.value.slice(z); ta.focus(); ta.selectionStart = ta.selectionEnd = a + k.length; sfx("flip"); });
      ta.addEventListener("keydown", function(e){
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey)){ e.preventDefault(); return go(false); }
        var a = ta.selectionStart, before = ta.value.slice(ta.value.lastIndexOf("\n", a - 1) + 1, a);
        if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey && /^ *$/.test(before) && ta.value.trim()){ e.preventDefault(); ta.value = ta.value.slice(0, a) + "    " + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = a + 4; }
      });
    }

    /* what each line just did, in words (shown in Mugi's box as the program runs) */
    var byLn = {};
    function caption(e){
      var l = byLn[e.ln], n = "Line " + (e.ln + 1) + ": ";
      if (e.t === "move") return n + "one step " + WORD[e.d] + ".";
      if (e.t === "bonk") return n + "bonk!";
      if (e.t === "head" && e.of) return n + "the loop starts round " + e.k + " of " + e.of + ".";
      if (e.t === "head" && l && l.k === "else") return n + "else. The answer was no, so the lines under else run.";
      if (e.t === "head") return n + "range(0) means zero rounds, so the lines inside are skipped.";
      if (e.t === "test"){
        if (e.cmp) return n + "is " + exprText(l.cmp) + "? " + (e.v ? "True" : "False") + (e.k === "while" ? (e.v ? ", so the loop runs again." : ", so the loop stops.") : (e.v ? ", so the lines inside the if run." : e.other ? ", so Python jumps to else." : ", so the lines inside the if are skipped."));
        var q = (CONDQ[l.c] || ["?", "?"])[l.not ? 1 : 0];
        if (e.k === "while") return n + q + " " + (e.v ? "Yes, so the lines inside the loop run" + (e.first ? "." : " again.") : "No, so the loop stops and Python goes on to the next line.");
        return n + q + " " + (e.v ? "Yes, so the lines inside the if run." : e.other ? "No, so Python skips the if lines and runs the else lines." : "No, so Python skips the lines inside the if.");
      }
      if (e.t === "def") return n + "def " + e.name + "() teaches the chick a new word. Nothing moves yet: Python just remembers the lines inside.";
      if (e.t === "call") return n + e.name + "() runs the lines inside def " + e.name + "(), then comes back here.";
      if (e.t === "set"){
        var nv = typeof e.val === "string" ? "“" + e.val + "”" : e.val, ex = l && l.e;
        if (ex && typeof ex === "object" && !("str" in ex)) return n + "Python works out " + exprText(ex) + " first: " + [ex.a, ex.b].map(function(x){ return typeof x === "number" ? x : (x in vals ? vals[x] : x); }).join(" " + ex.op + " ") + " is " + e.val + ". So " + e.v + " is now " + nv + ".";
        return n + e.v + " is now " + nv + ".";
      }
      if (e.t === "pick") return n + (e.ok ? "picked up a grain." : "there is nothing to pick up here.");
      var shown = typeof e.val === "string" ? "“" + e.val + "”" : String(e.val);
      if (e.t === "say") return n + "the chick says " + shown + (/[.!?]$/.test(String(e.val)) ? "" : ".");
      if (e.t === "print") return n + "print() shows " + shown + " in the black box.";
      return n;
    }

    /* running */
    function wait(ms){ return new Promise(function(r){ setTimeout(r, ms * (RM ? .6 : 1)); }); }
    function slide(dx, dy){
      var D = 300 * speedF();
      if (RM){ pos.x += dx; pos.y += dy; return wait(D); }
      return new Promise(function(res){ var a = performance.now(); (function f(n){ if (me !== alive) return; var k = Math.min(1, (n - a) / D); pos.dx = dx * T * k; pos.dy = dy * T * k; if (k < 1) requestAnimationFrame(f); else { pos.x += dx; pos.y += dy; pos.dx = pos.dy = 0; res(); } })(a); });
    }
    function bump(dx, dy){
      pose = "bonk"; sfx("no"); if (RM) return wait(250);
      return new Promise(function(res){ var a = performance.now(); (function f(n){ if (me !== alive) return; var k = (n - a) / 220; pos.dx = dx * 5 * Math.sin(Math.min(1, k) * Math.PI); pos.dy = dy * 5 * Math.sin(Math.min(1, k) * Math.PI); if (k < 1) requestAnimationFrame(f); else { pos.dx = pos.dy = 0; res(); } })(a); });
    }
    function stepLabels(){ var sb = pad.querySelector(".cc-stepb"), rb = pad.querySelector(".pi-run"), again = look && askedAt && !running; if (sb) sb.textContent = running && stepping ? "▷ Next line" : again ? "▷ Watch again" : "▷ Step"; if (rb) rb.textContent = running && stepping ? "▶ Run the rest" : again ? "▶ Run again" : "▶ Run"; pad.classList.toggle("stepping", running && stepping); }
    function hold(){ if (!stepping || me !== alive) return wait(260 * speedF()); if (stepQ){ stepQ = false; return Promise.resolve(); } return new Promise(function(r){ stepGo = r; }); }
    var vals = {};
    function showVars(){ var ks = Object.keys(vals); varsEl.hidden = !ks.length; varsEl.innerHTML = ks.map(function(k){ return '<span>' + esc(k) + ' = <b>' + esc(String(vals[k])) + '</b></span>'; }).join(""); }
    function play(r){   // animate one finished run, event by event
      var i = 0, f = speedF();
      return (function next(){
        if (me !== alive) return new Promise(function(){});
        if (i >= r.ev.length) return Promise.resolve();
        var e = r.ev[i++], c = caption(e); light(e.ln); capt(c); sr.textContent = c;
        var act;
        if (e.t === "move"){ sfx("tick"); var d = DIRS[e.d]; act = slide(d[0], d[1]); }
        else if (e.t === "bonk"){ var d2 = DIRS[e.d]; light(e.ln, "bad"); return bump(d2[0], d2[1]).then(next); }
        else if (e.t === "pick"){ if (e.ok){ gone[e.x + "," + e.y] = 1; sfx("ok", 3); hopT = performance.now() + 300; } else sfx("no"); act = wait(300 * f); }
        else if (e.t === "say"){ bub.hidden = false; bub.textContent = String(e.val); sfx("ok", 6); act = wait(900 * f).then(function(){ if (!stepping) bub.hidden = true; }); }
        else if (e.t === "print"){ outEl.hidden = false; outEl.textContent += String(e.val) + "\n"; sfx("ok", 4); act = wait(500 * f); }
        else if (e.t === "set"){ vals[e.v] = e.val; showVars(); varsEl.classList.remove("flash"); void varsEl.offsetWidth; varsEl.classList.add("flash"); act = wait(450 * f); }
        else if (e.t === "test"){ bub.hidden = false; bub.textContent = e.cmp ? (e.v ? "True" : "False") : (e.v ? "yes" : "no"); act = wait(900 * f).then(function(){ if (!stepping) bub.hidden = true; }); }
        else act = wait(320 * f);
        return act.then(hold).then(function(){ bub.hidden = true; return next(); });
      })();
    }
    function program(){   // -> {ls, raw, t} or {bad}
      var ls, raw = null, bad = null;
      if (typed){
        var rd = CC.read(ta.value); raw = ta.value.replace(/\r/g, "").split("\n");
        if (rd.err) bad = rd.err; else { ls = rd.lines; if (!ls.length) bad = {ln:0, msg:"There is no code yet. Type your first line, for example chick.right()"}; else if (lvl.max && ls.length > lvl.max) bad = {ln:ls[lvl.max].ln, msg:"That works out to " + ls.length + " lines, and the chick can only remember " + lvl.max + " here. " + (lvl.ch < 2 ? "Count the squares again: one line for each step." : "A loop can say the same thing in fewer lines.")}; }
      } else { ls = S.lines; ls.forEach(function(l, i){ l.ln = i; }); if (!ls.length) return {empty:true}; }
      var t = bad ? null : CC.tree(ls); if (t && t.err) bad = t.err;
      return {ls:ls, raw:raw, t:t, bad:bad};
    }
    function go(step){
      if (running || pending) return;
      var p = program();
      if (p.empty){ sfx("no"); note("Add a line first, then press ▶ Run."); return; }
      if (p.bad){ var bad = p.bad; sfx("no"); note("Line " + (bad.ln + 1) + ": " + bad.msg, "mugi", "think"); if (!typed){ paint(); light(bad.ln, "bad"); } else { var off = 0; for (var k = 0; k < bad.ln; k++) off += p.raw[k].length + 1; try { ta.focus(); ta.setSelectionRange(off, off + p.raw[bad.ln].length); } catch(x){} } sr.textContent = text.textContent; return; }
      var t = p.t; byLn = {}; p.ls.forEach(function(l){ byLn[l.ln] = l; });
      running = true; stepping = !!step; choosing = false; chooser(); stepLabels(); code.classList.add("busy"); bub.hidden = true; dots = null; tip.textContent = ""; vals = {}; showVars(); outEl.textContent = ""; outEl.hidden = true;
      if (typed){ listing(p.raw); ta.hidden = true; src.hidden = false; } else { var c0 = S.cur; S.cur = -2; paint(); S.cur = c0; }
      var top = stage.getBoundingClientRect().top; if (top > innerHeight * .45) try { window.scrollTo({top: window.scrollY + top - 56, behavior: RM ? "auto" : "smooth"}); } catch(x){}
      capt(stepping ? "Tap ▷ Next line to run the first line." : ""); note(stepping ? "Tap ▷ Next line to run one line at a time. Under the map, I say what each line did." : lvl.maps.length > 1 ? "Running on Path A..." : "Running...", "mugi", "tip");
      var m = 0;
      (function one(){
        setMap(m); vals = {}; showVars(); var r = CC.run(t.body, lvl.maps[m], lvl.task);
        wait(m ? 500 : 200).then(function(){ return play(r); }).then(function(){
          if (r.res !== "win" && !look) return fail(r, m);
          if (r.res !== "win") return finished(p.ls.length);   /* a watch or guess program may stop early on purpose */
          pose = "wings"; hopT = performance.now() + 300; sfx(m < lvl.maps.length - 1 ? "ok" : "clear");
          if (m < lvl.maps.length - 1){ m++; return wait(900).then(function(){ capt("It worked on Path " + "ABC"[m - 1] + "! Now the same code on Path " + "ABC"[m] + "..."); note(cap.textContent); return wait(stepping ? 400 : 700); }).then(one); }
          finished(p.ls.length);
        });
      })();
    }
    function done(){ running = false; stepping = false; stepGo = null; stepQ = false; stepLabels(); code.classList.remove("busy"); light(-9); if (typed){ ta.hidden = false; src.hidden = true; } else if (!look){ sel(S.lines.length - 1); paint(); } else paint(); }
    function fail(r, m){
      var ex = CC.explain(r, lvl, m); bonks++; bub.hidden = false; bub.textContent = ex.bubble; if (r.ln != null) light(r.ln, "bad");
      wait(1100).then(function(){
        if (me !== alive) return; bub.hidden = true; var bad = r.ln; done(); if (!typed && !look && bad != null){ sel(bad); paint(); }
        pos = {x:world.start.x, y:world.start.y, dx:0, dy:0}; pose = "chick"; gone = {};
        /* the short part goes under the map (it stays on screen); the rest goes in Mugi's box */
        var parts = ex.text.match(/[^.!?]+[.!?]+(\s|$)/g) || [ex.text], head = "", k = 0;
        while (k < parts.length && head.length < 25) head += parts[k++];
        capt(head.trim()); note((parts.slice(k).join("").trim() + " " + ex.tip).trim() + (bonks >= 2 && !hintN ? " The 💡 Hint button is there if you want it." : ""), "mugi", "think"); tip.textContent = ex.tip; sr.textContent = ex.text;
      });
    }
    /* a finished, winning run: build levels are done; watch and guess levels go on to their question */
    function finished(n){
      if (!look){ capt(""); return win(n); }
      pending = true;   /* a last tap on Step must not start the program again before the question shows */
      wait(700).then(function(){ if (me !== alive) return; askedAt = performance.now(); done(); pending = false; if (kind === "watch") ask(); else verdict(); });
    }

    /* questions (watch and guess levels) */
    function ask(){
      var q = lvl.q; showMarks = q.type === "stop"; if (mapI !== (q.map || 0)) setMap(q.map || 0); drawMarks(); describe();
      var opts = q.type === "stop" ? q.marks.map(function(m, i){ return "ABCD"[i]; }) : q.opts;
      capt("");
      noteHTML(esc(q.t) + '<span class="cc-opts" role="group" aria-label="Answers">' + opts.map(function(o){ return '<button type="button" class="pi-choice" data-a="' + esc(String(o)) + '">' + esc(String(o)) + '</button>'; }).join("") + '</span>', "think");
      text.querySelectorAll("[data-a]").forEach(function(b){ b.onclick = function(){ sfx("tap"); guess = b.dataset.a; if (kind === "predict" && !asked){ asked = true; note("You picked " + guess + ". Let’s watch!", "mugi", "hello"); pad.hidden = false; setTimeout(function(){ go(false); }, 500); } else verdict(); }; });
      asked = asked || kind === "watch";
      if (kind === "watch") try { box.scrollIntoView({block:"end", behavior: RM ? "auto" : "smooth"}); } catch(x){}
    }
    function verdict(){
      capt("");
      var right = CC.answer(lvl), ok = String(guess) === String(right), q = lvl.q;
      if (ok){ sfx("clear"); noteHTML("<b>Right! It’s " + esc(right) + ".</b> " + esc(q.why || ""), "yay"); markDone(0); }
      else { sfx("no"); noteHTML("It was <b>" + esc(right) + "</b>. " + esc(q.why || ""), "think"); markDone(0); }
      var go2 = document.createElement("span"); go2.className = "cc-go";
      go2.innerHTML = (nextL ? '<a class="pi-choice" href="#' + nextL.id + '">Next level ▶</a>' : '<a class="pi-choice" href="#">All levels ▶</a>') + '<button type="button" class="cc-again">Watch it again, one line at a time</button>';
      text.appendChild(go2); try { box.scrollIntoView({block:"end", behavior: RM ? "auto" : "smooth"}); } catch(x){}
      go2.querySelector(".cc-again").onclick = function(){ showMarks = false; drawMarks(); go(true); };
      tip.textContent = lvl.tip || ""; sr.textContent = text.textContent;
    }
    function markDone(n){ var st = store(), rec = st[lvl.id] = st[lvl.id] || {}; rec.done = 1; rec.ts = Date.now(); if (n) rec.lines = rec.lines ? Math.min(rec.lines, n) : n; ICA.save(); }
    function win(n){
      won = true; markDone(n);
      wait(600).then(function(){
        if (me !== alive) return; running = false; light(-9);
        var lines = [{t:"Cheep! Cheep!", who:"chick", pose:"happy"}].concat(lvl.win || []);
        say(lines, function(){
          who.textContent = "WHAT YOU JUST LEARNED"; face.hidden = true; nextB.hidden = true;
          text.innerHTML = esc(lvl.tip) + (lvl.links ? '<span class="cc-go">' + lvl.links.map(function(k){ return '<a class="pi-choice" href="' + esc(k.href) + '">' + esc(k.t) + ' ▶</a>'; }).join("") + '</span>' : '') + '<span class="cc-go">' + (nextL ? '<a class="pi-choice" href="#' + nextL.id + '">Next level ▶</a>' : '<a class="pi-choice" href="#">All levels ▶</a>') + '<button type="button" class="cc-again">Play this one again</button></span>';
          sr.textContent = "Level done. " + lvl.tip;
          var a = text.querySelector("a"); try { a.focus({preventScroll:true}); } catch(x){}
          text.querySelector(".cc-again").onclick = function(){ level(id); };
        });
      });
    }
    function hint(){
      sfx("tap"); var hs = lvl.hints || [];
      if (hintN < hs.length){ note(hs[hintN], "mugi", "tip"); hintN++; if (hintN >= 2 || hs.length === 1){ hintN = Math.max(hintN, 2); dots = CC.route(lvl.maps[mapI]); } }
      else if (hintN < hs.length + 1 || !lvl.sol){ hintN = Math.max(2, hs.length + 1); dots = CC.route(lvl.maps[mapI]); note("The little dots show the way" + (lvl.maps.length > 1 ? " on this path. Look at the other path too" : "") + ". Tap 💡 Hint once more if you’d like to see one answer.", "mugi", "tip"); }
      else {
        noteHTML("Do you want to see one answer? It will replace your code. You can still run it, step through it and change it.<span class=\"cc-go\"><button type=\"button\" class=\"pi-choice\" data-y>Yes, show me</button><button type=\"button\" class=\"cc-again\" data-n>Not yet</button></span>", "think");
        text.querySelector("[data-n]").onclick = function(){ sfx("tap"); begin(); };
        text.querySelector("[data-y]").onclick = function(){
          sfx("tap"); if (typed) ta.value = lvl.sol; else { S.lines = CC.fromText(lvl.sol, lvl.lock, lvl.open); sel(S.lines.length - 1); paint(); }
          note("Here is one way to write it. Tap ▷ Step to run it one line at a time and watch what each line does. The next level asks for the same idea again, so you get another go.", "mugi", "tip");
        };
      }
      var hb = host.querySelector('[data-c="hint"]'); if (hb) hb.textContent = hintN > hs.length && lvl.sol ? "💡 Show one answer" : "💡 Another hint";
    }
    /* "What is this?": the chapter's explanation, readable at any time */
    function what(){
      if (running) return; sfx("tap");
      var ls = (chap.learn || []).map(function(t){ return {t:t, who:"mugi", mood:"tip"}; });
      if (!ls.length) ls = [{t:chap.s, who:"mugi", mood:"tip"}];
      say(ls, function(){ code.hidden = false; begin(); });
    }
    host.querySelectorAll(".cc-maps button").forEach(function(b){ b.onclick = function(){ if (running) return; sfx("tap"); setMap(+b.dataset.map); }; });
    keyFn = function(e){
      if (me !== alive || running) return;
      if (!code.hidden && !typed && !look && !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName)){
        var m = {ArrowUp:"U", ArrowDown:"D", ArrowLeft:"L", ArrowRight:"R", Backspace:"del", Delete:"del"}[e.key];
        if (e.key === "Enter" && !(e.target && e.target.closest && e.target.closest("button,a"))) m = "run";
        if (m){ var b = pad.querySelector('[data-c="' + m + '"]'); if (b){ e.preventDefault(); b.click(); } }
      } else if (code.hidden && (e.key === "Enter" || e.key === " ") && !nextB.hidden && !(e.target && e.target.closest && e.target.closest("a,button:not(.pi-next)"))){ e.preventDefault(); sfx("tap"); nextLine(); }
    };
    document.addEventListener("keydown", keyFn);

    slowB.setAttribute("aria-pressed", String(speedF() > 1));
    setMap(0); fit(); paint();
    (function loop(now){ if (me !== alive) return; draw(now); raf = requestAnimationFrame(loop); })(performance.now());
    function begin(){
      code.hidden = false; tip.textContent = "";
      if (kind === "predict" && !asked){ ask(); capt("Read the program under the map, then answer Mugi’s question below it."); return; }
      note(lvl.lead || (kind === "watch" ? "Tap ▷ Step to run the program one line at a time. I’ll say what each line does." : typed ? "Type your code, then press ▶ Run. ▷ Step runs it one line at a time." : "Press ▶ Run when you’re ready, or ▷ Step to run one line at a time."), "mugi", kind === "watch" ? "hello" : "tip");
    }
    var first = LAB.levels.filter(function(l){ return l.ch === lvl.ch; })[0] === lvl, pre = (first && !CC.done(lvl.id) ? chap.intro || [] : []).concat(lvl.intro || []);
    if (pre.length) say(pre, begin); else begin();
    window.scrollTo(0, 0);
  }

  function route(){ var id = location.hash.slice(1); if (id && BY[id]) level(id); else menu(); }
  window.addEventListener("hashchange", route); route();
};
})(typeof window !== "undefined" ? window : globalThis);

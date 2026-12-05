/* IT CHICK Academy · Formula engine
   A small, careful spreadsheet formula parser and evaluator for the Formula Lab.
   Behaviour follows Microsoft Excel for everything it supports. Google Sheets and LibreOffice Calc agree on
   nearly all of it; known differences (CONCAT's two-part limit in Sheets, 0^0, the date base before March 1900,
   optional ROUND digits) are noted where they come up. Works in the browser (window.FX) and in Node (module.exports). */
(function(root){
"use strict";
var FX = {};

/* ---------- values ---------- */
function Err(code, why){ this.code = code; this.why = why || ""; }
Err.prototype.toString = function(){ return this.code; };
FX.Err = Err;
var BLANK = {blank:true};
FX.BLANK = BLANK;
function isErr(v){ return v instanceof Err; }
function isBlank(v){ return v === BLANK || v === undefined || v === null; }
function E(code, why){ return new Err(code, why); }

/* ---------- references ---------- */
function colToNum(s){ var n = 0; s = s.toUpperCase(); for (var i = 0; i < s.length; i++) n = n*26 + (s.charCodeAt(i)-64); return n; }
function numToCol(n){ var s = ""; while (n > 0){ var m = (n-1) % 26; s = String.fromCharCode(65+m) + s; n = Math.floor((n-1)/26); } return s; }
FX.colToNum = colToNum; FX.numToCol = numToCol;
FX.addr = function(c, r){ return numToCol(c) + r; };
FX.parseAddr = function(a){ var m = /^\$?([A-Za-z]{1,3})\$?(\d+)$/.exec(a); return m ? {c:colToNum(m[1]), r:+m[2]} : null; };
function refText(n){ return (n.ac?"$":"") + numToCol(n.c) + (n.ar?"$":"") + n.r; }
FX.refText = refText;

/* ---------- tokenizer ---------- */
var FUNCS = {}; // filled below
FX.FUNCS = FUNCS;
function tokenize(src, opts){
  var t = [], i = 0, s = src, sep = opts.sep;
  function push(type, v, start){ t.push({type:type, v:v, pos:start, end:i}); }
  while (i < s.length){
    var ch = s[i], st = i;
    if (/\s/.test(ch)){ i++; continue; }
    if (ch === '"'){
      var str = ""; i++;
      while (true){
        if (i >= s.length) throw syntax("A piece of text in quotes is never closed. Add the closing \".", st);
        if (s[i] === '"'){ if (s[i+1] === '"'){ str += '"'; i += 2; continue; } i++; break; }
        str += s[i++];
      }
      push("str", str, st); continue;
    }
    if (ch === "“" || ch === "”" || ch === "„" || ch === "«" || ch === "»")
      throw syntax("This formula has curly quotes (“ ”). Spreadsheets only understand straight quotes (\"). Phones and word processors often swap them in: retype the quotes, or paste from a plain-text place.", st);
    if (ch === "‘" || ch === "’") throw syntax("This formula has a curly apostrophe (’). In formulas, text goes in straight double quotes (\"like this\").", st);
    if (ch === "'") throw syntax("Text in a formula goes in double quotes (\"like this\"), not single quotes ('). Single quotes are only used around sheet names.", st);
    var dec = sep === ";" ? "[.,]" : "\\.";
    var numRe = new RegExp("^(?:\\d+(?:"+dec+"\\d*)?|"+dec+"\\d+)(?:[eE][+-]?\\d+)?");
    var m = numRe.exec(s.slice(i));
    if (m){
      var after = s.slice(i+m[0].length);
      if (/^\s*[xX\u00d7]\s*(\d|\$?[A-Za-z]{1,3}\$?\d)/.test(after)) throw syntax("To multiply, use * (an asterisk), not × or x.", i+m[0].length);
      if (/^[A-Za-z]/.test(after)) throw syntax("A number runs straight into letters here (“"+(m[0]+after).slice(0, 8)+"”). Is an operator such as * missing, or is it meant to be a cell address like B2 (letter first)?", st);
      i += m[0].length; push("num", parseFloat(m[0].replace(",", ".")), st); continue;
    }
    m = /^\$?[A-Za-z]{1,3}\$?\d+(?::\$?[A-Za-z]{1,3}\$?\d+)?(?![A-Za-z0-9_(.])/.exec(s.slice(i));
    if (m){
      i += m[0].length;
      var parts = m[0].split(":"), refs = parts.map(function(p){ var q = /^(\$?)([A-Za-z]{1,3})(\$?)(\d+)$/.exec(p); return {c:colToNum(q[2]), r:+q[4], ac:!!q[1], ar:!!q[3]}; });
      if (parts.length === 1 && s[i] === "#" && !/^#(DIV|VALUE|NAME|REF|N\/A|NUM|NULL)/i.test(s.slice(i))){ i++; refs[0].spill = true; } // B2# = the whole list that spills from B2
      push(parts.length === 2 ? "range" : "ref", refs, st); continue;
    }
    m = /^\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}(?![A-Za-z0-9_(])/.exec(s.slice(i));
    if (m && /:/.test(m[0])){ i += m[0].length; throw syntax("Whole-column ranges like "+m[0]+" work in real spreadsheets, but this lab needs exact ranges with row numbers, like B2:B9.", st); }
    m = /^[A-Za-z_][A-Za-z0-9_.]*/.exec(s.slice(i));
    if (m){
      i += m[0].length;
      var w = m[0], up = w.toUpperCase();
      if (up === "TRUE" || up === "FALSE"){ if (s[i] === "("){ i++; var j = i; while (s[j] === " ") j++; if (s[j] === ")"){ i = j+1; } else throw syntax(up+"() takes nothing inside its parentheses.", st); } push("bool", up === "TRUE", st); continue; }
      var k = i; while (s[k] === " ") k++;
      if (s[k] === "("){ i = k+1; push("fn", up, st); continue; }
      push("name", w, st); continue;
    }
    if (ch === "#"){
      m = /^#(DIV\/0!|VALUE!|NAME\?|REF!|N\/A|NUM!|NULL!)/i.exec(s.slice(i));
      if (m){ i += m[0].length; push("errlit", m[0].toUpperCase(), st); continue; }
    }
    var two = s.substr(i, 2);
    if (two === "<=" || two === ">=" || two === "<>"){ i += 2; push("op", two, st); continue; }
    if (two === "!=" ){ throw syntax("Spreadsheets write “not equal to” as <> (not !=).", st); }
    if (two === "==" ){ throw syntax("Spreadsheets compare with a single = (not ==).", st); }
    if ("+-*/^&=<>%".indexOf(ch) > -1){ i++; push("op", ch, st); continue; }
    if (ch === "(" || ch === ")"){ i++; push(ch, ch, st); continue; }
    if (ch === "," || ch === ";"){
      if (ch !== sep) {
        if (sep === "," && ch === ";") throw syntax("Use a comma (,) between the parts of a function here. (Some countries’ settings use semicolons; this lab is set to commas.)", st);
        throw syntax("Mixing , and ; confuses the formula. Use the same separator between all the parts of a function (; in this formula, since you used it elsewhere).", st);
      }
      i++; push("sep", ch, st); continue;
    }
    if (ch === ":"){ throw syntax("A colon makes a range between two cells, like B2:B9. Check both sides are cell addresses.", st); }
    if (ch === "×" || ch === "x" || ch === "X") throw syntax("To multiply, use * (an asterisk), not × or x.", st);
    if (ch === "≥" || ch === "≤" || ch === "≠") throw syntax("Spreadsheets don’t understand "+ch+". Type it as two characters: "+(ch === "≥" ? ">=" : ch === "≤" ? "<=" : "<>")+".", st);
    if (ch === "÷") throw syntax("To divide, use / (a slash), not ÷.", st);
    if (ch === "−" || ch === "–" || ch === "—") throw syntax("This minus sign is a dash character (– or −). Type the plain hyphen-minus key (-).", st);
    if (ch === "[" || ch === "]" || ch === "{" || ch === "}") throw syntax("Formulas group things with parentheses ( ), not square brackets [ ] or curly braces { }.", st);
    if (ch === "!") throw syntax("This lab works on one sheet, so you don’t need sheet names with ! here.", st);
    throw syntax("The character “"+ch+"” doesn’t belong in a formula.", st);
  }
  return t;
}
function syntax(msg, pos){ var e = new Error(msg); e.fx = true; e.pos = pos; return e; }

/* ---------- parser (Excel precedence) ----------
   lowest → highest: comparison (= <> < > <= >=) · & · + - · * / · ^ · % · unary - + · range */
function parse(src, opts){
  opts = opts || {};
  var s = String(src);
  var hasEq = /^\s*=/.test(s);
  var body = s.replace(/^\s*=/, "");
  if (/^\s*$/.test(body)) throw syntax(hasEq ? "There’s nothing after the = yet." : "Type a formula, starting with =.", 0);
  var sep = opts.sep || (detectSemicolon(body) ? ";" : ",");
  var toks = tokenize(body, {sep:sep}), p = 0;
  function peek(){ return toks[p]; }
  function next(){ return toks[p++]; }
  function isOp(t, ops){ return t && t.type === "op" && ops.indexOf(t.v) > -1; }
  function cmp(){ var l = cat(); while (isOp(peek(), ["=","<>","<",">","<=",">="])){ var o = next().v; l = {k:"bin", op:o, l:l, r:cat()}; } return l; }
  function cat(){ var l = add(); while (isOp(peek(), ["&"])){ next(); l = {k:"bin", op:"&", l:l, r:add()}; } return l; }
  function add(){ var l = mul(); while (isOp(peek(), ["+","-"])){ var o = next().v; l = {k:"bin", op:o, l:l, r:mul()}; } return l; }
  function mul(){ var l = pow(); while (isOp(peek(), ["*","/"])){ var o = next().v; l = {k:"bin", op:o, l:l, r:pow()}; } return l; }
  function pow(){ var l = pct(); while (isOp(peek(), ["^"])){ next(); l = {k:"bin", op:"^", l:l, r:pct()}; } return l; }
  function pct(){ var x = un(); while (isOp(peek(), ["%"])){ next(); x = {k:"pct", x:x}; } return x; }
  function un(){ if (isOp(peek(), ["-","+"])){ var o = next().v; return {k:"un", op:o, x:un()}; } return prim(); }
  function prim(){
    var t = next();
    if (!t) throw syntax("The formula ends too soon. Something is missing at the end (a value, a cell, or a closing parenthesis ).", body.length);
    if (t.type === "num") return {k:"num", v:t.v};
    if (t.type === "str") return {k:"str", v:t.v};
    if (t.type === "bool") return {k:"bool", v:t.v};
    if (t.type === "errlit") return {k:"errlit", v:t.v};
    if (t.type === "ref"){ var r = t.v[0], rn = {k:"ref", c:r.c, r:r.r, ac:r.ac, ar:r.ar, pos:t.pos, end:t.end}; if (r.spill) rn.spill = true; return rn; }
    if (t.type === "range"){ return {k:"range", a:t.v[0], b:t.v[1], pos:t.pos, end:t.end}; }
    if (t.type === "name") return {k:"name", v:t.v, pos:t.pos};
    if (t.type === "("){ var x = cmp(); var c = next(); if (!c || c.type !== ")") throw syntax(c ? "Something unexpected after a part in parentheses: check for a missing operator like + or *." : "A parenthesis ( is opened but never closed. Add ).", c ? c.pos : body.length); return {k:"paren", x:x}; }
    if (t.type === "fn"){
      var args = [];
      if (peek() && peek().type === ")"){ next(); return {k:"fn", name:t.v, args:args, pos:t.pos}; }
      while (true){
        if (peek() && (peek().type === "sep" || peek().type === ")")) args.push({k:"missing"});
        else args.push(cmp());
        var q = next();
        if (!q) throw syntax(t.v+"( is opened but never closed. Add ) at the end.", body.length);
        if (q.type === ")") break;
        if (q.type !== "sep"){
          var la = args[args.length - 1];
          if (la && la.k === "name" && (q.type === "name" || q.type === "fn")) throw syntax("“"+la.v+" "+q.v+"” looks like words. Text inside a formula must be in straight double quotes, including any spaces, like \""+la.v+" "+(q.type === "name" ? q.v : q.v.toLowerCase())+"\".", la.pos);
          if (la && la.k === "str" && /^[<>=]{1,2}$/.test(la.v)) throw syntax("To join an operator to a value, use &: \""+la.v+"\"&"+(q.type === "num" ? numText(q.v) : "E2")+", or put the whole condition in quotes, like \""+la.v+"100\".", q.pos);
          if (la && la.k === "str" && (q.type === "ref" || q.type === "str")) throw syntax("Two values are side by side with nothing joining them. To join text and cells, put & between them.", q.pos);
          throw syntax("Inside "+t.v+"( ), separate the parts with "+sep+" . Something here isn’t separated, or an operator is missing.", q.pos);
        }
      }
      return {k:"fn", name:t.v, args:args, pos:t.pos};
    }
    if (t.type === ")") throw syntax("There’s a closing parenthesis ) with no matching opening (. Remove it, or add the ( where it belongs.", t.pos);
    if (t.type === "sep") throw syntax("A "+sep+" is out of place. Separators only go between the parts inside a function’s parentheses.", t.pos);
    if (t.type === "op" && /^[<>]=?$|^<>$/.test(t.v) && p > 1 && toks[p-2] && toks[p-2].type === "sep") throw syntax("A condition like "+t.v+"100 must be written as text in quotes inside the function: \""+t.v+"100\". To compare with a cell, join it with &: \""+t.v+"\"&E2.", t.pos);
    if (t.type === "op" && t.v === "=" && toks[p-2] && toks[p-2].type === "op" && /[<>]/.test(toks[p-2].v)) throw syntax("Write “greater than or equal to” as >= and “less than or equal to” as <= (the = goes second).", t.pos);
    if (t.type === "op" && t.v === ">" && toks[p-2] && toks[p-2].type === "op" && toks[p-2].v === "=") throw syntax("Write “greater than or equal to” as >= (the = goes second, not =>).", t.pos);
    if (t.type === "op") throw syntax("Two operators are next to each other, or the formula starts with one that needs something before it (“"+t.v+"”).", t.pos);
    throw syntax("Something unexpected here.", t.pos);
  }
  var ast = cmp();
  if (p < toks.length){
    var t = toks[p];
    if (t.type === ")") throw syntax("There’s an extra closing parenthesis ). Count them: every ( needs one ).", t.pos);
    if (t.type === "sep") throw syntax("A "+sep+" is outside any function’s parentheses. Is a ) closed too early?", t.pos);
    throw syntax("Two values are next to each other with nothing joining them. Is an operator (+ - * / &) missing?", t.pos);
  }
  return {ast:ast, hasEq:hasEq, sep:sep};
}
function detectSemicolon(b){ var inq = false; for (var i = 0; i < b.length; i++){ if (b[i] === '"') inq = !inq; else if (!inq && b[i] === ";") return true; } return false; }
FX.parse = parse;

/* ---------- printing (used for fill-down display) ---------- */
function print(n, sep){
  sep = sep || ",";
  switch (n.k){
    case "num": return numText(n.v);
    case "str": return '"' + n.v.replace(/"/g, '""') + '"';
    case "bool": return n.v ? "TRUE" : "FALSE";
    case "errlit": return n.v;
    case "ref": return refText(n) + (n.spill ? "#" : "");
    case "range": return refText(n.a) + ":" + refText(n.b);
    case "name": return n.v;
    case "paren": return "(" + print(n.x, sep) + ")";
    case "un": return n.op + print(n.x, sep);
    case "pct": return print(n.x, sep) + "%";
    case "bin": return print(n.l, sep) + n.op + print(n.r, sep);
    case "fn": return n.name + "(" + n.args.map(function(a){ return print(a, sep); }).join(sep) + ")";
    case "missing": return "";
  }
  return "";
}
FX.print = function(ast, sep){ return "=" + print(ast, sep); };

/* ---------- fill (copy) a formula: shift relative references ---------- */
function shift(n, dr, dc){
  var o = {}; for (var k in n) o[k] = n[k];
  if (n.k === "ref"){ o.r = n.ar ? n.r : n.r + dr; o.c = n.ac ? n.c : n.c + dc; return o; }
  if (n.k === "range"){ o.a = shift(Object.assign({k:"ref"}, n.a), dr, dc); o.b = shift(Object.assign({k:"ref"}, n.b), dr, dc); return o; }
  if (n.x) o.x = shift(n.x, dr, dc);
  if (n.l) o.l = shift(n.l, dr, dc);
  if (n.r && n.k === "bin") o.r = shift(n.r, dr, dc);
  if (n.args) o.args = n.args.map(function(a){ return shift(a, dr, dc); });
  return o;
}
FX.shift = shift;

/* ---------- walk helpers ---------- */
function walk(n, f){ if (!n) return; f(n); if (n.x) walk(n.x, f); if (n.k === "bin"){ walk(n.l, f); walk(n.r, f); } if (n.args) n.args.forEach(function(a){ walk(a, f); }); }
FX.walk = walk;
FX.refsIn = function(ast){ var out = []; walk(ast, function(n){ if (n.k === "ref") out.push({c1:n.c, r1:n.r, c2:n.c, r2:n.r, node:n}); if (n.k === "range") out.push({c1:Math.min(n.a.c,n.b.c), r1:Math.min(n.a.r,n.b.r), c2:Math.max(n.a.c,n.b.c), r2:Math.max(n.a.r,n.b.r), node:n}); }); return out; };
FX.funcsIn = function(ast){ var out = []; walk(ast, function(n){ if (n.k === "fn") out.push(n.name); }); return out; };

/* ---------- number formatting (General format, like a spreadsheet) ---------- */
function numText(v){
  if (!isFinite(v)) return "#NUM!";
  if (v === 0) return "0";
  var s = Number(v.toPrecision(15)).toString();
  if (/e/.test(s)){ var a = Math.abs(v); if (a >= 1e-9 && a < 1e15) s = Number(v.toPrecision(15)).toFixed(20).replace(/0+$/, "").replace(/\.$/, ""); }
  return s;
}
FX.numText = numText;
FX.display = function(v, fmt){
  if (isErr(v)) return /^#(ARGS|CIRC|SYNTAX|ERROR|LAB)$/.test(v.code) ? "⚠" : v.code;
  if (isBlank(v)) return "";
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "number"){
    if (fmt === "date") return serialToISO(v);
    if (fmt === "money") return (v < 0 ? "-" : "") + Math.abs(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    if (fmt === "pct") return numText(Math.round(v*10000)/100) + "%";
    var s = numText(v);
    if (s.replace(/[-.]/g, "").length > 11){ var a = Math.abs(v); s = a >= 1e11 || a < 1e-4 ? v.toExponential(5).replace(/\.?0+e/, "e") : Number(v.toPrecision(10)).toString(); }
    return s;
  }
  return String(v);
};
/* dates (Excel's 1900 system): serial 1 = 1900-01-01, serial 60 = the fake 29 Feb 1900 Excel keeps for Lotus 1-2-3
   compatibility, serial 61 = 1900-03-01. Google Sheets and LibreOffice count from 30 Dec 1899 = 0 instead, so they
   agree with Excel from 1 March 1900 on. */
function serialToISO(n){ var d = Math.floor(n); if (d < 1) return "date " + d; if (d === 60) return "1900-02-29"; var t = Date.UTC(1899, 11, d < 60 ? 31 : 30) + d*86400000, x = new Date(t); return x.getUTCFullYear()+"-"+pad(x.getUTCMonth()+1)+"-"+pad(x.getUTCDate()); }
function pad(n){ return (n < 10 ? "0" : "") + n; }
FX.isoToSerial = function(s){ var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s); return m ? Math.round((Date.UTC(+m[1], +m[2]-1, +m[3]) - Date.UTC(1899, 11, 30))/86400000) : null; };
FX.serialToISO = serialToISO;

/* ---------- rounding the way spreadsheets do (half away from zero, decimal-safe) ---------- */
function roundTo(x, d, mode){
  if (!isFinite(x)) return x;
  d = Math.trunc(d);
  var sign = x < 0 ? -1 : 1, a = Math.abs(x);
  var p = Number(a.toPrecision(15));
  function sh(v, k){ var s = String(v).split("e"); return Number(s[0] + "e" + ((s[1] ? +s[1] : 0) + k)); }
  var y = sh(p, d);
  var r = mode === "up" ? Math.ceil(Number(y.toPrecision(15))) : mode === "down" ? Math.floor(Number(y.toPrecision(15))) : Math.round(y);
  return sign * sh(r, -d) || 0;
}
FX.roundTo = roundTo;

/* ---------- coercion ---------- */
function toNum(v){
  if (isErr(v)) return v;
  if (isBlank(v)) return 0;
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  var s = String(v).trim();
  if (s === "") return E("#VALUE!", "An empty piece of text (\"\") can’t be used as a number.");
  var pc = /%$/.test(s); if (pc) s = s.slice(0, -1);
  if (/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return parseFloat(s) / (pc ? 100 : 1);
  return E("#VALUE!", "“"+v+"” is text, and text can’t be used in arithmetic.");
}
function toText(v){
  if (isErr(v)) return v;
  if (isBlank(v)) return "";
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "number") return numText(v);
  return String(v);
}
function toBool(v){
  if (isErr(v)) return v;
  if (isBlank(v)) return false;
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return v !== 0;
  var u = String(v).toUpperCase();
  if (u === "TRUE") return true; if (u === "FALSE") return false;
  return E("#VALUE!", "“"+v+"” is text, so it can’t be read as TRUE or FALSE.");
}
FX.toNum = toNum; FX.toText = toText;
function typeRank(v){ return typeof v === "number" ? 1 : typeof v === "string" ? 2 : typeof v === "boolean" ? 3 : 0; }
function compare(a, b){ // returns -1, 0, 1 the way spreadsheets compare
  if (isBlank(a)) a = typeof b === "string" ? "" : typeof b === "boolean" ? false : 0;
  if (isBlank(b)) b = typeof a === "string" ? "" : typeof a === "boolean" ? false : 0;
  var ra = typeRank(a), rb = typeRank(b);
  if (ra !== rb) return ra < rb ? -1 : 1;
  if (typeof a === "string"){ var x = a.toLowerCase(), y = b.toLowerCase(); return x < y ? -1 : x > y ? 1 : 0; }
  if (typeof a === "boolean"){ return a === b ? 0 : a ? 1 : -1; }
  var d = a - b; if (Math.abs(d) <= 1e-12 * Math.max(Math.abs(a), Math.abs(b))) return 0;
  return d < 0 ? -1 : 1;
}
FX.compare = compare;

/* ---------- evaluation ---------- */
function Range(sheet, c1, r1, c2, r2){ this.sheet = sheet; this.c1 = c1; this.r1 = r1; this.c2 = c2; this.r2 = r2; }
Range.prototype.rows = function(){ return this.r2 - this.r1 + 1; };
Range.prototype.cols = function(){ return this.c2 - this.c1 + 1; };
Range.prototype.at = function(i, j){ return this.sheet.get(this.c1 + j, this.r1 + i); };
Range.prototype.values = function(){ var out = []; for (var i = 0; i < this.rows(); i++) for (var j = 0; j < this.cols(); j++) out.push(this.at(i, j)); return out; };
Range.prototype.text = function(){ return numToCol(this.c1)+this.r1+":"+numToCol(this.c2)+this.r2; };
FX.Range = Range;
/* Arr: a list of values made by a function (FILTER, UNIQUE, SORT…), not cells on the sheet. It acts like a Range
   for the functions that read it. As a cell's result it "spills" into the cells below and to the right (Excel 365,
   Google Sheets and LibreOffice 24.8+ all do this). */
function Arr(data){ this.data = data; this.sheet = null; this.c1 = 1; this.r1 = 1; this.c2 = data[0].length; this.r2 = data.length; }
Arr.prototype = Object.create(Range.prototype);
Arr.prototype.constructor = Arr;
Arr.prototype.at = function(i, j){ return this.data[i][j]; };
Arr.prototype.text = function(){ return "the list"; };
FX.Arr = Arr;
function grid(v){ if (v instanceof Arr) return v.data; if (v instanceof Range){ var g = []; for (var i = 0; i < v.rows(); i++){ var row = []; for (var j = 0; j < v.cols(); j++) row.push(v.at(i, j)); g.push(row); } return g; } return [[v]]; }
function transpose(g){ return g[0].map(function(_, j){ return g.map(function(row){ return row[j]; }); }); }
var ARRAY_FNS = {FILTER:1, UNIQUE:1, SORT:1, SPLIT:1, TEXTSPLIT:1, SEQUENCE:1};

/* Sheet: cells keyed "A1" → {v:value} or {f:formulaText, ast} ; fmt per cell optional */
/* oneCell: true in challenge sheets, where each target cell must give one value (a list there gets a plain #VALUE!
   message instead of spilling into cells the learner can't see) */
function Sheet(cells){ this.cells = cells || {}; this.cache = {}; this.visiting = {}; this.spills = {}; this.anchors = null; this.maxCol = 26; this.maxRow = 999; this.oneCell = false; this.circ = false; }
function emptyCell(cell){ return !cell || (cell.ast === undefined && cell.f === undefined && (cell.v === undefined || cell.v === null || cell.v === "")); }
Sheet.prototype.get = function(c, r){
  if (c < 1 || r < 1) return E("#REF!", "This reference points off the edge of the sheet (above row 1 or left of column A). That usually happens when a formula is copied and a reference moves too far.");
  var a = numToCol(c) + r, cell = this.cells[a];
  if (emptyCell(cell)) return this.spillAt(c, r);
  if (cell.ast === undefined && cell.f === undefined) return cell.v;
  if (a in this.cache) return this.cache[a];
  if (this.visiting[a]){ this.circ = true; return E("#CIRC", "Circular reference: this formula depends on its own cell (directly or through other cells), so it can never finish calculating."); }
  this.visiting[a] = true;
  var v;
  try { var ast = cell.ast || parse(cell.f).ast; v = evaluate(ast, this);
    if (v instanceof Range && !multi(v)) v = v.at(0, 0);
    else if (v instanceof Range && this.oneCell) v = v instanceof Arr ? E("#VALUE!", oneCellWhy(v)) : E("#VALUE!", "This formula gives a whole range, but a cell can only show one value. Wrap the range in a function such as SUM( ).");
    else if (v instanceof Range) v = this.spill(a, c, r, v instanceof Arr ? v : new Arr(grid(v))); /* =B2:B6 spills a copy of the range, as in Excel 365 */
    if (isBlank(v)) v = 0; }
  catch (e){ v = E("#ERROR", e.message); }
  delete this.visiting[a];
  this.cache[a] = v;
  return v;
};
function oneCellWhy(v){ var n = v.rows() * v.cols(); return "This makes a list of "+n+" values; this cell can show only one. Wrap it in SUM or another function that turns a list into one value, or try it on the Practice sheet, where a list fills the cells below."; }
/* can this part give a list? (a range, B2#, a list function, or maths, IF or a one-value function applied to one of those) */
function mayArray(n){
  switch (n.k){
    case "range": return true;
    case "ref": return !!n.spill;
    case "paren": case "un": case "pct": return mayArray(n.x);
    case "bin": return mayArray(n.l) || mayArray(n.r);
    case "fn": var f = FUNCS[n.name]; if (ARRAY_FNS[n.name]) return true; if (f && (f.lift || /^(IF|IFS|IFERROR|IFNA)$/.test(n.name))) return n.args.some(mayArray); return false;
  }
  return false;
}
FX.mayArray = mayArray;
/* formula cells that may spill a list, in reading order: top to bottom, then left to right */
Sheet.prototype.anchorList = function(){
  if (this.anchors) return this.anchors;
  var out = [], cells = this.cells;
  if (this.oneCell) return (this.anchors = out);
  Object.keys(cells).forEach(function(a){
    var cell = cells[a], ast = cell.ast; if (!ast && cell.f === undefined) return;
    if (!ast){ try { ast = parse(cell.f).ast; } catch (e){ return; } }
    if (mayArray(ast)){ var p = FX.parseAddr(a); if (p) out.push({a:a, c:p.c, r:p.r}); }
  });
  out.sort(function(x, y){ return x.r - y.r || x.c - y.c; });
  return (this.anchors = out);
};
/* an empty cell shows a value if a list spills into it */
Sheet.prototype.spillAt = function(c, r){
  var L = this.anchorList();
  for (var k = 0; k < L.length; k++){
    var an = L[k]; if (an.c > c || an.r > r || !this.tryGet(an)) continue;
    var sp = this.spills[an.a];
    if (sp && sp.ok && c <= sp.c2 && r <= sp.r2){ var v = sp.arr.at(r - an.r, c - an.c); return isBlank(v) ? 0 : v; }
  }
  return BLANK;
};
/* work out an anchor cell while another cell is being worked out. If that runs into a cell that is still being
   worked out (a loop that exists only because of this look-ahead), forget everything it found, so no cell keeps a
   false #CIRC, and treat the anchor as "not known yet". */
Sheet.prototype.tryGet = function(an){
  if (an.a in this.cache) return true;
  if (this.visiting[an.a]) return false;
  var before = {}, k, circ0 = this.circ; for (k in this.cache) before[k] = 1;
  this.circ = false;
  this.get(an.c, an.r);
  var hit = this.circ; this.circ = circ0;
  if (!hit) return true;
  for (k in this.cache) if (!before[k]){ delete this.cache[k]; delete this.spills[k]; }
  return false;
};
function sizeText(R, C){ return C === 1 ? R + " value" + (R > 1 ? "s" : "") + " (one under the other)" : R === 1 ? C + " values (side by side)" : R + " rows and " + C + " columns"; }
Sheet.prototype.spill = function(a, c, r, arr){
  var R = arr.rows(), C = arr.cols(), c2 = c + C - 1, r2 = r + R - 1;
  if (R === 1 && C === 1){ this.spills[a] = {ok:true, c1:c, r1:r, c2:c, r2:r, arr:arr}; return arr.at(0, 0); }
  if (c2 > this.maxCol || r2 > this.maxRow){ this.spills[a] = {ok:false}; return E("#SPILL!", "This formula gives a list of "+sizeText(R, C)+". From "+a+" that runs past the edge of the sheet (column "+numToCol(this.maxCol)+", row "+this.maxRow+"), so it can’t be shown. Move the formula up or to the left, or make the list shorter."); }
  var area = a + ":" + numToCol(c2) + r2, blocked = [], self = this;
  for (var i = 0; i < R; i++) for (var j = 0; j < C; j++){ if (!i && !j) continue; var b = numToCol(c + j) + (r + i); if (!emptyCell(this.cells[b])) blocked.push(b); }
  /* two lists that would overlap: the one whose formula comes first in reading order (top to bottom, then left to
     right) wins, and the later one shows #SPILL!, whichever is worked out first */
  var lists = [];
  if (!blocked.length) this.anchorList().forEach(function(an){
    if (an.r > r || (an.r === r && an.c >= c) || an.c > c2 || !self.tryGet(an)) return;
    var sp = self.spills[an.a]; if (sp && sp.ok && !(sp.c2 < c || sp.c1 > c2 || sp.r2 < r || sp.r1 > r2)) lists.push(an.a);
  });
  if (lists.length){
    this.spills[a] = {ok:false, area:area, blocked:lists.map(function(o){ return "the list from " + o; })};
    return E("#SPILL!", "This formula gives a list of "+sizeText(R, C)+", so it needs the cells "+area+" to spill into. That would overlap the list from "+lists.join(" and from ")+", which comes first (it starts higher up, or on the same row further left), so that list keeps its cells and this one can’t be shown. Move this formula somewhere with room, and the list fills in by itself.");
  }
  if (blocked.length){
    this.spills[a] = {ok:false, area:area, blocked:blocked};
    var many = blocked.length > 1, shown = blocked.slice(0, 4).join(", ") + (blocked.length > 4 ? "…" : "");
    return E("#SPILL!", "This formula gives a list of "+sizeText(R, C)+", so it needs the cells "+area+" to spill into. "+shown+(many ? " aren’t" : " isn’t")+" empty, so the list has nowhere to go. Empty "+(many ? "those cells" : "that cell")+", or move the formula somewhere with room, and the list fills in by itself.");
  }
  this.spills[a] = {ok:true, c1:c, r1:r, c2:c2, r2:r2, arr:arr};
  return arr.at(0, 0);
};
Sheet.prototype.reset = function(){ this.cache = {}; this.visiting = {}; this.spills = {}; this.anchors = null; };
FX.Sheet = Sheet;
function spillRange(sh, c, r){
  var a = numToCol(c) + r, v = sh.get(c, r), sp = sh.spills && sh.spills[a];
  if (sp && sp.ok) return new Range(sh, sp.c1, sp.r1, sp.c2, sp.r2);
  if (isErr(v)) return v;
  return E("#REF!", a+"# means “the whole list that spills from "+a+"”, but the formula in "+a+" doesn’t spill a list. Use a range like "+a+":"+a.replace(/\d+$/, "")+(r + 5)+" instead.");
}

function evaluate(n, sh){
  switch (n.k){
    case "num": return n.v;
    case "str": return n.v;
    case "bool": return n.v;
    case "errlit": return E(n.v, "This error was typed into the formula.");
    case "missing": return BLANK;
    case "paren": return evaluate(n.x, sh);
    case "ref": return n.spill ? spillRange(sh, n.c, n.r) : sh.get(n.c, n.r);
    case "range": { var c1 = Math.min(n.a.c, n.b.c), c2 = Math.max(n.a.c, n.b.c), r1 = Math.min(n.a.r, n.b.r), r2 = Math.max(n.a.r, n.b.r); if (c1 < 1 || r1 < 1) return E("#REF!", "This range points off the edge of the sheet."); return new Range(sh, c1, r1, c2, r2); }
    case "name": return E("#NAME?", nameWhy(n.v));
    /* maths on a whole range works value by value and gives a list, as in Excel 365 and Google Sheets:
       B2:B6*2, B2:B6*C2:C6, B2:B6&" kg", B2:B6>3 */
    case "un": return lift([evaluate(n.x, sh)], function(x){ return unop(n.op, x); });
    case "pct": return lift([evaluate(n.x, sh)], pctop);
    case "bin": return lift([evaluate(n.l, sh), evaluate(n.r, sh)], function(a, b){ return binop(n.op, a, b); });
    case "fn": {
      var f = FUNCS[n.name];
      if (!f) return E("#NAME?", unknownFnWhy(n.name));
      if (n.args.length < f.min) return E("#ARGS", (f.argsWhy || n.name+" needs at least "+f.min+" part"+(f.min>1?"s":"")+" inside its parentheses") + " ("+f.sig+").");
      if (f.max !== undefined && n.args.length > f.max) return E("#ARGS", n.name+" takes at most "+f.max+" part"+(f.max>1?"s":"")+" ("+f.sig+"). Check your separators and parentheses.");
      if (f.lazy) return f.fn(n.args, sh);
      var args = n.args.map(function(a){ return evalR(a, sh); });
      if (f.lift && args.some(multi)) return zipN(args, function(){ return f.fn(Array.prototype.slice.call(arguments), sh, n); }); /* ROUND(B2:B6*1.1, 2): one result per value */
      return f.fn(args, sh, n);
    }
  }
  return E("#VALUE!");
}
FX.evaluate = evaluate;
/* inside a function's brackets a single cell reference acts as a 1-cell range (so SUM(B5) ignores text in B5, as spreadsheets do) */
function evalR(n, sh){ if (n.k === "ref" && !n.spill){ if (n.c < 1 || n.r < 1) return E("#REF!", "This reference points off the edge of the sheet."); return new Range(sh, n.c, n.r, n.c, n.r); } return evaluate(n, sh); }
function scalar(v){
  if (v instanceof Arr){
    if (v.rows() === 1 && v.cols() === 1) return v.at(0, 0);
    return E("#VALUE!", "This part gives a whole list of values, but only one value fits here. Wrap it in a function such as SUM( ) or COUNTA( ).");
  }
  if (v instanceof Range){
    if (v.rows() === 1 && v.cols() === 1) return v.at(0, 0);
    return E("#VALUE!", "A range like "+v.text()+" holds many values, but only one value fits here. Use a function such as SUM("+v.text()+"), or point to a single cell.");
  }
  return v;
}
function multi(v){ return v instanceof Range && (v.r2 > v.r1 || v.c2 > v.c1); }
function one(v){ return v instanceof Range ? v.at(0, 0) : v; }
/* f on single values; when a part is a list (or a range of several cells), f runs once per value and gives a list */
function lift(vals, f){ return vals.some(multi) ? zipN(vals, f) : f.apply(null, vals.map(one)); }
function unop(op, x){ if (isErr(x)) return x; if (op === "+") return isBlank(x) ? 0 : x; /* a leading + changes nothing, even for text (Excel, Sheets) */ var v = toNum(x); if (isErr(v)) return v; return -v; }
function pctop(y){ var w = toNum(y); if (isErr(w)) return w; return w / 100; }
/* combine parts value by value (Excel's rules): a single value, or a list one row or one column wide, is repeated
   to match the others. Lists of different lengths: the values with no partner become #N/A, as in Excel. */
function zipN(vals, f){
  var G = vals.map(grid), R = 1, C = 1, out = [], i, j, k;
  G.forEach(function(g){ R = Math.max(R, g.length); C = Math.max(C, g[0].length); });
  function pick(g, i, j){ var gi = g.length === 1 ? 0 : i, gj = g[0].length === 1 ? 0 : j; return gi < g.length && gj < g[0].length ? g[gi][gj] : E("#N/A", "Two lists of different sizes were combined, so some values have no partner and show #N/A. Make the ranges start and end on the same rows (B2:B6 with C2:C6, for example)."); }
  for (i = 0; i < R; i++){ var row = []; for (j = 0; j < C; j++){ var xs = []; for (k = 0; k < G.length; k++) xs.push(pick(G[k], i, j)); row.push(f.apply(null, xs)); } out.push(row); }
  return new Arr(out);
}
var evalArr = evaluate; /* list functions read their inputs value by value; evaluate does that for every formula now */
FX.evalArr = evalArr;
function binop(op, a, b){
  if (isErr(a)) return a; if (isErr(b)) return b;
  if (op === "&"){ return toText(a) + toText(b); }
  if (["=","<>","<",">","<=",">="].indexOf(op) > -1){
    var c = compare(a, b);
    return op === "=" ? c === 0 : op === "<>" ? c !== 0 : op === "<" ? c < 0 : op === ">" ? c > 0 : op === "<=" ? c <= 0 : c >= 0;
  }
  var x = toNum(a); if (isErr(x)) return x;
  var y = toNum(b); if (isErr(y)) return y;
  switch (op){
    case "+": return x + y;
    case "-": return x - y;
    case "*": return x * y;
    case "/": return y === 0 ? E("#DIV/0!", "Dividing by zero (or by an empty cell) has no answer.") : x / y;
    case "^": { if (x === 0 && y < 0) return E("#DIV/0!", "0 to a negative power means dividing by zero."); if (x === 0 && y === 0) return E("#NUM!", "0^0 has no agreed answer: Excel shows #NUM! (Google Sheets and LibreOffice give 1)."); var r = Math.pow(x, y); return isFinite(r) && !isNaN(r) ? r : E("#NUM!", "This power has no real-number answer."); }
  }
}
function nameWhy(w){
  var known = Object.keys(FUNCS), up = w.toUpperCase(), near = nearest(up, known);
  if (FUNCS[up]) return "“"+w+"” is a function name, but there are no parentheses after it. Functions always need parentheses: "+up+"( ).";
  if (/^(\$?[A-Za-z]{1,3}\$?\d+|\d+)[xX](\$?[A-Za-z]{1,3}\$?\d+|\d+)$/.test(w)) return "To multiply, use * (an asterisk), not the letter x. For example: B2*C2.";
  if (/^[A-Za-z]{1,3}\d+[A-Za-z]/.test(w) || /^[A-Za-z]{4,}\d+$/.test(w)) return "“"+w+"” isn’t a cell address. Cell addresses are a column letter (up to 3 letters) then a row number, like B7.";
  if (/^[A-Za-z]{1,2}$/.test(w)) return "“"+w+"” looks like a column letter, but on its own it isn’t a cell: a cell address needs a row number too, like "+up+"2. (If you’re telling VLOOKUP which column to bring back, give a number counted from the table’s first column: 1, 2, 3…)";
  return "“"+w+"” isn’t a cell, a function or a number. If you meant it as text, put it in straight double quotes: \""+w+"\"."+(near ? " If you meant the function "+near+", add parentheses: "+near+"( )." : "");
}
function unknownFnWhy(name){
  var near = nearest(name, Object.keys(FUNCS));
  var tail = near ? " Did you mean "+near+"?" : " Check the spelling. If it’s a real function, this lab may just not run it: each challenge can be solved with the functions it teaches.";
  var en = TRANSLATED[name];
  if (en) return "This lab uses the English function names, so it doesn’t know "+name+". In English that’s "+en+". (When Excel or LibreOffice is set to another language, function names are translated, for example SUMME for SUM in German; Google Sheets does this in some languages too.)";
  return "This lab doesn’t know a function called "+name+"."+tail;
}
var TRANSLATED = {SUMA:"SUM", SUMME:"SUM", SOMME:"SUM", SOMMA:"SUM", SOMA:"SUM", SI:"IF", WENN:"IF", SE:"IF", PROMEDIO:"AVERAGE", MOYENNE:"AVERAGE", MITTELWERT:"AVERAGE", MEDIA:"AVERAGE", "MÉDIA":"AVERAGE", CONTAR:"COUNT", ANZAHL:"COUNT", NB:"COUNT", "CONTAR.SI":"COUNTIF", "NB.SI":"COUNTIF", "CONT.SE":"COUNTIF", "CONTA.SE":"COUNTIF", "SUMAR.SI":"SUMIF", "SOMME.SI":"SUMIF", SUMMEWENN:"SUMIF", "SOMA.SE":"SUMIF", "SOMMA.SE":"SUMIF", BUSCARV:"VLOOKUP", RECHERCHEV:"VLOOKUP", SVERWEIS:"VLOOKUP", PROCV:"VLOOKUP", "CERCA.VERT":"VLOOKUP", BUSCARX:"XLOOKUP", RECHERCHEX:"XLOOKUP", XVERWEIS:"XLOOKUP", PROCX:"XLOOKUP", REDONDEAR:"ROUND", ARRONDI:"ROUND", RUNDEN:"ROUND", ARRED:"ROUND", ARROTONDA:"ROUND", SIERROR:"IFERROR", "SIERREUR":"IFERROR", WENNFEHLER:"IFERROR", "SEERRO":"IFERROR", CONCATENAR:"CONCATENATE", "SUPPRESPACE":"TRIM", ESPACIOS:"TRIM", "ARRUMAR":"TRIM"};
function nearest(w, list){ var lim = w.length <= 4 ? 1 : 2, best = null, bd = lim + 1; list.forEach(function(k){ var d = lev(w, k); if (d < bd){ bd = d; best = k; } }); return bd <= lim ? best : null; }
function lev(a, b){ var m = [], i, j; for (i = 0; i <= a.length; i++){ m[i] = [i]; } for (j = 0; j <= b.length; j++) m[0][j] = j; for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i-1][j]+1, m[i][j-1]+1, m[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return m[a.length][b.length]; }

/* ---------- function helpers ---------- */
function flat(args, opts){
  // returns {nums:[], err:Err|null, count fields} following spreadsheet rules:
  // direct arguments: numbers, booleans, numeric text are counted; ranges: only real numbers
  var nums = [], err = null;
  args.forEach(function(a){
    if (err) return;
    if (a instanceof Range){ a.values().forEach(function(v){ if (err) return; if (isErr(v)) err = v; else if (typeof v === "number") nums.push(v); }); }
    else if (isErr(a)) err = a;
    else if (isBlank(a)) { if (opts && opts.blankZero) nums.push(0); }
    else { var x = toNum(a); if (isErr(x)) err = x; else nums.push(x); }
  });
  return {nums:nums, err:err};
}
function def(name, sig, min, max, fn, lazy){ FUNCS[name] = {sig:sig, min:min, max:max, fn:fn, lazy:!!lazy}; }
function oneVal(v){ return scalar(v); }

def("SUM", "SUM(number1, [number2], …)", 1, 255, function(a){ var f = flat(a); return f.err || f.nums.reduce(function(s, x){ return s + x; }, 0); });
def("AVERAGE", "AVERAGE(number1, [number2], …)", 1, 255, function(a){ var f = flat(a); if (f.err) return f.err; if (!f.nums.length) return E("#DIV/0!", "AVERAGE found no numbers to average (empty or text-only cells), so it would divide by zero."); return f.nums.reduce(function(s, x){ return s + x; }, 0) / f.nums.length; });
def("MIN", "MIN(number1, [number2], …)", 1, 255, function(a){ var f = flat(a); return f.err || (f.nums.length ? Math.min.apply(null, f.nums) : 0); });
def("MAX", "MAX(number1, [number2], …)", 1, 255, function(a){ var f = flat(a); return f.err || (f.nums.length ? Math.max.apply(null, f.nums) : 0); });
def("MEDIAN", "MEDIAN(number1, [number2], …)", 1, 255, function(a){ var f = flat(a); if (f.err) return f.err; if (!f.nums.length) return E("#NUM!", "MEDIAN found no numbers."); var s = f.nums.slice().sort(function(x, y){ return x - y; }), m = Math.floor(s.length/2); return s.length % 2 ? s[m] : (s[m-1] + s[m]) / 2; });
def("PRODUCT", "PRODUCT(number1, [number2], …)", 1, 255, function(a){ var f = flat(a); return f.err || (f.nums.length ? f.nums.reduce(function(s, x){ return s * x; }, 1) : 0); });
def("COUNT", "COUNT(value1, [value2], …)", 1, 255, function(a){
  var n = 0;
  a.forEach(function(x){ if (x instanceof Range) x.values().forEach(function(v){ if (typeof v === "number") n++; }); else if (typeof x === "number" || typeof x === "boolean" || (typeof x === "string" && !isErr(toNum(x)))) n++; });
  return n;
});
def("COUNTA", "COUNTA(value1, [value2], …)", 1, 255, function(a){
  var n = 0;
  a.forEach(function(x){ if (x instanceof Range) x.values().forEach(function(v){ if (!isBlank(v)) n++; }); else if (!isBlank(x)) n++; });
  return n;
});
def("COUNTBLANK", "COUNTBLANK(range)", 1, 1, function(a){ if (!(a[0] instanceof Range)) return E("#VALUE!", "COUNTBLANK needs a range of cells, like B2:B9."); return a[0].values().filter(function(v){ return isBlank(v) || v === ""; }).length; });
def("ROUND", "ROUND(number, num_digits)", 2, 2, function(a){ var x = toNum(oneVal(a[0])), d = toNum(oneVal(a[1])); if (isErr(x)) return x; if (isErr(d)) return d; return roundTo(x, d); });
def("ROUNDUP", "ROUNDUP(number, num_digits)", 2, 2, function(a){ var x = toNum(oneVal(a[0])), d = toNum(oneVal(a[1])); if (isErr(x)) return x; if (isErr(d)) return d; return roundTo(x, d, "up"); });
def("ROUNDDOWN", "ROUNDDOWN(number, num_digits)", 2, 2, function(a){ var x = toNum(oneVal(a[0])), d = toNum(oneVal(a[1])); if (isErr(x)) return x; if (isErr(d)) return d; return roundTo(x, d, "down"); });
def("ABS", "ABS(number)", 1, 1, function(a){ var x = toNum(oneVal(a[0])); return isErr(x) ? x : Math.abs(x); });
function branch(args, i, sh, dflt){ return args.length <= i ? dflt : args[i].k === "missing" ? 0 : evaluate(args[i], sh); }
def("IF", "IF(logical_test, value_if_true, [value_if_false])", 2, 3, function(args, sh){
  var t0 = evaluate(args[0], sh);
  if (multi(t0)) return zipN([t0, branch(args, 1, sh, 0), branch(args, 2, sh, false)], function(t, x, y){ /* IF(B2:B6>3, "big", "small"): one answer per row */
    if (isErr(t)) return t; var b = isBlank(t) ? false : toBool(t); if (isErr(b)) return E("#VALUE!", "IF’s first part must be a test that is TRUE or FALSE, like B2>=50. "+b.why); return b ? x : y; });
  var t = scalar(t0); if (isErr(t)) return t;
  var b = toBool(t); if (isErr(b)) return E("#VALUE!", "IF’s first part must be a test that is TRUE or FALSE, like B2>=50. "+b.why);
  if (b) return args[1].k === "missing" ? 0 : evaluate(args[1], sh);
  if (args.length < 3) return false;
  return args[2].k === "missing" ? 0 : evaluate(args[2], sh);
}, true);
/* the lab's own problem codes (#ARGS, #LAB, #CIRC, #ERROR) stand for formulas a real spreadsheet wouldn't accept at all, so IFERROR mustn't hide them */
function labErr(v){ return isErr(v) && /^#(ARGS|LAB|CIRC|ERROR|SYNTAX)$/.test(v.code); }
def("IFERROR", "IFERROR(value, value_if_error)", 2, 2, function(args, sh){ var v0 = evaluate(args[0], sh); if (multi(v0)) return zipN([v0, branch(args, 1, sh, 0)], function(x, y){ return isErr(x) && !labErr(x) ? y : x; }); var v = scalar(v0); if (labErr(v)) return v; return isErr(v) ? (args[1].k === "missing" ? 0 : evaluate(args[1], sh)) : v; }, true);
def("IFNA", "IFNA(value, value_if_na)", 2, 2, function(args, sh){ var v0 = evaluate(args[0], sh); if (multi(v0)) return zipN([v0, branch(args, 1, sh, 0)], function(x, y){ return isErr(x) && x.code === "#N/A" ? y : x; }); var v = scalar(v0); return isErr(v) && v.code === "#N/A" ? (args[1].k === "missing" ? 0 : evaluate(args[1], sh)) : v; }, true);
def("IFS", "IFS(test1, value1, [test2, value2], …)", 2, 254, function(args, sh){
  if (args.length % 2) return E("#ARGS", "IFS takes pairs: a test, then the value to show if it’s TRUE. One part is missing.");
  for (var i = 0; i < args.length; i += 2){
    var t = scalar(evaluate(args[i], sh)); if (isErr(t)) return t;
    var b = toBool(t); if (isErr(b)) return E("#VALUE!", "Each test in IFS must be TRUE or FALSE, like B2>=50. "+b.why);
    if (b) return args[i+1].k === "missing" ? 0 : evaluate(args[i+1], sh);
  }
  return E("#N/A", "None of the tests in IFS was TRUE, so it has nothing to show. A last pair of TRUE, \"…\" catches everything else.");
}, true);
function logicArgs(a){ var out = [], err = null; a.forEach(function(x){ if (err) return; if (x instanceof Range) x.values().forEach(function(v){ if (isErr(v)) err = v; else if (typeof v === "boolean") out.push(v); else if (typeof v === "number") out.push(v !== 0); }); else { var b = toBool(x); if (isErr(b)) err = b; else out.push(b); } }); return {v:out, err:err}; }
def("AND", "AND(logical1, [logical2], …)", 1, 255, function(a){ var l = logicArgs(a); return l.err || (l.v.length ? l.v.every(Boolean) : E("#VALUE!", "AND found nothing TRUE or FALSE to check.")); });
def("OR", "OR(logical1, [logical2], …)", 1, 255, function(a){ var l = logicArgs(a); return l.err || (l.v.length ? l.v.some(Boolean) : E("#VALUE!", "OR found nothing TRUE or FALSE to check.")); });
def("NOT", "NOT(logical)", 1, 1, function(a){ var b = toBool(oneVal(a[0])); return isErr(b) ? b : !b; });
def("CONCAT", "CONCAT(text1, [text2], …)", 1, 255, function(a){ var s = "", err = null; a.forEach(function(x){ if (err) return; if (x instanceof Range) x.values().forEach(function(v){ if (isErr(v)) err = v; else s += toText(v); }); else { var t = toText(x); if (isErr(t)) err = t; else s += t; } }); return err || s; });
def("CONCATENATE", "CONCATENATE(text1, [text2], …)", 1, 255, function(a){ var s = "", err = null; a.forEach(function(x){ if (err) return; if (x instanceof Range && x.rows()*x.cols() > 1){ err = E("#VALUE!", "CONCATENATE joins single cells, not ranges like "+x.text()+". List the cells one by one, for example CONCATENATE(A2, \" \", B2). (CONCAT accepts a range, but adds nothing between the parts.)"); return; } var t = toText(scalar(x)); if (isErr(t)) err = t; else s += t; }); return err || s; });
def("LEN", "LEN(text)", 1, 1, function(a){ var t = toText(oneVal(a[0])); return isErr(t) ? t : t.length; });
def("UPPER", "UPPER(text)", 1, 1, function(a){ var t = toText(oneVal(a[0])); return isErr(t) ? t : t.toUpperCase(); });
def("LOWER", "LOWER(text)", 1, 1, function(a){ var t = toText(oneVal(a[0])); return isErr(t) ? t : t.toLowerCase(); });
def("TRIM", "TRIM(text)", 1, 1, function(a){ var t = toText(oneVal(a[0])); return isErr(t) ? t : t.replace(/ +/g, " ").replace(/^ | $/g, ""); });
def("LEFT", "LEFT(text, [num_chars])", 1, 2, function(a){ var t = toText(oneVal(a[0])); if (isErr(t)) return t; var n = a.length > 1 ? toNum(oneVal(a[1])) : 1; if (isErr(n)) return n; if (n < 0) return E("#VALUE!", "LEFT can’t take a negative number of characters."); return t.slice(0, Math.floor(n)); });
def("RIGHT", "RIGHT(text, [num_chars])", 1, 2, function(a){ var t = toText(oneVal(a[0])); if (isErr(t)) return t; var n = a.length > 1 ? toNum(oneVal(a[1])) : 1; if (isErr(n)) return n; if (n < 0) return E("#VALUE!", "RIGHT can’t take a negative number of characters."); n = Math.floor(n); return n === 0 ? "" : t.slice(-n); });

["ROUND","ROUNDUP","ROUNDDOWN"].forEach(function(n){ FUNCS[n].argsWhy = n+" needs two parts: the number, then how many decimal places. (Excel insists on both; Google Sheets and LibreOffice assume 0 places if you leave the second out, so giving both works everywhere.)"; });
/* criteria for COUNTIF / SUMIF / AVERAGEIF (and the *IFS versions) */
function criteria(c){
  if (isErr(c)) return function(){ return false; };
  if (typeof c === "number" || typeof c === "boolean") return function(v){ return !isBlank(v) && typeof v === typeof c && compare(v, c) === 0; };
  var s = isBlank(c) ? "" : String(c), m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(s), op = m[1] || "=", rest = m[2];
  var num = rest !== "" && !isErr(toNum(rest)) ? toNum(rest) : null;
  var upper = rest.toUpperCase(), boolv = upper === "TRUE" ? true : upper === "FALSE" ? false : null;
  if (op === "=" || op === "<>"){
    var test;
    if (rest === "") test = function(v){ return isBlank(v) || v === ""; };
    else if (num !== null) test = function(v){ return typeof v === "number" && compare(v, num) === 0; };
    else if (boolv !== null) test = function(v){ return typeof v === "boolean" && v === boolv; };
    else { var re = wild(rest); test = function(v){ return typeof v === "string" && re.test(v); }; }
    return op === "=" ? test : function(v){ return !test(v); };
  }
  if (num !== null) return function(v){ if (typeof v !== "number") return false; var k = compare(v, num); return op === "<" ? k < 0 : op === ">" ? k > 0 : op === "<=" ? k <= 0 : k >= 0; };
  return function(v){ if (typeof v !== "string") return false; var k = compare(v, rest); return op === "<" ? k < 0 : op === ">" ? k > 0 : op === "<=" ? k <= 0 : k >= 0; };
}
function wild(p){ var out = "", i; for (i = 0; i < p.length; i++){ var ch = p[i]; if (ch === "~" && i+1 < p.length){ out += esc(p[++i]); } else if (ch === "*") out += "[\\s\\S]*"; else if (ch === "?") out += "[\\s\\S]"; else out += esc(ch); } return new RegExp("^" + out + "$", "i"); }
function esc(c){ return c.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }
FX.criteria = criteria;
function needRange(x, fn, part){ return x instanceof Arr ? listNotRange(fn) : x instanceof Range ? null : E("#VALUE!", fn+"’s "+part+" must be a range of cells, like B2:B9."); }
function listNotRange(fn){ return E("#VALUE!", fn+" reads ranges of cells on the sheet, like B2:B9, not a list made by another function. (Excel won’t even accept the formula.) Put the list in cells first, then point "+fn+" at them."); }
def("COUNTIF", "COUNTIF(range, criteria)", 2, 2, function(a){ var bad = needRange(a[0], "COUNTIF", "first part"); if (bad) return bad; var cv = scalar(a[1]); if (isErr(cv)) return cv; var t = criteria(cv); return a[0].values().filter(function(v){ return !isErr(v) && t(v); }).length; });
function sumifCore(a, avg, fname){
  var bad = needRange(a[0], fname, "first part"); if (bad) return bad;
  var rng = a[0], sr = a.length > 2 && !isBlank(a[2]) ? a[2] : rng;
  if (sr instanceof Arr) return listNotRange(fname);
  if (!(sr instanceof Range)) return E("#VALUE!", fname+"’s third part must be a range of cells, like C2:C9.");
  var cv = scalar(a[1]); if (isErr(cv)) return cv;
  var t = criteria(cv), s = 0, n = 0, err = null;
  for (var i = 0; i < rng.rows(); i++) for (var j = 0; j < rng.cols(); j++){
    var v = rng.at(i, j);
    if (!isErr(v) && t(v)){ var w = sr.sheet.get(sr.c1 + j, sr.r1 + i); if (isErr(w)){ err = err || w; } else if (typeof w === "number"){ s += w; n++; } }
  }
  if (err) return err;
  if (avg) return n ? s / n : E("#DIV/0!", "AVERAGEIF found no matching numbers to average.");
  return s;
}
def("SUMIF", "SUMIF(range, criteria, [sum_range])", 2, 3, function(a){ return sumifCore(a, false, "SUMIF"); });
def("AVERAGEIF", "AVERAGEIF(range, criteria, [average_range])", 2, 3, function(a){ return sumifCore(a, true, "AVERAGEIF"); });
function ifsCore(target, pairs, mode, fname){
  for (var k = 0; k < pairs.length; k++) if (pairs[k][0] instanceof Arr || target instanceof Arr) return listNotRange(fname);
  for (k = 0; k < pairs.length; k++) if (!(pairs[k][0] instanceof Range)) return E("#VALUE!", fname+": every criteria range must be a range of cells."+(fname === "COUNTIFS" ? "" : " Note the order: "+fname+" starts with the range to "+(fname === "SUMIFS" ? "add up" : "average")+", then pairs of (range to check, criteria), e.g. "+fname+"(C2:C9, A2:A9, \"Amara\")."));
  for (k = 0; k < pairs.length; k++){ var cv = scalar(pairs[k][1]); if (isErr(cv)) return cv; }
  var base = target || pairs[0][0];
  for (k = 0; k < pairs.length; k++) if (pairs[k][0].rows() !== base.rows() || pairs[k][0].cols() !== base.cols()) return E("#VALUE!", fname+": all the ranges must be the same size (same number of rows and columns). Check where each range starts and ends.");
  var tests = pairs.map(function(p){ return criteria(scalar(p[1])); }), s = 0, n = 0, err = null;
  for (var i = 0; i < base.rows(); i++) for (var j = 0; j < base.cols(); j++){
    var ok = pairs.every(function(p, q){ var v = p[0].at(i, j); return !isErr(v) && tests[q](v); });
    if (!ok) continue;
    if (mode === "count"){ n++; continue; }
    var w = target.at(i, j); if (isErr(w)) err = err || w; else if (typeof w === "number"){ s += w; n++; }
  }
  if (err) return err;
  return mode === "count" ? n : mode === "avg" ? (n ? s / n : E("#DIV/0!", "AVERAGEIFS found no matching numbers.")) : s;
}
function pairsOf(a, from){ var p = []; for (var i = from; i < a.length; i += 2) p.push([a[i], a[i+1]]); return p; }
def("COUNTIFS", "COUNTIFS(criteria_range1, criteria1, …)", 2, 254, function(a){ if (a.length % 2) return E("#ARGS", "COUNTIFS takes pairs: a range, then its criteria. One part is missing."); return ifsCore(null, pairsOf(a, 0), "count", "COUNTIFS"); });
def("SUMIFS", "SUMIFS(sum_range, criteria_range1, criteria1, …)", 3, 255, function(a){ if (!(a[0] instanceof Range)) return E("#VALUE!", "SUMIFS starts with the range to add up."); if ((a.length - 1) % 2) return E("#ARGS", "After the sum range, SUMIFS takes pairs: a range, then its criteria. One part is missing."); return ifsCore(a[0], pairsOf(a, 1), "sum", "SUMIFS"); });
def("AVERAGEIFS", "AVERAGEIFS(average_range, criteria_range1, criteria1, …)", 3, 255, function(a){ if (!(a[0] instanceof Range)) return E("#VALUE!", "AVERAGEIFS starts with the range to average."); if ((a.length - 1) % 2) return E("#ARGS", "After the average range, AVERAGEIFS takes pairs."); return ifsCore(a[0], pairsOf(a, 1), "avg", "AVERAGEIFS"); });

/* lookups */
def("XLOOKUP", "XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])", 3, 6, function(args, sh){
  var key = scalar(evaluate(args[0], sh)); if (isErr(key)) return key;
  var la = evalR(args[1], sh), ra = evalR(args[2], sh);
  if (!(la instanceof Range) || !(ra instanceof Range)) return E("#VALUE!", "XLOOKUP’s second and third parts must be ranges: where to look, and what to bring back.");
  if (la.rows() > 1 && la.cols() > 1) return E("#VALUE!", "XLOOKUP looks in a single row or column. "+la.text()+" is a block of several rows and columns.");
  var vertical = la.cols() === 1, len = vertical ? la.rows() : la.cols();
  if ((vertical ? ra.rows() : ra.cols()) !== len) return E("#VALUE!", "The lookup range ("+la.text()+") and the return range ("+ra.text()+") must be the same length. Check where each one starts and ends.");
  var mm = args.length > 4 && args[4].k !== "missing" ? toNum(scalar(evaluate(args[4], sh))) : 0;
  var sm = args.length > 5 && args[5].k !== "missing" ? toNum(scalar(evaluate(args[5], sh))) : 1;
  if (isErr(mm)) return E("#VALUE!", "XLOOKUP’s 5th part (match_mode) must be a number: 0, -1, 1 or 2. Text to show when nothing is found goes in the 4th part.");
  if (isErr(sm)) return E("#VALUE!", "XLOOKUP’s 6th part (search_mode) must be a number, such as 1 or -1.");
  if ([0, -1, 1, 2].indexOf(mm) < 0) return E("#VALUE!", "XLOOKUP’s match_mode must be 0, -1, 1 or 2.");
  if ([1, -1].indexOf(sm) < 0) return E("#VALUE!", "This lab supports search_mode 1 (first to last) or -1 (last to first).");
  var test = mm === 2 && typeof key === "string" ? wild(key) : null, found = -1, best = -1;
  for (var q = 0; q < len; q++){
    var i = sm === 1 ? q : len - 1 - q, v = vertical ? la.at(i, 0) : la.at(0, i);
    if (isErr(v) || isBlank(v)) continue;
    if (test ? (typeof v === "string" && test.test(v)) : typeTarget(v, key) && compare(v, key) === 0){ found = i; break; }
    if (mm === -1 && typeTarget(v, key) && compare(v, key) < 0 && (best < 0 || compare(v, vertical ? la.at(best, 0) : la.at(0, best)) > 0)) best = i;
    if (mm === 1 && typeTarget(v, key) && compare(v, key) > 0 && (best < 0 || compare(v, vertical ? la.at(best, 0) : la.at(0, best)) < 0)) best = i;
  }
  if (found < 0 && (mm === -1 || mm === 1)) found = best;
  if (found < 0){ if (args.length > 3 && args[3].k !== "missing") return evaluate(args[3], sh); return E("#N/A", "XLOOKUP didn’t find "+quoteVal(key)+" in "+la.text()+". Check spelling, extra spaces, or numbers stored as text."); }
  var out = vertical ? (ra.cols() === 1 ? ra.at(found, 0) : null) : (ra.rows() === 1 ? ra.at(0, found) : null);
  if (out === null) return E("#VALUE!", "This lab’s XLOOKUP returns one value, so the return range should be a single column (or row).");
  return isBlank(out) ? 0 : out;
}, true);
function typeTarget(v, key){ return typeof v === typeof key || (typeof key === "number" && typeof v === "number"); }
function quoteVal(v){ return typeof v === "string" ? "“"+v+"”" : toText(v); }
def("VLOOKUP", "VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])", 3, 4, function(args, sh){
  var key = scalar(evaluate(args[0], sh)); if (isErr(key)) return key;
  var t = evalR(args[1], sh); if (!(t instanceof Range)) return E("#VALUE!", "VLOOKUP’s second part must be the whole table, as a range like A2:C9.");
  var ci = toNum(scalar(evaluate(args[2], sh))); if (isErr(ci)) return ci; ci = Math.floor(ci);
  if (ci < 1) return E("#VALUE!", "VLOOKUP’s column number counts from 1 (the first column of the table).");
  if (ci > t.cols()) return E("#REF!", "Column "+ci+" doesn’t exist: the table "+t.text()+" only has "+t.cols()+" column"+(t.cols()>1?"s":"")+". Count columns from the table’s first column, starting at 1.");
  var approx = true;
  if (args.length > 3 && args[3].k !== "missing"){ var b = toBool(scalar(evaluate(args[3], sh))); if (isErr(b)) return b; approx = b; }
  else if (args.length > 3) approx = false; // VLOOKUP(a,b,c,) with an empty last part means FALSE in Excel
  var row = -1;
  if (!approx){ var wre = typeof key === "string" && /[*?~]/.test(key) ? wild(key) : null; /* exact match understands * ? ~ wildcards for text, as in Excel */
    for (var i = 0; i < t.rows(); i++){ var v = t.at(i, 0); if (!isErr(v) && !isBlank(v) && (wre ? typeof v === "string" && wre.test(v) : typeTarget(v, key) && compare(v, key) === 0)){ row = i; break; } } }
  else {
    // approximate match: binary search, as spreadsheets do; assumes the first column is sorted ascending
    var lo = 0, hi = t.rows() - 1;
    while (lo <= hi){ var mid = (lo + hi) >> 1, mv = t.at(mid, 0); if (isBlank(mv) || isErr(mv) || !typeTarget(mv, key)) { hi = mid - 1; continue; } if (compare(mv, key) <= 0){ row = mid; lo = mid + 1; } else hi = mid - 1; }
  }
  if (row < 0) return E("#N/A", "VLOOKUP didn’t find "+quoteVal(key)+" in the first column of "+t.text()+"."+(approx ? "" : " Check spelling, extra spaces, or numbers stored as text."));
  var out = t.at(row, ci - 1);
  return isBlank(out) ? 0 : out;
}, true);

def("MATCH", "MATCH(lookup_value, lookup_array, [match_type])", 2, 3, function(args, sh){
  var key = scalar(evaluate(args[0], sh)); if (isErr(key)) return key;
  var la = evalR(args[1], sh); if (!(la instanceof Range)) return E("#N/A", "MATCH’s second part must be a range of cells, like A2:A9.");
  if (la.rows() > 1 && la.cols() > 1) return E("#N/A", "MATCH looks in a single row or column. "+la.text()+" is a block of several rows and columns.");
  var mt = args.length > 2 ? toNum(scalar(evaluate(args[2], sh))) : 1; if (isErr(mt)) return mt; mt = mt > 0 ? 1 : mt < 0 ? -1 : 0;
  var vals = la.values(), found = -1, i;
  if (mt === 0){ var wre = typeof key === "string" && /[*?~]/.test(key) ? wild(key) : null; for (i = 0; i < vals.length; i++){ var v = vals[i]; if (!isErr(v) && !isBlank(v) && (wre ? typeof v === "string" && wre.test(v) : typeTarget(v, key) && compare(v, key) === 0)){ found = i; break; } } }
  else { for (i = 0; i < vals.length; i++){ var w = vals[i]; if (isErr(w) || isBlank(w) || !typeTarget(w, key)) continue; var c = compare(w, key); if (mt === 1 ? c <= 0 : c >= 0) found = i; else break; } }
  if (found < 0) return E("#N/A", "MATCH didn’t find "+quoteVal(key)+" in "+la.text()+"."+(mt === 0 ? " Check spelling, extra spaces, or numbers stored as text." : ""));
  return found + 1;
}, true);
def("INDEX", "INDEX(array, row_num, [column_num])", 2, 3, function(args, sh){
  var r = evalR(args[0], sh); if (isErr(r)) return r; if (!(r instanceof Range)) return E("#VALUE!", "INDEX’s first part must be a range of cells.");
  var i = args[1].k === "missing" ? 0 : toNum(scalar(evaluate(args[1], sh))); if (isErr(i)) return i;
  var j = args.length > 2 && args[2].k !== "missing" ? toNum(scalar(evaluate(args[2], sh))) : 0; if (isErr(j)) return j;
  i = Math.floor(i); j = Math.floor(j);
  if (r.rows() === 1 && args.length < 3){ j = i; i = 1; }
  if (r.cols() === 1 && j === 0) j = 1;
  if (i < 1 || j < 1) return E("#LAB", "This lab’s INDEX returns one cell, so give both a row and (for a block) a column number from 1.");
  if (i > r.rows() || j > r.cols()) return E("#REF!", "INDEX was asked for row "+i+(r.cols() > 1 ? ", column "+j : "")+", but "+r.text()+" isn’t that big.");
  var out = r.at(i - 1, j - 1); return isBlank(out) ? 0 : out;
}, true);
def("DAYS", "DAYS(end_date, start_date)", 2, 2, function(a){ var e = toNum(oneVal(a[0])), s = toNum(oneVal(a[1])); if (isErr(e)) return e; if (isErr(s)) return s; return Math.floor(e) - Math.floor(s); });
def("DATEDIF", "DATEDIF(start_date, end_date, unit)", 3, 3, function(a){
  var s = toNum(oneVal(a[0])), e = toNum(oneVal(a[1])), u = toText(oneVal(a[2])); if (isErr(s)) return s; if (isErr(e)) return e; if (isErr(u)) return u;
  s = Math.floor(s); e = Math.floor(e); u = u.toUpperCase();
  if (s > e) return E("#NUM!", "DATEDIF needs the earlier date first: DATEDIF(start, end, unit).");
  if (u === "D") return e - s;
  if (u === "M" || u === "Y"){ var A = new Date(Date.UTC(1899, 11, 30) + s*86400000), B = new Date(Date.UTC(1899, 11, 30) + e*86400000); var m = (B.getUTCFullYear() - A.getUTCFullYear())*12 + B.getUTCMonth() - A.getUTCMonth() - (B.getUTCDate() < A.getUTCDate() ? 1 : 0); return u === "M" ? m : Math.floor(m / 12); }
  if (/^(MD|YM|YD)$/.test(u)) return E("#LAB", "This lab runs DATEDIF with \"D\", \"M\" or \"Y\" only.");
  return E("#NUM!", "DATEDIF’s unit must be one of \"D\", \"M\", \"Y\", \"MD\", \"YM\" or \"YD\".");
});

/* ---------- more functions (Dec 2026): text, dates, simple maths and the statistics the Data Literacy units use ---------- */
function numArg(v){ var x = toNum(oneVal(v)); return x; }
function txtArg(v){ return toText(oneVal(v)); }
function num1(name, sig, f){ def(name, sig, 1, 1, function(a){ var x = numArg(a[0]); return isErr(x) ? x : f(x); }); }
function pairNums(a, b, name){ // two ranges of the same size; keep rows where both are numbers
  if (!(a instanceof Range) || !(b instanceof Range)) return E("#VALUE!", name+" needs two ranges of cells.");
  var x = a.values(), y = b.values(); if (x.length !== y.length) return E("#N/A", name+"’s two ranges must be the same size ("+a.text()+" and "+b.text()+" aren’t).");
  var X = [], Y = []; for (var i = 0; i < x.length; i++){ if (isErr(x[i])) return x[i]; if (isErr(y[i])) return y[i]; if (typeof x[i] === "number" && typeof y[i] === "number"){ X.push(x[i]); Y.push(y[i]); } }
  return {x:X, y:Y};
}
function mean(xs){ return xs.reduce(function(s, v){ return s + v; }, 0) / xs.length; }
function sq(xs){ var m = mean(xs); return xs.reduce(function(s, v){ return s + (v - m)*(v - m); }, 0); }
function sorted(f){ return f.nums.slice().sort(function(p, q){ return p - q; }); }
function pctInc(s, p){ var h = (s.length - 1) * p, lo = Math.floor(h); return lo + 1 < s.length ? s[lo] + (h - lo) * (s[lo+1] - s[lo]) : s[lo]; }
function pctExc(s, p){ var h = (s.length + 1) * p; if (h < 1 || h > s.length) return E("#NUM!", "With "+s.length+" numbers, this exclusive percentile is outside the data. Use the .INC version, or more data."); var lo = Math.floor(h); return lo >= s.length ? s[s.length-1] : s[lo-1] + (h - lo) * (s[lo] - s[lo-1]); }
function dateParts(n){ var d = new Date(Date.UTC(1899, 11, 30) + Math.floor(n)*86400000); return {y:d.getUTCFullYear(), m:d.getUTCMonth()+1, d:d.getUTCDate(), w:d.getUTCDay()}; }
function erf(x){ var t = 1/(1 + 0.5*Math.abs(x)), y = 1 - t*Math.exp(-x*x - 1.26551223 + t*(1.00002368 + t*(0.37409196 + t*(0.09678418 + t*(-0.18628806 + t*(0.27886807 + t*(-1.13520398 + t*(1.48851587 + t*(-0.82215223 + t*0.17087277))))))))); return x >= 0 ? y : -y; }
function phi(z){ return 0.5 * (1 + erf(z / Math.SQRT2)); }
function phiInv(p){ // Acklam's rational approximation, then one Newton step
  var a = [-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239], b = [-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572], c = [-0.007784894002430293,-0.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783], d = [0.007784695709041462,0.3224671290700398,2.445134137142996,3.754408661907416];
  var q, r, x; if (p < 0.02425){ q = Math.sqrt(-2*Math.log(p)); x = (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
  else if (p > 1 - 0.02425){ q = Math.sqrt(-2*Math.log(1-p)); x = -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
  else { q = p - 0.5; r = q*q; x = (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q / (((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1); }
  var e = phi(x) - p, u = e * Math.sqrt(2*Math.PI) * Math.exp(x*x/2); return x - u/(1 + x*u/2);
}
function lgamma(x){ var g = [76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5], y = x, t = x + 5.5; t -= (x + 0.5)*Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) s += g[j] / ++y; return -t + Math.log(2.5066282746310005*s/x); }
function betacf(a, b, x){ var qab = a+b, qap = a+1, qam = a-1, c = 1, d = 1 - qab*x/qap; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1/d; var h = d; for (var m = 1; m <= 300; m++){ var m2 = 2*m, aa = m*(b-m)*x/((qam+m2)*(a+m2)); d = 1 + aa*d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa/c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1/d; h *= d*c; aa = -(a+m)*(qab+m)*x/((a+m2)*(qap+m2)); d = 1 + aa*d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa/c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1/d; var del = d*c; h *= del; if (Math.abs(del - 1) < 3e-14) break; } return h; }
function ibeta(x, a, b){ if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(lgamma(a+b) - lgamma(a) - lgamma(b) + a*Math.log(x) + b*Math.log(1-x)); return x < (a+1)/(a+b+2) ? bt*betacf(a, b, x)/a : 1 - bt*betacf(b, a, 1-x)/b; }
function tcdf(t, df){ var x = df/(df + t*t), p = 0.5*ibeta(x, df/2, 0.5); return t >= 0 ? 1 - p : p; }
function tinv(p, df){ var lo = -1e3, hi = 1e3; for (var i = 0; i < 200; i++){ var mid = (lo + hi)/2; if (tcdf(mid, df) < p) lo = mid; else hi = mid; } return (lo + hi)/2; }
function gammp(a, x){ if (x <= 0) return 0; var gln = lgamma(a); if (x < a + 1){ var ap = a, sum = 1/a, del = sum; for (var n = 0; n < 500; n++){ ap++; del *= x/ap; sum += del; if (Math.abs(del) < Math.abs(sum)*3e-15) break; } return sum*Math.exp(-x + a*Math.log(x) - gln); } var b = x + 1 - a, c = 1/1e-30, d = 1/b, h = d; for (var i = 1; i < 500; i++){ var an = -i*(i - a); b += 2; d = an*d + b; if (Math.abs(d) < 1e-30) d = 1e-30; c = b + an/c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1/d; var dl = d*c; h *= dl; if (Math.abs(dl - 1) < 3e-15) break; } return 1 - Math.exp(-x + a*Math.log(x) - gln)*h; }
function chiRight(x, df){ return 1 - gammp(df/2, x/2); }
function combin(n, k){ if (k < 0 || k > n) return 0; k = Math.min(k, n - k); var r = 1; for (var i = 1; i <= k; i++) r = r*(n - k + i)/i; return Math.round(r); }
function boolArg(v){ var b = toBool(oneVal(v)); return b; }
function need(cond, why){ return cond ? null : E("#NUM!", why); }

num1("SQRT", "SQRT(number)", function(x){ return x < 0 ? E("#NUM!", "SQRT can’t take the square root of a negative number.") : Math.sqrt(x); });
def("POWER", "POWER(number, power)", 2, 2, function(a){ var x = numArg(a[0]), y = numArg(a[1]); if (isErr(x)) return x; if (isErr(y)) return y; return Math.pow(x, y); });
num1("INT", "INT(number)", Math.floor);
num1("TRUNC", "TRUNC(number)", function(x){ return x < 0 ? Math.ceil(x) : Math.floor(x); });
num1("EXP", "EXP(number)", Math.exp);
num1("LN", "LN(number)", function(x){ return x <= 0 ? E("#NUM!", "LN needs a number above 0.") : Math.log(x); });
def("MOD", "MOD(number, divisor)", 2, 2, function(a){ var x = numArg(a[0]), y = numArg(a[1]); if (isErr(x)) return x; if (isErr(y)) return y; if (y === 0) return E("#DIV/0!", "MOD can’t divide by 0."); return x - y*Math.floor(x/y); });
def("PI", "PI()", 0, 0, function(){ return Math.PI; });
def("RAND", "RAND()", 0, 0, function(){ return Math.random(); });
def("RANDBETWEEN", "RANDBETWEEN(bottom, top)", 2, 2, function(a){ var lo = numArg(a[0]), hi = numArg(a[1]); if (isErr(lo)) return lo; if (isErr(hi)) return hi; lo = Math.ceil(lo); hi = Math.floor(hi); if (lo > hi) return E("#NUM!", "RANDBETWEEN needs the smaller number first."); return lo + Math.floor(Math.random()*(hi - lo + 1)); });
def("COMBIN", "COMBIN(number, number_chosen)", 2, 2, function(a){ var n = numArg(a[0]), k = numArg(a[1]); if (isErr(n)) return n; if (isErr(k)) return k; n = Math.floor(n); k = Math.floor(k); return need(n >= 0 && k >= 0 && k <= n, "COMBIN needs 0 ≤ number_chosen ≤ number.") || combin(n, k); });

def("CHAR", "CHAR(number)", 1, 1, function(a){ var n = numArg(a[0]); if (isErr(n)) return n; n = Math.floor(n); return need(n >= 1 && n <= 255, "CHAR takes a number from 1 to 255.") || String.fromCharCode(n === 160 ? 160 : n); });
def("UNICHAR", "UNICHAR(number)", 1, 1, function(a){ var n = numArg(a[0]); if (isErr(n)) return n; n = Math.floor(n); return need(n >= 1 && n <= 0x10FFFF, "UNICHAR takes a character number from 1 up.") || String.fromCodePoint(n); });
def("CODE", "CODE(text)", 1, 1, function(a){ var t = txtArg(a[0]); if (isErr(t)) return t; return t ? t.charCodeAt(0) : E("#VALUE!", "CODE needs at least one character."); });
def("UNICODE", "UNICODE(text)", 1, 1, function(a){ var t = txtArg(a[0]); if (isErr(t)) return t; return t ? t.codePointAt(0) : E("#VALUE!", "UNICODE needs at least one character."); });
def("EXACT", "EXACT(text1, text2)", 2, 2, function(a){ var x = txtArg(a[0]), y = txtArg(a[1]); if (isErr(x)) return x; if (isErr(y)) return y; return x === y; });
def("CLEAN", "CLEAN(text)", 1, 1, function(a){ var t = txtArg(a[0]); return isErr(t) ? t : t.replace(/[\x00-\x1f]/g, ""); });
def("PROPER", "PROPER(text)", 1, 1, function(a){ var t = txtArg(a[0]); return isErr(t) ? t : t.toLowerCase().replace(/(^|[^A-Za-zÀ-ÿ])([a-zà-ÿ])/g, function(m, p, c){ return p + c.toUpperCase(); }); });
def("SUBSTITUTE", "SUBSTITUTE(text, old_text, new_text, [instance_num])", 3, 4, function(a){ var t = txtArg(a[0]), o = txtArg(a[1]), n = txtArg(a[2]); if (isErr(t)) return t; if (isErr(o)) return o; if (isErr(n)) return n; if (!o) return t; if (a.length < 4) return t.split(o).join(n); var k = numArg(a[3]); if (isErr(k)) return k; var i = -1; for (var j = 0; j < k; j++){ i = t.indexOf(o, i + 1); if (i < 0) return t; } return t.slice(0, i) + n + t.slice(i + o.length); });
def("MID", "MID(text, start_num, num_chars)", 3, 3, function(a){ var t = txtArg(a[0]), s = numArg(a[1]), n = numArg(a[2]); if (isErr(t)) return t; if (isErr(s)) return s; if (isErr(n)) return n; if (s < 1 || n < 0) return E("#VALUE!", "MID starts at character 1 or later, and takes 0 or more characters."); return t.substr(Math.floor(s) - 1, Math.floor(n)); });
function findFn(name, ci){ def(name, name+"(find_text, within_text, [start_num])", 2, 3, function(a){ var f = txtArg(a[0]), t = txtArg(a[1]), s = a.length > 2 ? numArg(a[2]) : 1; if (isErr(f)) return f; if (isErr(t)) return t; if (isErr(s)) return s; var i = ci ? t.toLowerCase().indexOf(f.toLowerCase(), s - 1) : t.indexOf(f, s - 1); return i < 0 ? E("#VALUE!", name+" didn’t find “"+f+"” in “"+t+"”.") : i + 1; }); }
findFn("FIND", false); findFn("SEARCH", true);
def("VALUE", "VALUE(text)", 1, 1, function(a){ var v = oneVal(a[0]); if (typeof v === "number") return v; var t = toText(v); if (isErr(t)) return t; var s = t.trim().replace(/,/g, ""), m = /^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)(%?)$/i.exec(s); if (m) return Number(m[1]) / (m[2] ? 100 : 1); var d = FX.isoToSerial(s); if (d !== null) return d; return E("#VALUE!", "VALUE couldn’t read “"+t+"” as a number."); });

def("ISNUMBER", "ISNUMBER(value)", 1, 1, function(a){ return typeof oneVal(a[0]) === "number"; });
def("ISTEXT", "ISTEXT(value)", 1, 1, function(a){ return typeof oneVal(a[0]) === "string"; });
def("ISBLANK", "ISBLANK(value)", 1, 1, function(a){ return isBlank(oneVal(a[0])); });
def("ISERROR", "ISERROR(value)", 1, 1, function(a){ return isErr(oneVal(a[0])); });

num1("YEAR", "YEAR(date)", function(n){ return dateParts(n).y; });
num1("MONTH", "MONTH(date)", function(n){ return dateParts(n).m; });
num1("DAY", "DAY(date)", function(n){ return dateParts(n).d; });
num1("WEEKDAY", "WEEKDAY(date)", function(n){ return dateParts(n).w + 1; });
def("DATE", "DATE(year, month, day)", 3, 3, function(a){ var y = numArg(a[0]), m = numArg(a[1]), d = numArg(a[2]); if (isErr(y)) return y; if (isErr(m)) return m; if (isErr(d)) return d; if (y < 1900) return E("#NUM!", "This lab’s DATE works from the year 1900 on."); return Math.round((Date.UTC(Math.floor(y), Math.floor(m) - 1, Math.floor(d)) - Date.UTC(1899, 11, 30))/86400000); });
def("TODAY", "TODAY()", 0, 0, function(){ var n = new Date(); return Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(1899, 11, 30))/86400000); });

def("SUMPRODUCT", "SUMPRODUCT(array1, [array2], …)", 1, 30, function(a){ var n = null, out = 0; for (var i = 0; i < a.length; i++){ if (!(a[i] instanceof Range)) return E("#VALUE!", "SUMPRODUCT takes ranges of cells."); var v = a[i].values(); if (n === null) n = v.length; else if (v.length !== n) return E("#VALUE!", "SUMPRODUCT’s ranges must be the same size."); }
  for (var k = 0; k < n; k++){ var p = 1; for (i = 0; i < a.length; i++){ var x = a[i].values()[k]; if (isErr(x)) return x; p *= typeof x === "number" ? x : 0; } out += p; } return out; });
def("MODE", "MODE(number1, [number2], …)", 1, 255, function(a){ var f = flat(a); if (f.err) return f.err; var cnt = {}, best = null, bc = 1; f.nums.forEach(function(x){ cnt[x] = (cnt[x] || 0) + 1; if (cnt[x] > bc){ bc = cnt[x]; best = x; } }); return best === null ? E("#N/A", "MODE found no number that appears more than once.") : best; });
FUNCS["MODE.SNGL"] = FUNCS.MODE;
function varFn(name, pop, root){ def(name, name+"(number1, [number2], …)", 1, 255, function(a){ var f = flat(a); if (f.err) return f.err; var n = f.nums.length; if (n < (pop ? 1 : 2)) return E("#DIV/0!", name+" needs at least "+(pop ? "one number" : "two numbers")+"."); var v = sq(f.nums)/(pop ? n : n - 1); return root ? Math.sqrt(v) : v; }); }
varFn("STDEV", false, true); varFn("STDEV.S", false, true); varFn("STDEV.P", true, true); varFn("STDEVP", true, true);
varFn("VAR", false, false); varFn("VAR.S", false, false); varFn("VAR.P", true, false); varFn("VARP", true, false);
function pctFn(name, exc, quart){ def(name, name+"(array, "+(quart ? "quart" : "k")+")", 2, 2, function(a){ var f = flat([a[0]]); if (f.err) return f.err; if (!f.nums.length) return E("#NUM!", name+" found no numbers."); var k = numArg(a[1]); if (isErr(k)) return k; if (quart){ k = Math.floor(k); if (k < (exc ? 1 : 0) || k > (exc ? 3 : 4)) return E("#NUM!", name+"’s quart must be "+(exc ? "1, 2 or 3" : "0 to 4")+"."); k = k/4; } else if (k < 0 || k > 1) return E("#NUM!", name+"’s k must be between 0 and 1."); var s = sorted(f); return exc ? pctExc(s, k) : pctInc(s, k); }); }
pctFn("PERCENTILE", false, false); pctFn("PERCENTILE.INC", false, false); pctFn("PERCENTILE.EXC", true, false);
pctFn("QUARTILE", false, true); pctFn("QUARTILE.INC", false, true); pctFn("QUARTILE.EXC", true, true);
function corr(p){ var mx = mean(p.x), my = mean(p.y), sxy = 0, sxx = 0, syy = 0; for (var i = 0; i < p.x.length; i++){ sxy += (p.x[i]-mx)*(p.y[i]-my); sxx += (p.x[i]-mx)*(p.x[i]-mx); syy += (p.y[i]-my)*(p.y[i]-my); } return {mx:mx, my:my, sxy:sxy, sxx:sxx, syy:syy}; }
function pairFn(name, sig, f){ def(name, sig, 2, 2, function(a){ var p = pairNums(a[0], a[1], name); if (isErr(p)) return p; if (p.x.length < 2) return E("#DIV/0!", name+" needs at least two pairs of numbers."); var s = corr(p); if (s.sxx === 0) return E("#DIV/0!", name+" can’t work when every x value is the same."); return f(s); }); }
pairFn("CORREL", "CORREL(array1, array2)", function(s){ return s.syy === 0 ? E("#DIV/0!", "CORREL can’t work when every y value is the same.") : s.sxy/Math.sqrt(s.sxx*s.syy); });
FUNCS.PEARSON = FUNCS.CORREL;
pairFn("RSQ", "RSQ(known_ys, known_xs)", function(s){ return s.sxy*s.sxy/(s.sxx*s.syy); });
// SLOPE, INTERCEPT, RSQ take the y values first
function swapFn(name, sig, f){ def(name, sig, 2, 2, function(a){ var p = pairNums(a[1], a[0], name); if (isErr(p)) return p; if (p.x.length < 2) return E("#DIV/0!", name+" needs at least two pairs of numbers."); var s = corr(p); if (s.sxx === 0) return E("#DIV/0!", name+" can’t work when every x value is the same."); return f(s); }); }
swapFn("SLOPE", "SLOPE(known_ys, known_xs)", function(s){ return s.sxy/s.sxx; });
swapFn("INTERCEPT", "INTERCEPT(known_ys, known_xs)", function(s){ return s.my - s.sxy/s.sxx*s.mx; });
swapFn("RSQ", "RSQ(known_ys, known_xs)", function(s){ return s.syy === 0 ? E("#DIV/0!", "RSQ can’t work when every y value is the same.") : s.sxy*s.sxy/(s.sxx*s.syy); });
def("FORECAST", "FORECAST(x, known_ys, known_xs)", 3, 3, function(a){ var x = numArg(a[0]); if (isErr(x)) return x; var p = pairNums(a[2], a[1], "FORECAST"); if (isErr(p)) return p; var s = corr(p); if (s.sxx === 0) return E("#DIV/0!", "FORECAST can’t work when every x value is the same."); var b = s.sxy/s.sxx; return s.my - b*s.mx + b*x; });
FUNCS["FORECAST.LINEAR"] = FUNCS.FORECAST;
def("STANDARDIZE", "STANDARDIZE(x, mean, standard_dev)", 3, 3, function(a){ var x = numArg(a[0]), m = numArg(a[1]), s = numArg(a[2]); if (isErr(x)) return x; if (isErr(m)) return m; if (isErr(s)) return s; return s <= 0 ? E("#NUM!", "The standard deviation must be above 0.") : (x - m)/s; });
function normDist(name, n){ def(name, name+"(x, mean, standard_dev, cumulative)", n, n, function(a){ var x = numArg(a[0]), m = numArg(a[1]), s = numArg(a[2]), c = boolArg(a[3]); if (isErr(x)) return x; if (isErr(m)) return m; if (isErr(s)) return s; if (isErr(c)) return c; if (s <= 0) return E("#NUM!", "The standard deviation must be above 0."); var z = (x - m)/s; return c ? phi(z) : Math.exp(-z*z/2)/(s*Math.sqrt(2*Math.PI)); }); }
normDist("NORM.DIST", 4); normDist("NORMDIST", 4);
function normInv(name){ def(name, name+"(probability, mean, standard_dev)", 3, 3, function(a){ var p = numArg(a[0]), m = numArg(a[1]), s = numArg(a[2]); if (isErr(p)) return p; if (isErr(m)) return m; if (isErr(s)) return s; if (p <= 0 || p >= 1) return E("#NUM!", "The probability must be between 0 and 1."); if (s <= 0) return E("#NUM!", "The standard deviation must be above 0."); return m + s*phiInv(p); }); }
normInv("NORM.INV"); normInv("NORMINV");
def("NORM.S.DIST", "NORM.S.DIST(z, cumulative)", 2, 2, function(a){ var z = numArg(a[0]), c = boolArg(a[1]); if (isErr(z)) return z; if (isErr(c)) return c; return c ? phi(z) : Math.exp(-z*z/2)/Math.sqrt(2*Math.PI); });
def("NORM.S.INV", "NORM.S.INV(probability)", 1, 1, function(a){ var p = numArg(a[0]); if (isErr(p)) return p; return p <= 0 || p >= 1 ? E("#NUM!", "The probability must be between 0 and 1.") : phiInv(p); });
function binom(name){ def(name, name+"(number_s, trials, probability_s, cumulative)", 4, 4, function(a){ var k = numArg(a[0]), n = numArg(a[1]), p = numArg(a[2]), c = boolArg(a[3]); if (isErr(k)) return k; if (isErr(n)) return n; if (isErr(p)) return p; if (isErr(c)) return c; k = Math.floor(k); n = Math.floor(n); if (k < 0 || k > n || p < 0 || p > 1) return E("#NUM!", "Check the parts: 0 ≤ successes ≤ trials, and a probability from 0 to 1."); var f = function(i){ return combin(n, i)*Math.pow(p, i)*Math.pow(1 - p, n - i); }; if (!c) return f(k); var s = 0; for (var i = 0; i <= k; i++) s += f(i); return Math.min(1, s); }); }
binom("BINOM.DIST"); binom("BINOMDIST");
def("T.DIST", "T.DIST(x, deg_freedom, cumulative)", 3, 3, function(a){ var x = numArg(a[0]), df = numArg(a[1]), c = boolArg(a[2]); if (isErr(x)) return x; if (isErr(df)) return df; if (isErr(c)) return c; if (df < 1) return E("#NUM!", "Degrees of freedom must be 1 or more."); if (c) return tcdf(x, df); return Math.exp(lgamma((df+1)/2) - lgamma(df/2))/Math.sqrt(df*Math.PI)*Math.pow(1 + x*x/df, -(df+1)/2); });
def("T.DIST.2T", "T.DIST.2T(x, deg_freedom)", 2, 2, function(a){ var x = numArg(a[0]), df = numArg(a[1]); if (isErr(x)) return x; if (isErr(df)) return df; if (x < 0 || df < 1) return E("#NUM!", "T.DIST.2T needs x ≥ 0 and degrees of freedom of 1 or more."); return 2*(1 - tcdf(x, df)); });
def("T.INV", "T.INV(probability, deg_freedom)", 2, 2, function(a){ var p = numArg(a[0]), df = numArg(a[1]); if (isErr(p)) return p; if (isErr(df)) return df; if (p <= 0 || p >= 1 || df < 1) return E("#NUM!", "The probability must be between 0 and 1, and degrees of freedom 1 or more."); return tinv(p, df); });
function tinv2(name){ def(name, name+"(probability, deg_freedom)", 2, 2, function(a){ var p = numArg(a[0]), df = numArg(a[1]); if (isErr(p)) return p; if (isErr(df)) return df; if (p <= 0 || p > 1 || df < 1) return E("#NUM!", "The probability must be between 0 and 1, and degrees of freedom 1 or more."); return tinv(1 - p/2, df); }); }
tinv2("T.INV.2T"); tinv2("TINV");
function ttest(name){ def(name, name+"(array1, array2, tails, type)", 4, 4, function(a){ if (!(a[0] instanceof Range) || !(a[1] instanceof Range)) return E("#VALUE!", name+" needs two ranges."); var tails = numArg(a[2]), type = numArg(a[3]); if (isErr(tails)) return tails; if (isErr(type)) return type; tails = Math.floor(tails); type = Math.floor(type); if ((tails !== 1 && tails !== 2) || type < 1 || type > 3) return E("#NUM!", "tails must be 1 or 2, and type 1, 2 or 3.");
  var t, df;
  if (type === 1){ var p = pairNums(a[0], a[1], name); if (isErr(p)) return p; var d = p.x.map(function(x, i){ return x - p.y[i]; }); if (d.length < 2) return E("#DIV/0!", name+" needs at least two pairs."); var sd = Math.sqrt(sq(d)/(d.length - 1)); t = mean(d)/(sd/Math.sqrt(d.length)); df = d.length - 1; }
  else { var A = flat([a[0]]), B = flat([a[1]]); if (A.err) return A.err; if (B.err) return B.err; var x = A.nums, y = B.nums, n1 = x.length, n2 = y.length; if (n1 < 2 || n2 < 2) return E("#DIV/0!", name+" needs at least two numbers in each range."); var v1 = sq(x)/(n1 - 1), v2 = sq(y)/(n2 - 1);
    if (type === 2){ var sp = ((n1 - 1)*v1 + (n2 - 1)*v2)/(n1 + n2 - 2); t = (mean(x) - mean(y))/Math.sqrt(sp*(1/n1 + 1/n2)); df = n1 + n2 - 2; }
    else { var q1 = v1/n1, q2 = v2/n2; t = (mean(x) - mean(y))/Math.sqrt(q1 + q2); df = (q1 + q2)*(q1 + q2)/(q1*q1/(n1 - 1) + q2*q2/(n2 - 1)); } }
  var one = 1 - tcdf(Math.abs(t), df); return tails * one; }); }
ttest("T.TEST"); ttest("TTEST");
function chitest(name){ def(name, name+"(actual_range, expected_range)", 2, 2, function(a){ if (!(a[0] instanceof Range) || !(a[1] instanceof Range)) return E("#VALUE!", name+" needs two ranges."); if (a[0].rows() !== a[1].rows() || a[0].cols() !== a[1].cols()) return E("#N/A", name+"’s two ranges must be the same shape."); var o = a[0].values(), e = a[1].values(), x = 0; for (var i = 0; i < o.length; i++){ if (typeof o[i] !== "number" || typeof e[i] !== "number") return E("#VALUE!", name+" needs numbers in every cell."); if (e[i] <= 0) return E("#DIV/0!", "Expected counts must be above 0."); x += (o[i] - e[i])*(o[i] - e[i])/e[i]; } var r = a[0].rows(), c = a[0].cols(), df = r > 1 && c > 1 ? (r - 1)*(c - 1) : Math.max(r, c) - 1; return df < 1 ? E("#N/A", name+" needs more than one cell.") : chiRight(x, df); }); }
chitest("CHISQ.TEST"); chitest("CHITEST");
def("CHISQ.DIST.RT", "CHISQ.DIST.RT(x, deg_freedom)", 2, 2, function(a){ var x = numArg(a[0]), df = numArg(a[1]); if (isErr(x)) return x; if (isErr(df)) return df; return x < 0 || df < 1 ? E("#NUM!", "x must be 0 or more, and degrees of freedom 1 or more.") : chiRight(x, Math.floor(df)); });
function chiinv(name){ def(name, name+"(probability, deg_freedom)", 2, 2, function(a){ var p = numArg(a[0]), df = numArg(a[1]); if (isErr(p)) return p; if (isErr(df)) return df; if (p <= 0 || p > 1 || df < 1) return E("#NUM!", "The probability must be between 0 and 1, and degrees of freedom 1 or more."); df = Math.floor(df); var lo = 0, hi = 1e4; for (var i = 0; i < 200; i++){ var mid = (lo + hi)/2; if (chiRight(mid, df) > p) lo = mid; else hi = mid; } return (lo + hi)/2; }); }
chiinv("CHISQ.INV.RT"); chiinv("CHIINV");
function conf(name, useT){ def(name, name+"(alpha, standard_dev, size)", 3, 3, function(a){ var al = numArg(a[0]), s = numArg(a[1]), n = numArg(a[2]); if (isErr(al)) return al; if (isErr(s)) return s; if (isErr(n)) return n; n = Math.floor(n); if (al <= 0 || al >= 1 || s <= 0 || n < (useT ? 2 : 1)) return E("#NUM!", "alpha must be between 0 and 1, the standard deviation above 0, and the size "+(useT ? "2" : "1")+" or more."); return (useT ? tinv(1 - al/2, n - 1) : phiInv(1 - al/2))*s/Math.sqrt(n); }); }
conf("CONFIDENCE.T", true); conf("CONFIDENCE.NORM", false); conf("CONFIDENCE", false);
def("TRIMMEAN", "TRIMMEAN(array, percent)", 2, 2, function(a){ var f = flat([a[0]]); if (f.err) return f.err; var p = numArg(a[1]); if (isErr(p)) return p; if (p < 0 || p >= 1) return E("#NUM!", "TRIMMEAN’s percent must be from 0 up to (not including) 1, like 0.2 for 20%."); var s = sorted(f), k = Math.floor(s.length*p/2); s = s.slice(k, s.length - k); return s.length ? mean(s) : E("#NUM!", "TRIMMEAN found no numbers."); });
def("MAXIFS", "MAXIFS(max_range, criteria_range1, criteria1, …)", 3, 255, function(a){ return extIfs(a, Math.max, "MAXIFS"); });
def("MINIFS", "MINIFS(min_range, criteria_range1, criteria1, …)", 3, 255, function(a){ return extIfs(a, Math.min, "MINIFS"); });
function extIfs(a, f, name){ if (!(a[0] instanceof Range)) return E("#VALUE!", name+" starts with the range to look at."); if ((a.length - 1) % 2) return E("#ARGS", "After the first range, "+name+" takes pairs: a range, then its criteria."); var vals = a[0].values(), ok = vals.map(function(){ return true; });
  for (var i = 1; i < a.length; i += 2){ if (!(a[i] instanceof Range)) return E("#VALUE!", name+"’s criteria ranges must be ranges of cells."); var cv = scalar(a[i+1]); if (isErr(cv)) return cv; var t = criteria(cv), rv = a[i].values(); if (rv.length !== vals.length) return E("#VALUE!", name+"’s ranges must all be the same size."); rv.forEach(function(v, k){ if (isErr(v) || !t(v)) ok[k] = false; }); }
  var nums = vals.filter(function(v, k){ return ok[k] && typeof v === "number"; }); return nums.length ? nums.reduce(function(m, v){ return f(m, v); }) : 0; }

["BINOM.DIST","BINOMDIST","NORM.DIST","NORMDIST"].forEach(function(n){ FUNCS[n].argsWhy = n+" needs all four parts, ending with TRUE or FALSE"+(/BINOM/.test(n) ? ": successes, trials, probability, then FALSE for “exactly” or TRUE for “at most”" : ": the value, the mean, the SD, then TRUE for the area to the left (FALSE gives the height of the curve)")+". Excel insists on the last part, so always type it"; });

/* ---------- functions that give back a list (it spills into the cells below and to the right) ---------- */
function optBool(args, i, sh, dflt){ if (args.length <= i || args[i].k === "missing") return dflt; var v = scalar(evaluate(args[i], sh)); if (isBlank(v)) return dflt; return toBool(v); }
function optNum(args, i, sh, dflt){ if (args.length <= i || args[i].k === "missing") return dflt; var v = scalar(evaluate(args[i], sh)); if (isBlank(v)) return dflt; return toNum(v); }
function listArg(n, sh){ var v = evalArr(n, sh); if (isErr(v)) return v; return v instanceof Range ? v : new Arr([[v]]); }
def("FILTER", "FILTER(array, include, [if_empty])", 2, 3, function(args, sh){
  var arr = listArg(args[0], sh); if (isErr(arr)) return arr;
  var inc = listArg(args[1], sh); if (isErr(inc)) return inc;
  var G = grid(arr), I = grid(inc), byRow;
  if (I[0].length === 1 && I.length === G.length) byRow = true;
  else if (I.length === 1 && I[0].length === G[0].length) byRow = false;
  else return E("#VALUE!", "FILTER’s second part (the test) must line up with the first: one TRUE or FALSE for each row. Your list has "+G.length+" row"+(G.length > 1 ? "s" : "")+" and the test has "+I.length+". Make both ranges start and end on the same rows, like FILTER(A2:A9, B2:B9>50).");
  var keep = [], n = byRow ? G.length : G[0].length;
  for (var i = 0; i < n; i++){
    var t = byRow ? I[i][0] : I[0][i];
    if (isErr(t)) return t;
    var b = isBlank(t) ? false : toBool(t);
    if (isErr(b)) return E("#VALUE!", "FILTER’s second part must give TRUE or FALSE for each row, like B2:B9>50 or C2:C9=\"Red\". "+b.why);
    keep.push(b);
  }
  var out = byRow ? G.filter(function(_, k){ return keep[k]; }) : G.map(function(row){ return row.filter(function(_, k){ return keep[k]; }); });
  if (!out.length || !out[0].length){
    if (args.length > 2 && args[2].k !== "missing") return evaluate(args[2], sh);
    return E("#CALC!", "No rows pass FILTER’s test, and an empty list can’t be shown. Add a third part for what to show instead, like FILTER(A2:A9, B2:B9>50, \"None\").");
  }
  return new Arr(out);
}, true);
function sameRow(a, b){
  for (var i = 0; i < a.length; i++){
    var x = a[i], y = b[i];
    if (isErr(x) || isErr(y)){ if (!(isErr(x) && isErr(y) && x.code === y.code)) return false; continue; }
    if (isBlank(x) || isBlank(y)){ if (isBlank(x) !== isBlank(y)) return false; continue; }
    if (typeof x !== typeof y || compare(x, y) !== 0) return false;
  }
  return true;
}
def("UNIQUE", "UNIQUE(array, [by_col], [exactly_once])", 1, 3, function(args, sh){
  var a = listArg(args[0], sh); if (isErr(a)) return a;
  var byCol = optBool(args, 1, sh, false); if (isErr(byCol)) return byCol;
  var once = optBool(args, 2, sh, false); if (isErr(once)) return once;
  var G = grid(a); if (byCol) G = transpose(G);
  var keys = [], counts = [];
  G.forEach(function(row){ for (var q = 0; q < keys.length; q++) if (sameRow(keys[q], row)){ counts[q]++; return; } keys.push(row); counts.push(1); });
  var out = keys.filter(function(_, q){ return !once || counts[q] === 1; });
  if (!out.length) return E("#CALC!", "No value appears exactly once, so UNIQUE(…, , TRUE) has nothing to show.");
  return new Arr(byCol ? transpose(out) : out);
}, true);
function sortRank(v){ return isBlank(v) ? 5 : isErr(v) ? 4 : typeRank(v); }
def("SORT", "SORT(array, [sort_index], [sort_order], [by_col])", 1, 4, function(args, sh){
  var a = listArg(args[0], sh); if (isErr(a)) return a;
  var idx = optNum(args, 1, sh, 1); if (isErr(idx)) return idx;
  var ord = optNum(args, 2, sh, 1); if (isErr(ord)) return ord;
  var byCol = optBool(args, 3, sh, false); if (isErr(byCol)) return byCol;
  var G = grid(a); if (byCol) G = transpose(G);
  idx = Math.floor(idx);
  if (idx < 1 || idx > G[0].length) return E("#VALUE!", "SORT’s second part is which column to sort by, counted from the list’s first column: from 1 to "+G[0].length+" here.");
  if (ord !== 1 && ord !== -1) return E("#VALUE!", "SORT’s third part is 1 for smallest first (A to Z) or -1 for largest first (Z to A).");
  var rows = G.map(function(r, i){ return {r:r, i:i}; });
  rows.sort(function(x, y){
    var p = x.r[idx-1], q = y.r[idx-1], rp = sortRank(p), rq = sortRank(q), k;
    if (rp >= 4 || rq >= 4) k = rp - rq; /* errors, then empty cells, always go last */
    else k = compare(p, q) * ord;
    return k || x.i - y.i;
  });
  var out = rows.map(function(x){ return x.r; });
  return new Arr(byCol ? transpose(out) : out);
}, true);
def("SEQUENCE", "SEQUENCE(rows, [columns], [start], [step])", 1, 4, function(args, sh){
  var R = optNum(args, 0, sh, 1), C = optNum(args, 1, sh, 1), s = optNum(args, 2, sh, 1), st = optNum(args, 3, sh, 1);
  if (isErr(R)) return R; if (isErr(C)) return C; if (isErr(s)) return s; if (isErr(st)) return st;
  R = Math.floor(R); C = Math.floor(C);
  if (R < 1 || C < 1) return E("#CALC!", "SEQUENCE needs at least 1 row and 1 column.");
  if (R * C > 10000) return E("#NUM!", "That list is too long for this lab (more than 10,000 numbers).");
  var out = []; for (var i = 0; i < R; i++){ var row = []; for (var j = 0; j < C; j++) row.push(s + st*(i*C + j)); out.push(row); }
  return new Arr(out);
}, true);
function pieceVal(p){ return /^\s*[-+]?(\d+\.?\d*|\.\d+)\s*$/.test(p) ? Number(p) : p; }
def("SPLIT", "SPLIT(text, delimiter, [split_by_each], [remove_empty_text])", 2, 4, function(args, sh){
  var t = toText(scalar(evaluate(args[0], sh))); if (isErr(t)) return t;
  var d = toText(scalar(evaluate(args[1], sh))); if (isErr(d)) return d;
  var each = optBool(args, 2, sh, true); if (isErr(each)) return each;
  var rem = optBool(args, 3, sh, true); if (isErr(rem)) return rem;
  if (d === "") return E("#VALUE!", "SPLIT needs a delimiter: the character that separates the pieces, like \",\" or \" \".");
  var parts = each ? t.split(new RegExp("[" + d.replace(/[\]\\^-]/g, "\\$&") + "]")) : t.split(d);
  if (rem) parts = parts.filter(function(p){ return p !== ""; });
  if (!parts.length) return E("#VALUE!", "After splitting, nothing is left: the text is empty or only delimiters.");
  return new Arr([parts.map(pieceVal)]);
}, true);
def("TEXTSPLIT", "TEXTSPLIT(text, col_delimiter, [row_delimiter], [ignore_empty])", 2, 4, function(args, sh){
  var t = toText(scalar(evaluate(args[0], sh))); if (isErr(t)) return t;
  var cd = args[1].k === "missing" ? "" : toText(scalar(evaluate(args[1], sh))); if (isErr(cd)) return cd;
  var rd = args.length > 2 && args[2].k !== "missing" ? toText(scalar(evaluate(args[2], sh))) : ""; if (isErr(rd)) return rd;
  var ign = optBool(args, 3, sh, false); if (isErr(ign)) return ign;
  if (cd === "" && rd === "") return E("#VALUE!", "TEXTSPLIT needs a delimiter: the character that separates the pieces, like \",\" or \" \".");
  var rows = (rd ? t.split(rd) : [t]).map(function(r){ var p = cd ? r.split(cd) : [r]; return ign ? p.filter(function(x){ return x !== ""; }) : p; });
  if (ign) rows = rows.filter(function(r){ return r.length; });
  if (!rows.length) return E("#CALC!", "After splitting, nothing is left.");
  var w = Math.max.apply(null, rows.map(function(r){ return r.length; }));
  return new Arr(rows.map(function(r){ var o = r.slice(); while (o.length < w) o.push(E("#N/A", "This row had fewer pieces than the longest one, so TEXTSPLIT fills the gap with #N/A.")); return o; }));
}, true);
def("ROWS", "ROWS(array)", 1, 1, function(a){ return a[0] instanceof Range ? a[0].rows() : isErr(a[0]) ? a[0] : 1; });
def("COLUMNS", "COLUMNS(array)", 1, 1, function(a){ return a[0] instanceof Range ? a[0].cols() : isErr(a[0]) ? a[0] : 1; });

/* functions of single values run once per value when given a list (Excel 365 and Google Sheets do the same) */
["ROUND","ROUNDUP","ROUNDDOWN","ABS","LEN","UPPER","LOWER","TRIM","LEFT","RIGHT","MID","NOT","SQRT","POWER","INT","TRUNC","EXP","LN","MOD","CHAR","CODE","EXACT","PROPER","SUBSTITUTE","FIND","SEARCH","VALUE","ISNUMBER","ISTEXT","ISBLANK","ISERROR","YEAR","MONTH","DAY","WEEKDAY","DATE","DAYS"].forEach(function(n){ FUNCS[n].lift = true; });

/* functions this lab knows exist but doesn't run: give a clear message instead of #NAME? */
["FILTER","UNIQUE","SORT","SEQUENCE","LET","LAMBDA","HLOOKUP","XMATCH","MAXIFS","MINIFS","COUNTUNIQUE","AVERAGEA","ISBLANK","ISNUMBER","ISTEXT","ISERROR","INT","MOD","TRUNC","YEAR","MONTH","DAY","WEEKDAY","NETWORKDAYS","EDATE","EOMONTH","PROPER","CHOOSE","SUBTOTAL","SPLIT","JOIN","TEXTBEFORE","TEXTAFTER","TODAY","NOW","RAND","RANDBETWEEN","INDIRECT","OFFSET","SUMPRODUCT","TEXT","VALUE","DATE","SWITCH","TEXTJOIN","SUBSTITUTE","FIND","SEARCH","MID","QUERY","ARRAYFORMULA","IMPORTRANGE","STDEV","STDEV.S","MODE"].forEach(function(n){
  if (FUNCS[n]) return;
  FUNCS[n] = {sig:n+"( … )", min:0, fn:function(){ return E("#LAB", n+" is a real function, but this lab doesn’t run it yet. (Each challenge can be solved with the functions it teaches; for this one, try a real spreadsheet app.)"); }};
});

/* ---------- one-shot helper for tests and the lab ---------- */
FX.calc = function(formula, cells){
  var sh = new Sheet(cells || {});
  try { var p = parse(formula); var v = evaluate(p.ast, sh);
    if (v instanceof Arr && (v.rows() > 1 || v.cols() > 1)) return v; // a list: the caller reads v.data
    if (v instanceof Range) v = v.rows() === 1 && v.cols() === 1 ? v.at(0, 0) : E("#VALUE!", "This formula gives a whole range."); return isBlank(v) ? 0 : v; }
  catch (e){ if (e.fx) return E("#SYNTAX", e.message); throw e; }
};
FX.isErr = isErr; FX.isBlank = isBlank;

if (typeof module !== "undefined" && module.exports) module.exports = FX;
else root.FX = FX;
})(this);

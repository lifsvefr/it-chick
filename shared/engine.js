/* IT CHICK Academy · shared engine
   One registry (ICA) that every data file adds to, plus the store, text formatting,
   glossary pop-ups, sheets, mistake reports and the interactive exercise types.
   Written in plain ES5-style JavaScript so it runs on older phones and tablets. */
(function(){
"use strict";
var ICA = window.ICA = window.ICA || {};
ICA.version = "v275";   /* bump when lazy-loaded data changes, so phones fetch the new copy */
ICA.tracks = {}; ICA.units = []; ICA.unitById = {}; ICA.lessons = {}; ICA.codex = {}; ICA.terms = {}; ICA.bank = []; ICA.bankById = {}; ICA.books = {};
ICA.base = /\/(quests|arcade|codex|labs|forge|reader)\//.test(location.pathname) ? "../" : "./"; ICA.figs = [];  /* pages in a subfolder link home with ../ */

/* ---------- registry (used by data files) ---------- */
/* Preview tracks (preview:true) are hidden from learners. Open any page once with ?preview=1 to see them on that
   browser (?preview=0 hides them again). Used so the owner can review a new elective on the live site first. */
ICA.preview = (function(){ try {
  var m = location.search.match(/[?&]preview=([01])/);
  if (m) localStorage.setItem("itchick-preview", m[1]);
  return localStorage.getItem("itchick-preview") === "1";
} catch(e){ return false; } })();
ICA.hiddenTracks = {};
/* owner review: with ?preview=1, ?pilot=1 (default) loads the redone versions in data/preview/, ?pilot=0 the current ones */
ICA.pilot = (function(){ try { var m = location.search.match(/[?&]pilot=([01])/); if (m) localStorage.setItem("itchick-pilot", m[1]); return localStorage.getItem("itchick-pilot") !== "0"; } catch(e){ return true; } })();
ICA.addTrack = function(t){ if (t.preview && !ICA.preview){ ICA.hiddenTracks[t.id] = 1; return; } ICA.tracks[t.id] = t; };
ICA.addBooks = function(list){ list.forEach(function(b){ ICA.books[b.id] = b; }); };
ICA.addUnit = function(u){
  if (ICA.hiddenTracks[u.track]) return;   // units of a hidden preview track
  ICA.units.push(u); ICA.unitById[u.id] = u;
  (u.lessons||[]).forEach(function(l, i){ l.unit = u.id; l.n = i+1; ICA.lessons[l.id] = l; });
  if (u.codex) ICA.addCodex(u.codex, u.id);
  if (u.terms) ICA.addTerms(u.terms, u.id);
  if (u.bank) ICA.addBank(u.bank, u.id);
  /* unit checkpoint questions that never appear in lessons or the Arcade (Nov 2026): looked up by id only */
  (u.cpBank || []).forEach(function(q){ q.unit = u.id; q.cp = true; ICA.bankById[q.id] = q; });
};
/* the checkpoint's questions: the unit's own unseen set when it has one, else the older list of lesson-bank ids */
ICA.checkpointQs = function(uid){ var u = ICA.unitById[uid]; if (!u) return []; return (u.cpBank && u.cpBank.length ? u.cpBank : (u.checkpoint || []).map(function(id){ return ICA.bankById[id]; })).filter(Boolean); };
ICA.CP_PASS = 0.8;   /* the optional pass mark shown on the unit page */
ICA.addCodex = function(list, unit){ list.forEach(function(e){ if(unit && !e.unit) e.unit = unit; ICA.codex[e.id] = e; }); };
ICA.addTerms = function(list, unit){ list.forEach(function(t){ if(unit && !t.unit) t.unit = unit; ICA.terms[t.id] = t; }); };
ICA.addBank = function(list, unit){ list.forEach(function(q){ if(unit && !q.unit) q.unit = unit; ICA.bank.push(q); ICA.bankById[q.id] = q; }); };
ICA.lessonBank = function(lessonId){ return ICA.bank.filter(function(q){ return q.lesson === lessonId; }); };
ICA.unitLessons = function(uid){ var u = ICA.unitById[uid]; return u ? u.lessons : []; };

/* ---------- loading data files listed in the catalog ---------- */
/* capstones (Pass 25): one project per track, data/capstones.js; progress lives in lessonState(c.id) like a lesson's Apply */
ICA.capstones = {};
ICA.addCapstone = function(c){ ICA.capstones[c.track] = c; };
ICA.loadAll = function(base, done, opt){
  ICA.base = base; opt = opt || {};
  var files = ["data/tracks.js","data/books.js","data/audio-index.js","data/audio-listen.js","data/listen-credits.js","data/reader-index.js","data/capstones.js"].concat((window.ICA_CATALOG||{units:[]}).units.concat(ICA.preview ? (window.ICA_CATALOG||{}).preview || [] : []).map(function(u){ var sw = ICA.preview && ICA.pilot && ((window.ICA_CATALOG||{}).previewSwap||[]).indexOf(u) >= 0; return (sw ? "data/preview/" : "data/")+u+".js"; }));   /* previewSwap: with ?preview=1, a redone unit loads from data/preview/ instead of the live one */
  var total = files.length, n = 0, failed = [], finished = false, ui = null;
  /* a loading screen appears only if loading takes more than a moment */
  var showT = setTimeout(function(){ if (!finished) ui = ICA.loadingScreen(opt.pixel); upd(); }, 250);
  function upd(){ if (!ui) return; ui.querySelector("i").style.width = Math.round(100*n/total) + "%"; ui.querySelector(".lc").textContent = n + " / " + total; }
  function one(){ n++; upd(); if (n >= total && !finished){ finished = true; clearTimeout(showT);
    ICA.units.sort(function(a,b){ var ta = ICA.tracks[a.track] ? ICA.tracks[a.track].n : 99, tb = ICA.tracks[b.track] ? ICA.tracks[b.track].n : 99; return ta - tb || a.n - b.n; });
    done(failed);
    /* reload once if the sync brought in other data; the flag stays set through that reload so it can't loop */
    var reloading = false;
    if (ICA.syncOn()) ICA.syncNow({onChange:function(){ try { if (sessionStorage.getItem("itchick-synced-reload")) return; sessionStorage.setItem("itchick-synced-reload", "1"); } catch(e){} reloading = true; location.reload(); }}).then(function(){ if (!reloading) try { sessionStorage.removeItem("itchick-synced-reload"); } catch(e){} }).catch(function(){});
    if (ui){ ui.classList.add("out"); setTimeout(function(){ if (ui.parentNode) ui.parentNode.removeChild(ui); }, 260); } } }
  /* all files download at once; async=false keeps them running in list order */
  files.forEach(function(f){
    var s = document.createElement("script"); s.async = false; s.src = base + f + "?v=" + ICA.version;
    s.onload = one; s.onerror = function(){ failed.push(f); one(); };
    document.head.appendChild(s);
  });
};
ICA.loadingScreen = function(pixel){
  var d = document.createElement("div"); d.className = "loadscr" + (pixel ? " px" : ""); d.setAttribute("role", "status");
  d.innerHTML = '<img src="' + ICA.base + 'shared/mascot/' + (pixel ? 'pixel/mugi-px-think.webp' : 'think.webp') + '" alt="">' +
    '<b>' + (pixel ? 'LOADING…' : 'Getting your lessons ready…') + '</b><span class="lbar"><i></i></span><span class="lc small muted"></span>';
  document.body.appendChild(d); return d;
};

/* ---------- store (one key, safe when storage is blocked) ---------- */
var KEY = "itchick-academy-v1", mem = null;
function blank(){ return {v:1, idmap:1, tracks:[], lessons:{}, cards:{}, arcade:{best:{}}, reports:[], settings:{theme:"system", size:"normal", level:"starter"}, last:null, welcomed:false}; }
ICA.load = function(){
  if (mem) return mem;
  var s = null;
  try { s = JSON.parse(localStorage.getItem(KEY)); } catch(e){}
  mem = fill(s);
  return mem;
};
/* Dec 2026: the Social Science Primers and International Studies were reordered, and unit ids now match unit numbers.
   Saved progress (here or from Drive sync) is carried over once with this map (old id -> new id), all at once so swaps
   don't collide. Never edit this map; add a new version below it for any future move. */
var IDMAP1 = {e2u5:"e2u21", e2u6:"e2u22", e2u7:"e2u23", e2u8:"e2u24", e2u21:"e2u5", e2u22:"e2u6", e2u23:"e2u7", e2u24:"e2u8",
  e2u25:"e2u9", e2u26:"e2u10", e2u27:"e2u11", e2u28:"e2u12", e2u9:"e4u19", e2u10:"e4u20", e2u11:"e4u21", e2u12:"e4u22",
  e4u23:"e4u14", e4u14:"e4u16", e4u16:"e4u17", e4u17:"e4u18", e4u18:"e4u23", e4u19:"e4u24", e4u20:"e4u25", e4u21:"e4u26", e4u22:"e4u27"};
ICA.remapIds = function(s){
  if (!s || typeof s !== "object" || (s.idmap || 0) >= 1) return s;
  var re = /(^|[^A-Za-z0-9])(e2u(?:2[1-8]|[5-9]|1[0-2])|e4u(?:1[4-9]|2[0-3]))(?![0-9])/g, out = s;
  try { out = JSON.parse(JSON.stringify(s).replace(re, function(m, pre, id){ return pre + (IDMAP1[id] || id); })); } catch(e){ return s; }
  out.idmap = 1; return out;
};
function fill(s){
  var b = blank();
  if (!s || typeof s !== "object") return b;
  s = ICA.remapIds(s);
  for (var k in b){ if (s[k] === undefined) s[k] = b[k]; }
  for (var k2 in b.settings){ if (s.settings[k2] === undefined) s.settings[k2] = b.settings[k2]; }
  if (!s.arcade.best) s.arcade.best = {};
  return s;
}
ICA.save = function(quiet){ if (mem) mem.savedAt = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch(e){} if (!quiet && ICA.syncSoon) ICA.syncSoon(); };
ICA.replaceStore = function(obj, quiet){ mem = fill(obj); ICA.save(quiet); };
ICA.eraseAll = function(){ mem = blank(); mem.resetAt = Date.now(); try { localStorage.removeItem(KEY); } catch(e){} ICA.save(); };
/* ---------- Sync with Google Drive (optional) ----------
   Progress is saved as one small JSON file in the learner's own Google Drive "app data" folder (hidden, only this
   app's Google project can see it; drive.appdata scope). No server of ours. Sign-in tokens last about an hour and
   are kept for this browser tab only (sessionStorage); after that a tap on "Sync now" signs in again.
   Merging keeps progress from both sides: finished lessons, the further-along flashcards and Kanji Lab cards,
   high scores from both boards. Other things (settings, tracks) come from whichever device saved last. */
ICA.GCID = "857115958422-65tf8htsa74g8abl9fcv1dosgl4ff5oc.apps.googleusercontent.com";
var SKEY = "itchick-sync", SFILE = "it-chick-academy-progress.json", GSCOPE = "https://www.googleapis.com/auth/drive.appdata";
var syncing = false, syncT = null, gisP = null;
function smeta(){ try { return JSON.parse(localStorage.getItem(SKEY)) || {}; } catch(e){ return {}; } }
function ssave(m){ try { localStorage.setItem(SKEY, JSON.stringify(m)); } catch(e){} }
function gtok(){ try { var t = JSON.parse(sessionStorage.getItem("itchick-gtok")); return t && Date.now() < t.exp - 60000 ? t.tok : null; } catch(e){ return null; } }
ICA.syncOn = function(){ return !!smeta().on; };
function loadGIS(){
  if (window.google && google.accounts && google.accounts.oauth2) return Promise.resolve();
  if (gisP) return gisP;
  gisP = new Promise(function(res, rej){ var sc = document.createElement("script"); sc.src = "https://accounts.google.com/gsi/client"; sc.async = true; sc.onload = res; sc.onerror = function(){ gisP = null; rej(new Error("Couldn’t reach Google sign-in. Check your connection.")); }; document.head.appendChild(sc); });
  return gisP;
}
function signIn(consent){
  return loadGIS().then(function(){ return new Promise(function(res, rej){
    var tc = google.accounts.oauth2.initTokenClient({client_id:ICA.GCID, scope:GSCOPE,
      callback:function(r){ if (r.error) return rej(new Error(r.error === "access_denied" ? "Google sign-in was canceled." : r.error));
        try { sessionStorage.setItem("itchick-gtok", JSON.stringify({tok:r.access_token, exp:Date.now() + (+r.expires_in || 3600)*1000})); } catch(e){}
        res(r.access_token); },
      error_callback:function(e){ rej(new Error(e && e.type === "popup_closed" ? "The Google window was closed." : "Google sign-in didn’t open. Allow pop-ups for this site and try again.")); }});
    tc.requestAccessToken({prompt: consent ? "consent" : ""});
  }); });
}
function gfetch(url, opt, tok){
  opt = opt || {}; opt.headers = Object.assign({}, opt.headers || {}, {Authorization:"Bearer " + tok});
  return fetch(url, opt).then(function(r){ if (r.status === 401){ try { sessionStorage.removeItem("itchick-gtok"); } catch(e){} throw new Error("signin"); } if (!r.ok) throw new Error("Google Drive said " + r.status + "."); return r; });
}
var DRV = "https://www.googleapis.com/drive/v3", UPL = "https://www.googleapis.com/upload/drive/v3";
function driveGet(tok){
  return gfetch(DRV + "/files?spaces=appDataFolder&fields=files(id,name,modifiedTime)&q=" + encodeURIComponent("name='" + SFILE + "'"), {}, tok).then(function(r){ return r.json(); })
    .then(function(j){ var f = (j.files || [])[0]; if (!f) return {id:null, data:null};
      return gfetch(DRV + "/files/" + f.id + "?alt=media", {}, tok).then(function(r){ return r.json(); }).then(function(d){ return {id:f.id, data:d}; }).catch(function(e){ if (e.message === "signin") throw e; return {id:f.id, data:null}; }); });
}
function drivePut(tok, id, obj){
  var body = JSON.stringify(obj);
  if (id) return gfetch(UPL + "/files/" + id + "?uploadType=media", {method:"PATCH", headers:{"Content-Type":"application/json"}, body:body}, tok);
  var b = "ica" + Math.random().toString(36).slice(2), meta = JSON.stringify({name:SFILE, parents:["appDataFolder"]});
  return gfetch(UPL + "/files?uploadType=multipart", {method:"POST", headers:{"Content-Type":"multipart/related; boundary=" + b},
    body:"--" + b + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + meta + "\r\n--" + b + "\r\nContent-Type: application/json\r\n\r\n" + body + "\r\n--" + b + "--"}, tok);
}
/* ---- merging two stores ---- */
function isObj(x){ return x && typeof x === "object" && !Array.isArray(x); }
function deep(a, b){ // b wins on conflicts; keys from both kept
  if (!isObj(a) || !isObj(b)) return b === undefined ? a : b;
  var o = {}; Object.keys(a).forEach(function(k){ o[k] = a[k]; });
  Object.keys(b).forEach(function(k){ o[k] = (k in a) ? deep(a[k], b[k]) : b[k]; });
  return o;
}
function mergeMap(a, b, pick){ var o = {}; a = a || {}; b = b || {}; Object.keys(a).forEach(function(k){ o[k] = a[k]; }); Object.keys(b).forEach(function(k){ o[k] = (k in a) ? pick(a[k], b[k]) : b[k]; }); return o; }
function lessonPick(x, y){
  var m = deep(x, y); m.done = x.done && y.done ? Math.min(x.done, y.done) : (x.done || y.done || 0);
  m.learn = Math.max(+x.learn || 0, +y.learn || 0); if (x.card != null || y.card != null) m.card = Math.max(+x.card || 0, +y.card || 0);
  m.tries = mergeMap(x.tries, y.tries, function(p, q){ return Math.min(p, q); }); return m;
}
function cardPick(x, y){ var nx = +(x.n != null ? x.n : x.box || x.b || 0), ny = +(y.n != null ? y.n : y.box || y.b || 0);
  if (nx !== ny) return nx > ny ? x : y; return +(x.due || x.d || 0) >= +(y.due || y.d || 0) ? x : y; }
function latest(p, q){ return +p >= +q ? p : q; }
function boardMerge(a, b, key){ var seen = {}, all = (a || []).concat(b || []).filter(function(e){ var k = e.n + "|" + e.s + "|" + e.t; if (seen[k]) return false; seen[k] = 1; return true; });
  var low = key === "pairs"; all.sort(function(x, y){ return low ? x.s - y.s || x.t - y.t : y.s - x.s || x.t - y.t; }); return all.slice(0, 5); }
ICA.mergeStores = function(L, R){
  if (!isObj(R)) return L; if (!isObj(L)) return R;
  if (L.resetAt && (+R.savedAt || 0) < L.resetAt) return L;          // erased here after that copy was made
  if (R.resetAt && (+L.savedAt || 0) < R.resetAt) return R;
  var newer = (+R.savedAt || 0) > (+L.savedAt || 0) ? R : L, older = newer === R ? L : R;
  var m = deep(older, newer);
  m.lessons = mergeMap(L.lessons, R.lessons, lessonPick);
  m.cards = mergeMap(L.cards, R.cards, cardPick);
  var la = L.arcade || {}, ra = R.arcade || {};
  m.arcade = m.arcade || {};
  if (la.boards || ra.boards){ var bk = {}; Object.keys(la.boards || {}).concat(Object.keys(ra.boards || {})).forEach(function(k){ bk[k] = boardMerge((la.boards || {})[k], (ra.boards || {})[k], k); }); m.arcade.boards = bk; }
  m.arcade.miss = mergeMap(la.miss, ra.miss, latest);
  if (la.jp || ra.jp){ m.arcade.jp = m.arcade.jp || {}; m.arcade.jp.missed = mergeMap((la.jp || {}).missed, (ra.jp || {}).missed, latest); }
  var ld = la.daily || {}, rd = ra.daily || {}; if (ld.last || rd.last) m.arcade.daily = (+ld.last || 0) >= (+rd.last || 0) ? ld : rd;
  var lk = ((L.labs || {}).kanji || {}).c, rk = ((R.labs || {}).kanji || {}).c;
  if (lk || rk){ m.labs = m.labs || {}; m.labs.kanji = m.labs.kanji || {}; m.labs.kanji.c = mergeMap(lk, rk, cardPick); }
  var seenR = {}; m.reports = (L.reports || []).concat(R.reports || []).filter(function(x){ var k = JSON.stringify(x); if (seenR[k]) return false; seenR[k] = 1; return true; });
  m.welcomed = !!(L.welcomed || R.welcomed);
  return m;
};
/* ---- the sync itself ---- */
function stable(o){ return JSON.stringify(o, function(k, v){ if (k === "savedAt") return undefined; if (v && typeof v === "object" && !Array.isArray(v)){ var r = {}; Object.keys(v).sort().forEach(function(x){ r[x] = v[x]; }); return r; } return v; }); }
ICA.syncNow = function(o){
  o = o || {};
  if (syncing) return Promise.resolve();
  var tok = gtok();
  if (!tok && !o.interactive) return Promise.resolve("needs-signin");
  syncing = true; clearTimeout(syncT);
  var p = tok ? Promise.resolve(tok) : signIn(!smeta().on);
  return p.then(function(t){ tok = t; return driveGet(tok); }).then(function(rem){
    var local = ICA.load(), merged = ICA.mergeStores(local, ICA.remapIds(rem.data));
    /* "changed" means the learner's data really changed: ignore the save time and key order (both always differ),
       or every sync looks like a change and the page reloads itself over and over (fixed 2 Dec 2026) */
    var changed = stable(merged) !== stable(ICA.mergeStores(local, JSON.parse(JSON.stringify(local))));   /* local, put through the same merge, so empty fields the merge adds don't count */
    merged.savedAt = Date.now();
    ICA.replaceStore(merged, true);
    return drivePut(tok, rem.id, merged).then(function(){ var m = smeta(); m.on = true; m.last = Date.now(); ssave(m); syncing = false; if (changed && o.onChange) o.onChange(); return "ok"; });
  }).catch(function(e){ syncing = false; if (e.message === "signin" && !o.interactive) return "needs-signin"; throw e; });
};
ICA.syncOff = function(){ var m = smeta(); m.on = false; ssave(m); try { sessionStorage.removeItem("itchick-gtok"); } catch(e){} };
ICA.syncSoon = function(){ if (!ICA.syncOn() || !gtok() || !navigator.onLine) return; clearTimeout(syncT); syncT = setTimeout(function(){ ICA.syncNow({}).catch(function(){}); }, 15000); };
document.addEventListener("visibilitychange", function(){ if (document.hidden && syncT && gtok()){ clearTimeout(syncT); syncT = null; ICA.syncNow({}).catch(function(){}); } });
ICA.syncLabel = function(){ var m = smeta(); return m.last ? "Last synced " + new Date(m.last).toLocaleString([], {dateStyle:"medium", timeStyle:"short"}) : "Not synced yet"; };


ICA.lessonState = function(id){ var st = ICA.load(); if (!st.lessons[id]) st.lessons[id] = {learn:0, tries:{}, apply:{}, check:null, done:0}; return st.lessons[id]; };
ICA.lessonDone = function(id){ var st = ICA.load().lessons[id]; return !!(st && st.done); };
ICA.unitProgress = function(uid){ var ls = ICA.unitLessons(uid), d = 0; ls.forEach(function(l){ if (ICA.lessonDone(l.id)) d++; }); return {done:d, total:ls.length}; };
/* the completion hook (Dec 2026): the lesson page calls this the moment a lesson is finished for the first time (its done
   time was just set). It pays the arcade's play tokens (shared/prizes.js ICAPrizes.lessonDone: +1 for the lesson, +3 when
   this lesson finished its whole unit; each id pays once, and lessons finished before tokens existed never pay). */
ICA.lessonCompleted = function(id){
  try {
    var P = window.ICAPrizes, l = ICA.lessons && ICA.lessons[id]; if (!P || !P.lessonDone || !l) return 0;
    var p = ICA.unitProgress(l.unit);
    return P.lessonDone(id, p.total && p.done >= p.total ? l.unit : null);
  } catch(e){ return 0; }
};

/* ---------- theme & text size (call as early as possible) ---------- */
ICA.applySettings = function(){
  var st = ICA.load().settings, r = document.documentElement;
  if (st.theme === "light" || st.theme === "dark") r.setAttribute("data-theme", st.theme); else r.removeAttribute("data-theme");
  if (st.size && st.size !== "normal") r.setAttribute("data-size", st.size); else r.removeAttribute("data-size");
};

/* ---------- helpers ---------- */
ICA.esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
ICA.shuffle = function(a){ a = a.slice(); for (var i = a.length-1; i > 0; i--){ var j = Math.floor(Math.random()*(i+1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
ICA.$ = function(s, el){ return (el||document).querySelector(s); };
ICA.$$ = function(s, el){ return Array.prototype.slice.call((el||document).querySelectorAll(s)); };
ICA.today = function(){ var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };

/* Inline formatting:
   **bold**  *italic*  `code`  [[termId]] or [[termId|shown text]] (glossary pop-up)
   {{entryId|shown text}} (link to a Codex entry)   [text](https://link)  <kbd>Ctrl</kbd> via [[kbd:Ctrl]] */
/* A glossary term written mid-sentence starts with a small letter ("a sample"), unless it is a name (Zotero, Wi-Fi). */
ICA.KEEPCAP = /^(Bluetooth|Finder|Wikipedia|JavaScript|Lighthouse|PowerShell|Git|GitHub|Python|Zotero|Boolean|Likert|Hawthorne|Sapir|Thomas|Davis|McDonaldization|Malthusian|Gini|Verstehen|NaN|None|ShareAlike|NonCommercial|NoDerivatives|Mbps|Wi-Fi|Task Manager|Fast Startup|File Explorer|File History|Time Machine|Recycle Bin|Creative Commons|Content Credentials|Undo Send|Reply All|GitHub Pages|Core Web Vitals|Open Graph|Stack Overflow|Journal Impact Factor|Zotero Connector|Human Development Index)\b/;
ICA.termInSentence = function(term, before){
  var plain = String(before || "").replace(/<[^>]*>/g, "").replace(/\s+$/, "");
  if (!/[A-Za-z0-9]/.test(plain) || /[.!?:]["\u201d\u2019')]*$/.test(plain)) return term;   // start of a sentence, item or cell
  if (!/^[A-Z][a-z]/.test(term) || ICA.KEEPCAP.test(term)) return term;
  return term.charAt(0).toLowerCase() + term.slice(1);
};
/* a Codex link (Dec 2026): a small book icon before the title, so "Task Manager (Task Manager and Activity Monitor)"
   reads as a link to a Codex page, not a repeated word. The icon is glued to the first word so it never ends a line. */
ICA.BOOK_ICON = '<svg class="xi" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 3.6C6.6 2.6 4.6 2.2 2 2.4v9.8c2.6-.2 4.6.2 6 1.2 1.4-1 3.4-1.4 6-1.2V2.4c-2.6-.2-4.6.2-6 1.2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 3.6v9.8" stroke="currentColor" stroke-width="1.5"/></svg>';
ICA.xref = function(id, label){
  var m = (label.indexOf("<") < 0 && /^(\S+)([\s\S]*)$/.exec(label)) || [label, "", label];   // label with markup: icon alone
  var name = label.replace(/<rt>[\s\S]*?<\/rt>/g, "").replace(/<[^>]*>/g, "").replace(/\u0000\d+\u0000/g, "").replace(/"/g, "&quot;");
  return '<a class="xref" href="'+ICA.base+'codex/index.html#'+id+'" aria-label="Codex: '+name+'" title="Open this page in the Codex"><span class="xg">'+ICA.BOOK_ICON+m[1]+'</span>'+m[2]+'</a>';
};
ICA.JA = /[\u3005\u3006\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff01-\uff60][\u3000-\u303f\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff01-\uff60]*/g;
ICA.md = function(s){
  var codes = [], out = ICA.esc(s);
  out = out.replace(/`([^`]+)`/g, function(m, c){ codes.push(c); return "\u0000"+(codes.length-1)+"\u0000"; });
  out = out.replace(/\[\[kbd:([^\]]+)\]\]/g, "<kbd>$1</kbd>");
  out = out.replace(/\*\*((?:[^*\n]|\*(?!\*))+?)(\*?)\*\*(?!\*)/g, function(m, c, x){ var odd = !(c.split("*").length % 2); if (x && !odd) return "<b>"+c+"</b>*"; if (!x && odd && c.charAt(0) === "*") return "*<b>"+c.slice(1)+"</b>"; return "<b>"+c+x+"</b>"; });   /* "*Mei is **happy***": the last * closes the italic */   /* italics may sit inside bold: **ふ (*fu*)** */
  out = out.replace(/(^|[\s(\u201c"'\u2014\u2013\/-]|<b>)\*([^*\s](?:[^*]*?[^*\s])?)\*(?=[\s.,;:!?()\u201d"'\u2019\u2014\u2013\/\u2026-]|<\/b>|$)/g, "$1<i>$2</i>");   /* "(" too: APA "*Journal, 14*(2)" */
  out = out.replace(/\[([^\[\]<>]+)\]\{([^{}<>]+)\}/g, '<ruby lang="ja">$1<rt>$2</rt></ruby>');   // furigana: [漢字]{かんじ}
  out = out.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, function(m, id, shown, at, all){
    var t = ICA.terms[id]; var label = shown || (t ? ICA.termInSentence(t.term, all.slice(0, at)) : id.replace(/-/g, " "));
    if (!t && ICA.units && ICA.units.length) return label;   // term not built yet: plain words
    label = String(label).replace(/\[([^\[\]<>]+)\]\{([^{}<>]+)\}/g, '<ruby lang="ja">$1<rt>$2</rt></ruby>');   /* a term name with furigana: タメ[口]{ぐち} */
    return '<button type="button" class="term" data-term="'+id+'">'+label+'</button>';
  });
  out = out.replace(/\{\{([a-z0-9-]+)(?:\|([^}]+))?\}\}/g, function(m, id, shown){
    var e = ICA.codex[id]; var label = shown || (e ? e.title : id.replace(/-/g, " "));
    if (!e && ICA.units && ICA.units.length) return label;   // entry not built yet: plain words, no broken link
    return ICA.xref(id, String(label).replace(/\[([^\[\]<>]+)\]\{([^{}<>]+)\}/g, '<ruby lang="ja">$1<rt>$2</rt></ruby>'));
  });
  out = out.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  out = out.replace(/\n/g, "<br>");
  out = out.split(/(<[^>]*>)/).map(function(seg){   // mark Japanese text so devices pick Japanese glyphs
    return seg.charAt(0) === "<" ? seg : seg.replace(ICA.JA, '<span lang="ja">$&</span>');
  }).join("");
  out = out.replace(/\u0000(\d+)\u0000/g, function(m, i){ return "<code>"+codes[+i].replace(/(&(?:[a-z]+|#\d+);)|([_\/.,=])(?=[^\s])/g, function(m, ent, ch){ return ent ? ent : ch+"<wbr>"; })+"</code>"; });   // let long code words break at sensible points
  return out;
};

/* Block content (lessons and Codex entries share this):
   "paragraph" · {h:"subheading"} · {list:[]} · {ol:[]} · {table:[[head...],[row...]]}
   {tip:""} {warn:""} {key:""} (big idea) · {ex:"", label:""} (example, \n allowed)
   {fig:"<svg>…</svg>", alt:"", cap:""} · {lead:""} */
ICA.blocks = function(list){
  return (list||[]).map(function(b){
    if (typeof b === "string") return "<p>"+ICA.md(b)+"</p>";
    if (b.h) return "<h3>"+ICA.md(b.h)+"</h3>";
    if (b.lead) return '<p class="lead">'+ICA.md(b.lead)+"</p>";
    if (b.list) return "<ul>"+b.list.map(function(x){ return "<li>"+ICA.md(x)+"</li>"; }).join("")+"</ul>";
    if (b.ol) return "<ol>"+b.ol.map(function(x){ return "<li>"+ICA.md(x)+"</li>"; }).join("")+"</ol>";
    if (b.table){ var hd = b.table[0], t = '<div class="tw" tabindex="0"><table class="c'+hd.length+'">'; b.table.forEach(function(r, i){ t += "<tr>"+r.map(function(c, j){ return i ? '<td data-l="'+ICA.esc(String(hd[j]||"").replace(/\[([^\[\]]+)\]\{([^{}]+)\}/g,"$1").replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g,"$1").replace(/\{\{[^|}]+\|([^}]+)\}\}/g,"$1").replace(/[*`]/g,""))+'">'+ICA.md(c)+"</td>" : "<th>"+ICA.md(c)+"</th>"; }).join("")+"</tr>"; }); return t+"</table></div>"; }
    if (b.tip) return '<div class="callout tip"><b class="h">Tip</b>'+ICA.md(b.tip)+"</div>";
    if (b.warn) return '<div class="callout warn"><b class="h">Watch out</b>'+ICA.md(b.warn)+"</div>";
    if (b.key) return '<div class="callout key"><b class="h">Big idea</b>'+ICA.md(b.key)+"</div>";
    if (b.ex) return '<div class="callout ex"><b class="h">'+ICA.esc(b.label||"Example")+"</b>"+(b.listen ? listenBtn(b.listen) : "")+(b.mono ? "<pre>"+ICA.esc(b.ex)+"</pre>" : ICA.md(b.ex))+"</div>";
    if (b.terms) return '<dl class="keyterms">'+b.terms.map(function(id){ var t = ICA.terms[id]; return t ? '<dt><button type="button" class="term" data-term="'+id+'">'+ICA.md(t.term)+'</button></dt><dd>'+ICA.md(t.def)+'</dd>' : ""; }).join("")+'</dl>';
    if (b.look) return '<div class="callout look"><b class="h">Look for these while you read</b><ol>'+b.look.map(function(x){ return "<li>"+ICA.md(x)+"</li>"; }).join("")+'</ol></div>';
    if (b.beyond) return '<div class="callout beyond"><b class="h">Beyond the book</b>'+ICA.md(b.beyond)+'</div>';
    if (b.fix) return '<div class="callout fix"><b class="h">Textbook check</b>'+ICA.md(b.fix)+'</div>';
    if (b.code !== undefined){ var cid = "cb" + Math.random().toString(36).slice(2, 8); ICA.codes = ICA.codes || {}; ICA.codes[cid] = b.code;
      /* a lab link is the main action: on a phone it gets its own full-width row under the label, Copy stays small (Dec 2026) */
      return '<figure class="codeblk'+(/output|console|printout/i.test(b.label || "") ? ' out' : '')+(b.weblab || b.pylab ? ' haslab' : '')+'"><figcaption><span class="cbl">'+ICA.esc(b.label || ({html:"HTML", css:"CSS", js:"JavaScript", sh:"Command line", py:"Python", r:"R", sql:"SQL", txt:"Text"}[b.lang] || "Code"))+'</span><span class="cbtns">'+(b.weblab ? '<a class="cblab" href="'+ICA.base+'labs/web.html#'+ICA.esc(b.weblab)+'"'+(b.weblab === "wl-scratch" && /^(html|css|js)$/.test(b.lang) ? ' data-wlload="'+cid+'" data-wllang="'+b.lang+'"' : '')+'>Try in Web Lab →</a>' : '')+(b.pylab ? '<a class="cblab" href="'+ICA.base+'labs/python.html#scratch" data-pyload="'+cid+'">Try in Python Lab →</a>' : '')+'<button type="button" data-copycode="'+cid+'">Copy</button></span></figcaption><pre><code class="lang-'+ICA.esc(b.lang || "txt")+'">'+ICA.esc(b.code)+'</code></pre>'+(b.cap ? '<p class="small muted">'+ICA.md(b.cap)+'</p>' : '')+'</figure>'; }
    if (b.lab === "speak") return speakLink(b);
    if (b.lab === "design") return designLink(b);
    if (b.lab === "write") return writeLink(b);
    if (b.lab && /^kl-/.test(b.lab)) return '<a class="callout labcall" href="'+ICA.base+'labs/kanji.html#'+ICA.esc(b.lab)+'"><b class="h">🀄 Practice in the Kanji Lab</b><span>'+ICA.md(b.t || "Daily spaced review")+' →</span></a>';
    if (b.lab && /^dl-/.test(b.lab)) return '<a class="callout labcall" href="'+ICA.base+'labs/data.html#'+ICA.esc(b.lab)+'"><b class="h">📈 Practice in the Data Lab</b><span>'+ICA.md(b.t || "Try it with real data")+' →</span></a>';
    if (b.lab && /^cl-/.test(b.lab)) return '<a class="callout labcall" href="'+ICA.base+'labs/cite.html#'+ICA.esc(b.lab)+'"><b class="h">📚 Practice in the Citation Lab</b><span>'+ICA.md(b.t || "Build a real reference")+' →</span></a>';
    if (b.lab && /^pl-/.test(b.lab)) return '<a class="callout labcall" href="'+ICA.base+'labs/python.html#'+ICA.esc(b.lab)+'"><b class="h">🐍 Practice in the Python Lab</b><span>'+ICA.md(b.t || "Try it for real")+' →</span></a>';
    if (b.lab) return /^wl-/.test(b.lab) ? '<a class="callout labcall" href="'+ICA.base+'labs/web.html#'+ICA.esc(b.lab)+'"><b class="h">🌐 Practice in the Web Lab</b><span>'+ICA.md(b.t || "Try it live")+' →</span></a>' : '<a class="callout labcall" href="'+ICA.base+'labs/formula.html#'+ICA.esc(b.lab)+'"><b class="h">🧮 Practice in the Formula Lab</b><span>'+ICA.md(b.t || "Try it on a real practice sheet")+' →</span></a>';
    if (b.fig) return ICA.figHTML(b);
    return "";
  }).join("");
};

/* One diagram: {fig:"<svg viewBox=…>…</svg>", alt:"what it shows", cap:"optional caption"}. Lesson/Codex blocks and
   exercises (Try, bank, cpBank items carry the same three fields) share it. Tap to enlarge; cls adds a class to <figure>. */
ICA.figHTML = function(b, cls){
  var fid = ICA.figs.push(b) - 1;
  return '<figure'+(cls ? ' class="'+cls+'"' : '')+'><button type="button" class="figzoom" data-fig="'+fid+'" aria-label="Enlarge diagram: '+ICA.esc(b.alt||b.cap||"")+'"><span class="figscroll">'+b.fig+'</span><span class="hint">Tap to enlarge</span></button>'+(b.cap?"<figcaption>"+ICA.md(b.cap)+"</figcaption>":"")+"</figure>";
};
/* exercise figure (shown between the question and the options); "" when the item has none */
ICA.exFig = function(ex){ return ex && typeof ex.fig === "string" && ex.fig.indexOf("<svg") > -1 ? ICA.figHTML(ex, "exfig") : ""; };
/* An item with a figure whose options are all short labels ("A", "B", "Both", "Layout C"): the options name parts of
   the picture, so they keep the order the writer gave and sit side by side. */
ICA.labelOpts = function(ex){ return !!(ex && ex.fig && (ex.options || []).length && ex.options.every(function(o){ return String(o.t || "").replace(/[*`_]/g, "").trim().length <= 12; })); };
/* the fields a bank / checkpoint item passes on when it is shown as an exercise */
ICA.figFields = function(q, ex){ if (q && q.fig){ ex.fig = q.fig; ex.alt = q.alt; ex.cap = q.cap; } return ex; };

/* ---------- toast, sheet, glossary pop-up ---------- */
var toastT;
/* Mugi, the academy's guide. mood: hello | think | oops | yay | tip | sleepy */
ICA.MUGI_ALT = {hello:"Mugi waving hello", think:"Mugi thinking, hand on chin", oops:"Mugi wincing with a sweat drop", yay:"Mugi cheering with sparkly eyes", tip:"Mugi raising one finger to explain", sleepy:"Mugi dozing off"};
/* opt.say: the lines Mugi speaks for this bubble, when its text changes from time to time (a lesson title, a count):
   recorded fixed lines that carry the same message. Without it, the bubble's own paragraphs are spoken. */
ICA.mugi = function(mood, html, opt){
  opt = opt || {};
  var say = opt.say ? ' data-say-lines="'+ICA.esc(opt.say.join("\u0001"))+'"' : '';
  return '<div class="mugi'+(opt.small ? " sm" : "")+(opt.cls ? " "+opt.cls : "")+'"><img src="'+ICA.base+'shared/mascot/'+mood+'.webp" alt="'+ICA.MUGI_ALT[mood]+'" width="'+(opt.small ? 64 : 96)+'" loading="lazy"><div class="bubble"'+say+'>'+html+'</div></div>';
};
ICA.toast = function(msg){
  var t = ICA.$(".toast"); if (!t){ t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function(){ t.hidden = true; }, 2200);
};
var lastFocus = null, sheetN = 0;
/* a bottom sheet: a native <dialog> opened with showModal(), so the page behind it is inert, focus stays inside and
   Escape closes it. The dialog is named by the sheet's first heading (aria-labelledby). */
ICA.sheet = function(html, onOpen){
  ICA.closeSheet();
  if (ICA.onSheet) ICA.onSheet(true);     // e.g. the Arcade pauses a game clock
  lastFocus = document.activeElement;
  var bg = document.createElement("dialog"); bg.className = "sheetbg"; bg.id = "sheetbg";
  bg.innerHTML = '<div class="sheet"><button class="iconbtn x" data-close aria-label="Close">✕</button>'+html+'</div>';
  document.body.appendChild(bg);
  var h = bg.querySelector("h2, h1, h3"); if (h){ if (!h.id) h.id = "sheet-h" + (++sheetN); bg.setAttribute("aria-labelledby", h.id); }
  bg.addEventListener("click", function(e){ if (e.target === bg || e.target.closest("[data-close]")) ICA.closeSheet(); });
  bg.addEventListener("cancel", function(e){ e.preventDefault(); ICA.closeSheet(); });   // Escape
  if (bg.showModal){ try { bg.showModal(); } catch(x){ bg.setAttribute("open", ""); } } else { bg.setAttribute("open", ""); bg.setAttribute("role", "dialog"); bg.setAttribute("aria-modal", "true"); }
  var f = bg.querySelector("button,input,textarea,select,a"); if (f) f.focus();
  if (onOpen) onOpen(bg.querySelector(".sheet"));
  return bg.querySelector(".sheet");
};
ICA.closeSheet = function(){ var b = document.getElementById("sheetbg"); if (b){ try { if (b.open && b.close) b.close(); } catch(x){} b.parentNode.removeChild(b); setTimeout(function(){ if (ICA.autoSay) ICA.autoSay(); }, 200); if (lastFocus && lastFocus.focus) lastFocus.focus(); if (ICA.onSheet) ICA.onSheet(false); } };
ICA.closePop = function(){ var p = ICA.$(".pop"); if (p) p.parentNode.removeChild(p); };
ICA.showTerm = function(id){
  ICA.closePop();
  var t = ICA.terms[id]; if (!t) return;
  var p = document.createElement("div"); p.className = "pop"; p.setAttribute("role","dialog"); p.setAttribute("aria-label", t.term);
  p.innerHTML = '<div class="spread"><span class="t">'+ICA.md(t.term)+'</span><button class="iconbtn" data-closepop aria-label="Close">✕</button></div><div>'+ICA.md(t.def)+'</div>'+
    (t.codex && ICA.codex[t.codex] ? '<a class="btn small" href="'+ICA.base+'codex/index.html#'+t.codex+'">Open “'+ICA.esc(ICA.codex[t.codex].title)+'” in the Codex</a>' : "");
  document.body.appendChild(p);
  var c = p.querySelector("[data-closepop]"); c.focus();
};
document.addEventListener("click", function(e){
  var t = e.target.closest ? e.target.closest("[data-term]") : null;
  if (t){ e.preventDefault(); ICA.showTerm(t.getAttribute("data-term")); return; }
  if (e.target.closest && e.target.closest("[data-closepop]")){ ICA.closePop(); return; }
  var fz = e.target.closest ? e.target.closest("[data-fig]") : null;
  if (fz){ var f = ICA.figs[+fz.getAttribute("data-fig")]; if (f){ ICA.sheet('<h2>'+ICA.esc(f.cap ? f.cap.replace(/[*`]/g,"") : "Diagram")+'</h2><div class="row"><button class="btn small" data-zoom="1">Fit</button><button class="btn small" data-zoom="1.6">Bigger</button><button class="btn small" data-zoom="2.4">Biggest</button></div><div class="zoomview">'+f.fig+'</div><p class="small muted">On a phone you can also turn it sideways or pinch to zoom.</p>', function(sh){ sh.addEventListener("click", function(ev){ var z = ev.target.closest("[data-zoom]"); if (z) sh.querySelector(".zoomview").style.setProperty("--zw", (+z.getAttribute("data-zoom")*100)+"%"); }); }); } return; }
  if (ICA.$(".pop") && !(e.target.closest && e.target.closest(".pop"))) ICA.closePop();
});
document.addEventListener("keydown", function(e){ if (e.key === "Escape"){ ICA.closePop(); ICA.closeSheet(); } });

/* ---------- report a mistake ---------- */
ICA.report = function(where){
  ICA.sheet('<h2>Report a mistake</h2><p class="muted">Tell us what looks wrong or confusing. Your note is saved on this device, in Progress on the desk, where you can copy all your notes at once.</p><p class="small"><b>Where:</b> '+ICA.esc(where)+'</p><label class="lb" for="repnote">What’s wrong?</label><textarea id="repnote" placeholder="For example: step 3 says Settings, but my phone calls it Preferences."></textarea><div class="row"><button class="btn primary" id="repsave">Save note</button><button class="btn ghost" data-close>Cancel</button></div>', function(sh){
    sh.querySelector("#repsave").addEventListener("click", function(){
      var note = sh.querySelector("#repnote").value.trim();
      if (!note){ sh.querySelector("#repnote").focus(); return; }
      var st = ICA.load(); st.reports.push({where:where, note:note, ts:Date.now()}); ICA.save();
      ICA.closeSheet(); ICA.toast("Saved. Thank you!");
    });
  });
};

/* ---------- Settings (every page): display, text size, sound, backup / restore, erase (short, no progress) ---------- */
/* "All voices" scales Mugi and Everyone else (heard = all voices x that slider): show what each one actually plays at */
function effVol(sh){
  var V = (ICA.load().settings || {}).vol || {}, g = function(k){ return V[k] == null ? 100 : +V[k]; }, all = g("voice");
  ICA.$$("input[data-vol]", sh).forEach(function(r){ var k = r.getAttribute("data-vol"), v = g(k), sub = k === "mugi" || k === "cast";
    r.style.setProperty("--v", v + "%"); r.style.setProperty("--e", (sub ? all * v / 100 : v) + "%"); });   // the track: dark up to what you hear, pale up to the setting
  ICA.$$("[data-eff]", sh).forEach(function(el){ var v = g(el.getAttribute("data-eff")), n = Math.round(all * v / 100), o = el.parentNode;
    el.textContent = all >= 100 || !v ? "" : "→ " + (n ? n + "%" : "off");
    o.setAttribute("title", el.textContent ? "Plays at " + (n ? n + "%" : "0%") + ": All voices (" + all + "%) × this (" + v + "%)" : ""); });
}
/* ---------- Use offline: save the whole app in this browser (Settings) ----------
   tools/build_offline.py writes offline.json (every file, grouped core / audio / labs, with a short hash). Saving puts the
   files in the same cache the service worker (sw.js) reads when the signal is weak or gone. Only changed files are fetched
   again; the hashes already saved live in the cache itself (__offline_meta.json), the choices in localStorage. */
ICA.offline = (function(){
  var CACHE = "itchick-v19", PREF = "itchick-offline", META = "__offline_meta.json", busy = null, listeners = [];
  var ok = typeof caches !== "undefined" && "serviceWorker" in navigator;
  function abs(p){ return new URL(ICA.base + p, location.href).href.split("?")[0]; }
  function pref(v){ try { if (v) localStorage.setItem(PREF, JSON.stringify(v)); return JSON.parse(localStorage.getItem(PREF) || "null") || {}; } catch(e){ return v || {}; } }
  function meta(c, v){ return v ? c.put(abs(META), new Response(JSON.stringify(v), {headers:{"Content-Type":"application/json"}})) : c.match(abs(META)).then(function(r){ return r ? r.json() : {}; }).catch(function(){ return {}; }); }
  function list(){ return fetch(ICA.base + "offline.json", {cache:"no-store"}).then(function(r){ if (!r.ok) throw new Error("list"); return r.json(); }); }
  function emit(s){ busy = s; listeners.forEach(function(f){ try { f(s); } catch(e){} }); }
  function mb(n){ return n >= 1e9 ? (n/1e9).toFixed(1) + " GB" : Math.max(1, Math.round(n/1e6)) + " MB"; }
  function want(p){ return ["core"].concat(p.audio ? ["audio"] : [], p.labs ? ["labs"] : [], p.reader ? ["reader"] : []); }
  // Download every file in the chosen groups whose hash changed; drop files from groups no longer chosen.
  function sync(quiet){
    if (!ok) return Promise.reject(new Error("unsupported"));
    if (busy && busy.running) return Promise.resolve();
    var p = pref(), done = 0, bytes = 0, fails = 0;
    emit({running:true, quiet:quiet, done:0, total:0});
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function(){});
    return Promise.all([list(), caches.open(CACHE)]).then(function(a){
      var L = a[0], c = a[1];
      return meta(c).then(function(have){
        have = have || {}; var keep = {}, todo = [], total = 0, drop = [];
        want(p).forEach(function(g){ (L.groups[g] || []).forEach(function(f){ keep[f[0]] = 1; if (have[f[0]] !== f[1]){ todo.push(f); total += f[2]; } }); });
        Object.keys(have).forEach(function(k){ if (!keep[k]) drop.push(k); });
        emit({running:true, quiet:quiet, done:0, total:total, files:todo.length});
        var i = 0, since = 0;
        function next(){
          if (i >= todo.length) return Promise.resolve();
          var f = todo[i++];
          return fetch(ICA.base + f[0], {cache:"no-store"}).then(function(r){
            if (!r.ok) throw new Error(r.status);
            return c.put(abs(f[0]), r).then(function(){ have[f[0]] = f[1]; });
          }).catch(function(){ fails++; }).then(function(){
            bytes += f[2]; done++; emit({running:true, quiet:quiet, done:bytes, total:total, files:todo.length, n:done});
            if (++since >= 250){ since = 0; return meta(c, have).then(next); }
            return next();
          });
        }
        var lanes = []; for (var k = 0; k < (quiet ? 3 : 6); k++) lanes.push(next());
        return Promise.all(lanes).then(function(){
          return Promise.all(drop.map(function(k){ delete have[k]; return c.delete(abs(k)); }));
        }).then(function(){ return meta(c, have); }).then(function(){
          var q = pref(); q.on = true; q.ver = L.version; q.date = Date.now(); q.size = want(q).reduce(function(s, g){ return s + (L.groups[g] || []).reduce(function(t, f){ return t + f[2]; }, 0); }, 0); q.fails = fails; pref(q);
          emit({running:false, fails:fails});
        });
      });
    }).catch(function(e){ emit({running:false, error:true}); throw e; });
  }
  function remove(){
    return caches.open(CACHE).then(function(c){ return meta(c).then(function(have){
      return Promise.all(Object.keys(have || {}).map(function(k){ return c.delete(abs(k)); })).then(function(){ return c.delete(abs(META)); });
    }); }).then(function(){ pref({}); try { localStorage.removeItem(PREF); } catch(e){} emit({running:false}); });
  }
  // When the app opens with a signal, quietly fetch whatever changed since the last save.
  if (ok) window.addEventListener("load", function(){ setTimeout(function(){
    var p = pref(); if (!p.on || navigator.onLine === false) return;
    list().then(function(L){ if (L.version !== p.ver) sync(true).catch(function(){}); }).catch(function(){});
  }, 8000); });
  function draw(box){
    if (!box) return;
    if (!ok){ box.innerHTML = '<p class="small muted">This browser can’t save the app for offline use.</p>'; return; }
    var p = pref();
    function render(s){
      s = s || busy || {};
      var on = !!p.on, run = s.running && !s.quiet, pct = s.total ? Math.round(100 * s.done / s.total) : 0;
      var status = run ? (s.total ? 'Saving… ' + pct + '% (' + mb(s.done) + ' of ' + mb(s.total) + ')' : 'Checking what to save…')
        : s.error ? 'Couldn’t reach the server. Try again when you have a signal.'
        : on ? 'Saved on this device' + (p.size ? ' · ' + mb(p.size) : '') + (p.date ? ' · last updated ' + new Date(p.date).toLocaleDateString(undefined, {day:"numeric", month:"short"}) : '') + (p.fails ? ' · ' + p.fails + ' files didn’t download, so tap Update' : '') + '.'
        : 'Not saved yet. Pages you’ve opened before may still work offline.';
      box.innerHTML = '<p class="small muted">Save IT CHICK Academy on this device so lessons, the story and the labs work offline. Your progress is always kept on the device; Drive sync catches up when you’re back online.</p>' +
        '<div class="stack offpick">' +
        '<label class="chk"><input type="checkbox" checked disabled> Lessons, story, pictures <span class="small muted">· about 55 MB</span></label>' +
        '<label class="chk"><input type="checkbox" id="off-audio"' + (p.audio ? ' checked' : '') + (run ? ' disabled' : '') + '> Voice audio <span class="small muted">· about 314 MB</span></label>' +
        '<label class="chk"><input type="checkbox" id="off-labs"' + (p.labs ? ' checked' : '') + (run ? ' disabled' : '') + '> Coding labs: Python, SQL and R <span class="small muted">· about 62 MB</span></label>' +
        '<label class="chk"><input type="checkbox" id="off-reader"' + (p.reader ? ' checked' : '') + (run ? ' disabled' : '') + '> Books in the Reader <span class="small muted">· about 206 MB</span></label></div>' +
        (run ? '<progress max="100" value="' + pct + '" aria-label="Saving for offline use"></progress>' : '') +
        '<p class="small" role="status">' + status + '</p>' +
        '<div class="row"><button class="btn small" id="off-go"' + (run ? ' disabled' : '') + '>' + (on ? 'Update offline copy' : 'Save for offline use') + '</button>' + (on && !run ? '<button class="btn small ghost" id="off-rm">Remove offline copy</button>' : '') + '</div>' +
        '<p class="small muted">On iPhone and iPad, add the app to your Home Screen (Share → Add to Home Screen) and open it from there: Safari can clear saved website data after about a week without a visit.</p>';
      var go = box.querySelector("#off-go"), rm = box.querySelector("#off-rm"), A = box.querySelector("#off-audio"), B = box.querySelector("#off-labs"), RB = box.querySelector("#off-reader");
      if (RB) RB.onchange = function(){ p.reader = RB.checked; pref(p); };
      if (A) A.onchange = function(){ p.audio = A.checked; pref(p); };
      if (B) B.onchange = function(){ p.labs = B.checked; pref(p); };
      if (go) go.onclick = function(){ p.audio = A.checked; p.labs = B.checked; p.reader = RB && RB.checked; pref(p); sync(false).then(function(){ p = pref(); ICA.toast(p.fails ? "Saved, but some files didn’t download. Tap Update to try again." : "Saved for offline use."); }).catch(function(){}); };
      if (rm) rm.onclick = function(){ remove().then(function(){ p = {}; render({}); ICA.toast("Offline copy removed."); }); };
    }
    listeners = [function(s){ if (document.body.contains(box)) { p = pref(); render(s); } }];
    render();
  }
  return {sync:sync, remove:remove, draw:draw, pref:pref};
})();

ICA.settingsSheet = function(o){
  o = o || {};
  var st = ICA.load(), s = st.settings;
  var snd = s.sound || (st.arcade && st.arcade.jp && st.arcade.jp.snd === false ? "off" : "on");
  var V = s.vol || {}; if (snd === "off" && V.fx == null) V.fx = 0;
  function vol(k, label, sub, hint){ var v = V[k] == null ? 100 : +V[k]; return '<div class="volrow'+(sub ? ' sub' : '')+'"><label for="vol-'+k+'">'+label+(hint ? ' <span class="small muted">'+hint+'</span>' : '')+'</label><input type="range" id="vol-'+k+'" data-vol="'+k+'" min="0" max="100" step="5" value="'+v+'"><output for="vol-'+k+'"><span class="ov">'+(v ? v + "%" : "Off")+'</span>'+(sub ? '<span class="oe" data-eff="'+k+'"></span>' : '')+'</output></div>'; }
  function seg(name, label, opts, cur){ return '<div class="spread"><span id="lb-'+name+'">'+label+'</span><div class="seg3" role="group" aria-labelledby="lb-'+name+'">'+opts.map(function(o){ return '<button data-set="'+name+'" data-val="'+o[0]+'" aria-pressed="'+(o[0]===cur)+'">'+o[1]+'</button>'; }).join("")+'</div></div>'; }
  ICA.sheet('<h2 id="settings-h">Settings</h2>'+
    '<div class="stack setlist">'+seg("theme","Display mode",[["system","Auto"],["light","Light"],["dark","Dark"]],s.theme)+seg("size","Text size",[["small","Smaller"],["normal","Normal"],["large","Larger"]],s.size)+'</div>'+
    '<h3>Sound</h3><div class="stack setlist">'+vol("voice","All voices")+vol("mugi","Mugi","sub")+vol("cast","Everyone else","sub","Story and lessons")+vol("music","Music",null,"Theme tune and Arcade")+vol("fx","Sound effects",null,"Arcade and chimes")+seg("deskMusic","Music on the desk",[["off","Off"],["soft","Soft"],["chip","8-bit"]],s.deskMusic || "off")+
    seg("audioSpeed","Listening speed",[["1","Normal"],["0.75","Slower"]],s.audioSpeed || "1")+seg("audioAuto","Play examples automatically",[["off","Off"],["on","On"]],s.audioAuto || "off")+seg("mugiAuto","Mugi speaks automatically",[["off","Off"],["on","On"]],s.mugiAuto || "off")+'</div>'+
    '<h3>Kamome House</h3><div class="stack setlist">'+seg("storyChain","Keep playing the conversation",[["off","Off"],["on","On"]],s.storyChain || "off")+seg("furi","Furigana in the story",[["off","Off"],["on","On"]],s.furi || "on")+'</div>'+
    '<h3>Use offline</h3><div id="offbox"></div>'+'<h3>Sync with Google Drive</h3><div id="syncbox"></div>'+
    '<h3>Backup</h3><p class="small muted">Without sync, progress is saved in this browser only. If you clear your browser data or use another device, it won’t be there. A backup lets you move it to another device or keep it safe.</p><div class="row"><button class="btn small" id="dl">Download backup</button><button class="btn small" id="cp">Copy backup</button></div>'+
    '<details'+(o.openRestore ? ' open' : '')+'><summary class="small"><b>Restore from a backup</b></summary><div class="stack" style="margin-top:8px"><label class="lb" for="restfile">Choose a backup file</label><input type="file" id="restfile" accept=".json,application/json"><label class="lb" for="resttext">…or paste backup text</label><textarea id="resttext" placeholder="{ &quot;v&quot;: 1, … }"></textarea><button class="btn small" id="restore">Restore</button><div id="restmsg"></div></div></details>'+
    '<h3>Start over</h3><p class="small muted">Erase everything on this device: lessons, quiz scores, flashcards, notes, every lab’s progress (including Kanji Lab reviews), tracks and settings. This can’t be undone, so download a backup first if you might want it back.</p><div class="row"><button class="btn small danger" id="erase">Erase all progress…</button></div><div id="eraseconfirm"></div>'+
    '<div class="row">'+(o.progress ? '<button class="btn small ghost" id="goprogress">See my progress</button>' : '')+(o.setup ? '<button class="btn small ghost" id="gosetup">Run setup again</button>' : '<a class="btn small ghost" href="'+ICA.base+'index.html#setup">Run setup again</a>')+'</div>'+
    '<p class="small muted">Version: December 2026 · four tracks, nine electives, eleven labs · 165 units · Japanese Foundations N5–N3 · Drive sync · Mugi · audio.</p>', function(sh){
    sh.id = "settingspanel";
    sh.addEventListener("input", function(e){
      var r = e.target.closest("[data-vol]"); if (!r) return; var k = r.getAttribute("data-vol"), v = +r.value;
      st.settings.vol = st.settings.vol || {}; st.settings.vol[k] = v; r.nextElementSibling.querySelector(".ov").textContent = v ? v + "%" : "Off";
      if (k === "fx"){ st.settings.sound = v ? "on" : "off"; if (st.arcade && st.arcade.jp) st.arcade.jp.snd = !!v; }
      ICA.save(true); setVol(); effVol(sh); if (ICA.onSettings) ICA.onSettings("vol", k); try { document.dispatchEvent(new CustomEvent("ica:settings", {detail:{k:"vol", v:k}})); } catch(x){}
    });
    effVol(sh);
    sh.addEventListener("change", function(e){ if (e.target.closest("[data-vol]")) ICA.save(); });
    sh.addEventListener("click", function(e){
      var b = e.target.closest("[data-set]");
      if (b){ var k = b.getAttribute("data-set"), v = b.getAttribute("data-val"); st.settings[k] = v; if (k === "sound" && st.arcade && st.arcade.jp) st.arcade.jp.snd = v === "on"; ICA.save(); ICA.applySettings(); if (ICA.onSettings) ICA.onSettings(k, v); try { document.dispatchEvent(new CustomEvent("ica:settings", {detail:{k:k, v:v}})); } catch(x){} ICA.$$('[data-set="'+k+'"]', sh).forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); }
    });
    if (o.progress) sh.querySelector("#goprogress").onclick = o.progress;
    if (o.setup) sh.querySelector("#gosetup").onclick = o.setup;
    sh.querySelector("#erase").onclick = function(){
      var box = sh.querySelector("#eraseconfirm");
      box.innerHTML = '<div class="card stack" style="border-color:var(--bad)"><b>Erase all progress on this device?</b><span class="small">You’ll start fresh, as if opening IT CHICK Academy for the first time.</span><div class="row"><button class="btn small" id="erasecancel">Keep my progress</button><button class="btn small primary" id="eraseyes" style="background:var(--bad);border-color:var(--bad)">Yes, erase everything</button></div></div>';
      sh.querySelector("#erasecancel").onclick = function(){ box.innerHTML = ""; };
      sh.querySelector("#eraseyes").onclick = function(){ ICA.eraseAll(); ICA.applySettings(); ICA.closeSheet(); window.scrollTo(0, 0); if (o.after){ o.after(); ICA.toast("All progress erased. Fresh start!"); } else location.reload(); };
    };
    ICA.offline.draw(sh.querySelector("#offbox"));
    var sbox = sh.querySelector("#syncbox");
    var drawSync = function(msg, bad){
      var on = ICA.syncOn();
      sbox.innerHTML = on
        ? '<p class="small muted">Your progress is kept in a hidden app folder in your own Google Drive, so every device you sign in on stays up to date. '+ICA.syncLabel()+'.</p><div class="row"><button class="btn small" id="syncnow">Sync now</button><button class="btn small ghost" id="syncoff">Stop syncing on this device</button></div>'
        : '<p class="small muted">Sign in with Google to keep your progress up to date across your phone, tablet and computer. It’s saved as one small file in a hidden app folder in your own Google Drive: the app can’t see anything else in your Drive.</p><div class="row"><button class="btn small" id="syncnow">Connect Google Drive</button></div>';
      if (msg) sbox.innerHTML += '<div class="fb '+(bad ? 'part' : 'ok')+'" role="status">'+ICA.esc(msg)+'</div>';
      sbox.querySelector("#syncnow").onclick = function(){ var b = this; b.disabled = true; b.textContent = "Syncing…";
        ICA.syncNow({interactive:true}).then(function(){ drawSync("Synced. Your progress is up to date."); if (o.after) o.after(); })
          .catch(function(e){ drawSync(e.message === "signin" ? "Google asked to sign in again. Tap the button once more." : e.message, true); }); };
      var off = sbox.querySelector("#syncoff"); if (off) off.onclick = function(){ ICA.syncOff(); drawSync("Sync is off on this device. Your progress here is kept."); };
    };
    drawSync();
    sh.querySelector("#dl").onclick = function(){ var ok = ICA.download("itchick-backup-"+new Date().toISOString().slice(0,10)+".json", ICA.exportText()); ICA.toast(ok ? "Backup downloaded" : "Download isn’t available here. Use Copy backup."); };
    sh.querySelector("#cp").onclick = function(){ ICA.copy(ICA.exportText(), function(ok){ ICA.toast(ok ? "Backup copied. Paste it somewhere safe." : "Couldn’t copy here."); }); };
    function tryRestore(text){
      var msg = sh.querySelector("#restmsg"), obj;
      try { obj = JSON.parse(text); } catch(err){ msg.innerHTML = '<div class="fb no"><b>That isn’t a backup.</b>The text couldn’t be read. Check that you pasted all of it, from the first { to the last }.</div>'; return; }
      if (!obj || obj.v !== 1 || typeof obj.lessons !== "object"){ msg.innerHTML = '<div class="fb no"><b>That isn’t an IT CHICK Academy backup.</b>It’s missing the parts a backup always has.</div>'; return; }
      msg.innerHTML = '<div class="card stack"><span>This replaces the progress on this device with the backup. Continue?</span><div class="row"><button class="btn small primary" id="yesrest">Replace my progress</button></div></div>';
      sh.querySelector("#yesrest").onclick = function(){ ICA.replaceStore(obj); ICA.applySettings(); ICA.closeSheet(); if (o.after){ o.after(); ICA.toast("Backup restored"); } else location.reload(); };
    }
    sh.querySelector("#restore").onclick = function(){
      var f = sh.querySelector("#restfile").files[0], txt = sh.querySelector("#resttext").value.trim();
      if (f){ var r = new FileReader(); r.onload = function(){ tryRestore(String(r.result)); }; r.readAsText(f); }
      else if (txt) tryRestore(txt);
      else sh.querySelector("#restmsg").innerHTML = '<div class="fb part"><b>Nothing to restore yet.</b>Choose a file or paste backup text first.</div>';
    };
  });
};

/* ---------- top bar used by every app ---------- */
ICA.topbar = function(title){
  var bar = document.createElement("header"); bar.className = "topbar";
  bar.innerHTML = '<div class="in"><a class="home" href="'+ICA.base+'" aria-label="Home: back to your study desk"><span class="dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/></svg></span><span>Home</span></a><span class="title">'+ICA.esc(title)+'</span><button class="iconbtn setb" type="button" aria-label="Settings" title="Settings">⚙︎</button></div>';
  bar.querySelector(".setb").addEventListener("click", function(){ ICA.settingsSheet(); });
  /* a lab opened from a lesson gets a way back to that lesson (the iPhone home-screen app has no Back button) */
  try {
    var inLabs = /\/labs\//.test(location.pathname), from = sessionStorage.getItem("itchick-lab-from");
    if (inLabs && /\/labs\/(index\.html)?$/.test(location.pathname)) { sessionStorage.removeItem("itchick-lab-from"); from = null; }
    if (inLabs && from){ var bk = document.createElement("a"); bk.className = "labback"; bk.href = from; bk.textContent = "‹ Back to the lesson"; var sb = bar.querySelector(".setb"); sb.parentNode.insertBefore(bk, sb); }
  } catch(e){}
  document.body.insertBefore(bar, document.body.firstChild);
  return bar;
};
/* remember the lesson a lab link was opened from; "Try in Python Lab" also carries its code sample to the Scratchpad */
document.addEventListener("click", function(e){
  var a = e.target.closest && e.target.closest('a[href*="labs/"]'); if (!a) return;
  try {
    var pc = a.getAttribute("data-pyload"); if (pc && ICA.codes && ICA.codes[pc] != null) sessionStorage.setItem("itchick-py-load", ICA.codes[pc]);
    var wc = a.getAttribute("data-wlload"); if (wc && ICA.codes && ICA.codes[wc] != null) sessionStorage.setItem("itchick-wl-load", JSON.stringify({lang:a.getAttribute("data-wllang") || "html", code:ICA.codes[wc]}));
    if (/\/quests\//.test(location.pathname)) sessionStorage.setItem("itchick-lab-from", location.href);
  } catch(x){}
}, true);

/* =====================================================================
   EXERCISES
   Every exercise explains the specific mistake, not just right/wrong.
   Types: mcq · sort · order · match · spot · number · type
   ICA.exercise(el, ex, {onSolved(firstTry), quiz:false})
   Any exercise, bank or cpBank item may carry a figure: fig:"<svg viewBox…>…</svg>", alt:"…" (required), cap:"…" (optional),
   the same fields as a lesson fig block. It shows between the question and the options; options of 12 characters or
   fewer ("A", "B", "Both") then name parts of the figure: they keep the written order and sit side by side.
   ===================================================================== */
var KIND = {mcq:"Choose", sort:"Sort", order:"Put in order", match:"Match", spot:"Spot it", number:"Work it out", type:"Type it", code:"Type the code"};
/* English listening clips (data/audio-listen.js): a passage or exercise with `listen` gets a Listen button; `hearAfter` shows one once you've answered */
/* {lab:"speak", task, prompt, seconds, rubric:[…], model, text, compare} → the Speaking Lab with that task (its details ride in the link's #)
   text: a passage to read aloud (markdown, paragraphs split by a blank line), shown by the record button
   compare: the id of the starting task whose best take plays beside this one (a task id ending "-after" defaults to the id without it) */
function speakLink(b){
  var q = [];
  if (b.task){ q.push("task=" + encodeURIComponent(b.task)); if (b.prompt) q.push("p=" + encodeURIComponent(b.prompt)); if (b.seconds) q.push("s=" + (+b.seconds || "")); if (b.rubric && b.rubric.length) q.push("r=" + encodeURIComponent(b.rubric.join("\n"))); if (b.model) q.push("m=" + encodeURIComponent(b.model)); if (b.t) q.push("t=" + encodeURIComponent(b.t)); if (b.text) q.push("x=" + encodeURIComponent(b.text)); if (b.compare) q.push("c=" + encodeURIComponent(b.compare)); if (b.textLabel) q.push("xl=" + encodeURIComponent(b.textLabel)); }
  return '<a class="callout labcall" href="'+ICA.base+'labs/speaking.html'+(q.length ? "#" + q.join("&") : "")+'"><b class="h">🎙️ Practice in the Speaking Lab</b><span>'+ICA.md(b.t || b.prompt || "Record yourself, time it and check your pace")+' →</span></a>';
}
/* {lab:"design", tool, task, prompt, rubric:[…], t, text, textLabel, compare, start} → the Design Lab (labs/design.html), its details in the link's #
   tool: color | type | layout | poster · text: the brief (markdown) shown under textLabel (default "Your brief") · start: a starting document from data/lab-design.js
   compare: the starting task whose ★ best design shows in the before/after wipe (a task id ending "-after" defaults to the id without it) */
/* where a design block sits, as the learner sees it: lessons were split and reordered, so a task id (d1u14-l3-s3) no longer
   says the lesson's number (d1u14-l3 is shown as Lesson 4). The lab gets "Unit 14 · Lesson 4" (ul) and the lesson title (lt),
   and for compare: the place of the starting task (cw). Lessons found by the block object itself, then by task id. */
var DLX = {n:-1, blk:null, task:{}};
function dlIndex(){
  var ids = Object.keys(ICA.lessons); if (ids.length === DLX.n) return DLX;
  DLX = {n:ids.length, blk:typeof WeakMap === "function" ? new WeakMap() : null, task:{}};
  ids.forEach(function(id){ var l = ICA.lessons[id];
    (function walk(o, d){ if (!o || typeof o !== "object" || d > 8) return;
      if (o.lab === "design" || o.lab === "write"){ if (DLX.blk) DLX.blk.set(o, l); if (o.task && !DLX.task[o.task]) DLX.task[o.task] = l; return; }
      for (var k in o) if (o.hasOwnProperty(k) && o[k] && typeof o[k] === "object") walk(o[k], d + 1); })(l.learn, 0); });
  return DLX;
}
function lessonPlace(l){ var u = l && ICA.unitById[l.unit]; return u && l.n ? "Unit " + u.n + " · Lesson " + l.n : ""; }
function designLink(b){
  var q = [], tools = {color:"🎨 Practice in the Color Studio", type:"🔤 Practice in the Type Studio", layout:"📐 Practice in the Layout Studio", poster:"🖼️ Practice at the Poster Desk"};
  if (b.tool) q.push("tool=" + encodeURIComponent(b.tool));
  if (b.task){ q.push("task=" + encodeURIComponent(b.task)); if (b.prompt) q.push("p=" + encodeURIComponent(b.prompt)); if (b.rubric && b.rubric.length) q.push("r=" + encodeURIComponent(b.rubric.join("\n"))); if (b.t) q.push("t=" + encodeURIComponent(b.t)); if (b.text) q.push("x=" + encodeURIComponent(b.text)); if (b.textLabel) q.push("xl=" + encodeURIComponent(b.textLabel)); if (b.compare) q.push("c=" + encodeURIComponent(b.compare));
    var X = dlIndex(), l = (X.blk && X.blk.get(b)) || X.task[b.task], cl = X.task[b.compare || (/-after$/.test(b.task) ? b.task.replace(/-after$/, "") : "")];
    if (lessonPlace(l)){ q.push("ul=" + encodeURIComponent(lessonPlace(l))); if (l.title) q.push("lt=" + encodeURIComponent(l.title)); }
    if (lessonPlace(cl)) q.push("cw=" + encodeURIComponent(lessonPlace(cl))); }
  if (b.start) q.push("s=" + encodeURIComponent(b.start));
  return '<a class="callout labcall" href="'+ICA.base+'labs/design.html'+(q.length ? "#" + q.join("&") : "")+'"><b class="h">'+(tools[b.tool] || "🎨 Practice in the Design Lab")+'</b><span>'+ICA.md(b.t || b.prompt || "Try it in the Design Lab")+' →</span></a>';
}
/* {lab:"write", tool, task, prompt, rubric:[…], t, text, textLabel, compare, start, words:[min,max], seconds} → the Writing Lab (labs/write.html),
   its details in the link's # (#tool=…&task=…&p=…&r=…&t=…&x=…&xl=…&c=…&s=…&w=min-max&sec=…&ul=…&lt=…&cw=…)
   tool: draft | check | outline | cut | free | aloud | compare · start: a starting text id in data/lab-write.js · words: a word target
   seconds: the freewriting timer · compare: the starting task whose latest draft shows in Before and after ("-after" ids default to the id without it) */
function writeLink(b){
  var q = [], tools = {draft:"✍️ Write it in the Writing Lab", check:"🔍 Check it in the Writing Lab", outline:"🧭 Outline it in the Writing Lab", cut:"✂️ Cut it in the Writing Lab", free:"⏱️ Freewrite in the Writing Lab", aloud:"🔊 Hear it in the Writing Lab", compare:"🔁 Compare versions in the Writing Lab"};
  if (b.tool) q.push("tool=" + encodeURIComponent(b.tool));
  if (b.task){ q.push("task=" + encodeURIComponent(b.task)); if (b.prompt) q.push("p=" + encodeURIComponent(b.prompt)); if (b.rubric && b.rubric.length) q.push("r=" + encodeURIComponent(b.rubric.join("\n"))); if (b.t) q.push("t=" + encodeURIComponent(b.t)); if (b.text) q.push("x=" + encodeURIComponent(b.text)); if (b.textLabel) q.push("xl=" + encodeURIComponent(b.textLabel)); if (b.compare) q.push("c=" + encodeURIComponent(b.compare));
    if (b.words && b.words.length === 2) q.push("w=" + (+b.words[0]) + "-" + (+b.words[1])); if (b.seconds) q.push("sec=" + (+b.seconds));
    var X = dlIndex(), l = (X.blk && X.blk.get(b)) || X.task[b.task], cl = X.task[b.compare || (/-after$/.test(b.task) ? b.task.replace(/-after$/, "") : "")];
    if (lessonPlace(l)){ q.push("ul=" + encodeURIComponent(lessonPlace(l))); if (l.title) q.push("lt=" + encodeURIComponent(l.title)); }
    if (lessonPlace(cl)) q.push("cw=" + encodeURIComponent(lessonPlace(cl))); }
  if (b.start) q.push("s=" + encodeURIComponent(b.start));
  return '<a class="callout labcall" href="'+ICA.base+'labs/write.html'+(q.length ? "#" + q.join("&") : "")+'"><b class="h">'+(tools[b.tool] || "✍️ Practice in the Writing Lab")+'</b><span>'+ICA.md(b.t || b.prompt || "Try it in the Writing Lab")+' →</span></a>';
}
function listenBtn(key, label){ var c = (window.ICA_LISTEN_CREDIT||{})[key]; return '<div class="row lrow"><button type="button" class="btn small" data-listen="'+ICA.esc(key)+'">'+(label || "▶ Listen")+'</button>'+(c ? ' <span class="small muted lcredit">'+ICA.md(c)+'</span>' : '')+'</div>'; }
/* audio-first exercises (any type with say: "<Japanese line>"): the line plays, its text stays hidden until the why */
document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest("[data-sayja]"); if (!b) return; e.preventDefault(); if (ICA.say("ja", b.getAttribute("data-sayja"), b) === false && ICA.toast) ICA.toast("That recording isn’t available yet."); });
document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest("[data-listen]"); if (!b) return; e.preventDefault(); if (ICA.say("listen", b.getAttribute("data-listen"), b) === false && ICA.toast) ICA.toast("That recording isn’t available yet."); });
/* a question that asks for a reading or a typed form gets no ▶ on its Japanese: the recording would say the answer */
function head(ex){ var hush = ex.type === "type" || /\bread(ing)?\b|\bread\?|how is .* (read|said|pronounced)|読み方|読みます/i.test(String(ex.q || ""));
  return '<div class="kind">'+(KIND[ex.type]||"Try")+'</div><div class="q"'+(hush ? ' data-nosay' : '')+'>'+ICA.md(ex.q)+'</div>'+ICA.exFig(ex)+(ex.listen ? listenBtn(ex.listen) : "")+(ex.say && ex.type !== "type" ? '<div class="row lrow"><button type="button" class="btn small" data-sayja="'+ICA.esc(ex.say)+'">▶ Listen</button></div>' : "")+(ex.hint ? '<div class="small muted">'+ICA.md(ex.hint)+'</div>' : ""); }
function fbBox(cls, title, body){ return '<div class="fb '+cls+'" role="status"><b>'+title+'</b>'+(body||"")+'</div>'; }
function lis(arr){ return arr.length ? "<ul>"+arr.map(function(x){ return "<li>"+x+"</li>"; }).join("")+"</ul>" : ""; }

ICA.exercise = function(el, ex, opt){
  opt = opt || {};
  var R = RENDER[ex.type];
  el.className = "ex"; el.setAttribute("data-ex", ex.id || "");
  if (!R){ el.innerHTML = '<p class="muted">This exercise type isn’t available yet.</p>'; return; }
  var state = {tries:0, solved:false, firstTry:null};
  function solved(ok){ if (state.solved) return; state.solved = true; if (state.firstTry === null) state.firstTry = ok; if (opt.onSolved) opt.onSolved(state.firstTry); }
  function attempt(ok){ state.tries++; if (state.firstTry === null) state.firstTry = ok; if (ex.hearAfter && !el.querySelector(".hearafter")) el.insertAdjacentHTML("beforeend", '<div class="hearafter">'+listenBtn(ex.hearAfter, "▶ Hear it")+'</div>'); if (ok) solved(true); }
  R(el, ex, {attempt:attempt, solved:solved, state:state, quiz:!!opt.quiz, onAnswer:opt.onAnswer});
};

var RENDER = {};

/* --- explain it yourself (Pass 26): write a short answer, then compare it with a model answer and tick the key points
   you covered. Self-assessed: it counts as done once compared. Text is kept on this device (store.explain[id]). --- */
RENDER.explain = function(el, ex, api){
  var st = ICA.load(); st.explain = st.explain || {}; var saved = st.explain[ex.id] || {};
  el.innerHTML = head(ex)+'<label class="lb" for="xp_'+ex.id+'">Your answer'+(ex.size ? ' <span class="small muted">('+ICA.esc(ex.size)+')</span>' : ' <span class="small muted">(2–4 sentences)</span>')+'</label>'+
    '<textarea id="xp_'+ex.id+'" class="xp" rows="4" placeholder="'+ICA.esc(ex.prompt || "Explain it in your own words…")+'">'+ICA.esc(saved.text || "")+'</textarea>'+
    '<div class="row"><button type="button" class="btn primary" data-cmp>Compare with a model answer</button>'+(ex.hint ? '<button type="button" class="btn small" data-hint>Hint</button>' : '')+'</div><div class="fbw"></div>';
  var ta = el.querySelector("textarea"), fbw = el.querySelector(".fbw");
  ta.addEventListener("input", function(){ var s2 = ICA.load(); s2.explain = s2.explain || {}; (s2.explain[ex.id] = s2.explain[ex.id] || {}).text = ta.value; ICA.save(true); });
  ta.addEventListener("change", function(){ ICA.save(); });
  if (ex.hint) el.querySelector("[data-hint]").addEventListener("click", function(){ fbw.innerHTML = fbBox("part", "Hint", "<div>"+ICA.md(ex.hint)+"</div>"); });
  function compare(){
    var words = (ta.value.match(/\S+/g) || []).length;
    if (words < 8 && !el.querySelector("[data-skip]")){ fbw.innerHTML = fbBox("part", "Have a go first.", '<div>Writing it yourself is what makes it stick, even if it’s rough. Try a sentence or two.</div><div class="row"><button type="button" class="btn small" data-skip>Show me anyway</button></div>');
      el.querySelector("[data-skip]").addEventListener("click", function(){ show(); }); return; }
    show();
  }
  function show(){
    var s3 = ICA.load(), rec = (s3.explain[ex.id] = s3.explain[ex.id] || {}); rec.pts = rec.pts || {};
    fbw.innerHTML = '<div class="fb part"><b class="h">A model answer</b><div class="small muted">It’s fuller than yours needs to be: look for the key points.</div><div>'+ICA.md(ex.model)+'</div><div style="margin-top:8px"><b>Did yours cover these?</b></div>'+
      '<div class="xpts">'+ex.points.map(function(p, i){ return '<label class="chk"><input type="checkbox" data-pt="'+i+'"'+(rec.pts[i] ? " checked" : "")+'> '+ICA.md(p)+'</label>'; }).join("")+'</div>'+
      (ex.why ? '<div class="small" style="margin-top:6px">'+ICA.md(ex.why)+'</div>' : '')+'<div class="small muted">Missed one? Add it to your answer above: it’s saved on this device.</div></div>';
    ICA.$$("[data-pt]", fbw).forEach(function(c){ c.addEventListener("change", function(){ var s4 = ICA.load(), r = s4.explain[ex.id]; r.pts = r.pts || {}; r.pts[c.getAttribute("data-pt")] = c.checked ? 1 : 0; ICA.save(); }); });
    rec.seen = Date.now(); ICA.save();
    api.attempt(true);
  }
  el.querySelector("[data-cmp]").addEventListener("click", compare);
};

/* --- multiple choice (single or several right answers) --- */
RENDER.mcq = function(el, ex, api){
  var multi = ex.options.filter(function(o){ return o.ok; }).length > 1;
  var lbl = ICA.labelOpts(ex), order = ex.fixed || lbl ? ex.options.map(function(o, i){ return i; }) : ICA.shuffle(ex.options.map(function(o, i){ return i; }));
  el.innerHTML = head(ex) + (multi ? '<div class="small muted">Choose all that apply.</div>' : "") +
    '<div class="opts'+(lbl ? ' lbl' : '')+'" role="'+(multi?"group":"radiogroup")+'">'+order.map(function(i){ return '<button type="button" class="opt" data-i="'+i+'" role="'+(multi?"checkbox":"radio")+'" aria-checked="false"><span class="mk" aria-hidden="true"></span><span>'+ICA.md(ex.options[i].t)+'</span></button>'; }).join("")+'</div>'+
    (multi ? '<div class="row"><button type="button" class="btn primary" data-check>Check</button></div>' : "")+'<div class="fbw"></div>';
  var fbw = el.querySelector(".fbw"), btns = ICA.$$(".opt", el), picked = {};
  function lock(){ btns.forEach(function(b){ b.disabled = true; }); }
  function why(o){ return o.why ? ICA.md(o.why) : ""; }
  function finishReveal(){
    btns.forEach(function(b){ var o = ex.options[+b.getAttribute("data-i")]; if (o.ok) b.classList.add("right"); });
    lock();
  }
  if (!multi){
    btns.forEach(function(b){
      b.addEventListener("click", function(){
        var o = ex.options[+b.getAttribute("data-i")];
        btns.forEach(function(x){ x.setAttribute("aria-checked", x === b ? "true" : "false"); });
        if (o.ok){
          b.classList.add("right"); lock();
          fbw.innerHTML = fbBox("ok", api.state.tries ? "That’s it." : "Correct.", "<div>"+why(o)+(ex.why ? " "+ICA.md(ex.why) : "")+"</div>");
          api.attempt(true);
          if (api.onAnswer) api.onAnswer(api.state.firstTry, o);
        } else {
          b.classList.add("wrong");
          if (api.quiz){
            finishReveal();
            var right = ex.options.filter(function(x){ return x.ok; })[0];
            fbw.innerHTML = fbBox("no", "Not quite.", "<div>"+why(o)+"</div><div><b>Answer:</b> "+ICA.md(right.t)+(/[.!?…][*_"”’)\]]*\s*$/.test(right.t) ? " " : ". ")+(right.why ? ICA.md(right.why.replace(/^\s*(Correct|Right|Yes|That's right|That’s right)[.!,:]\s*/i, "")) : "")+(ex.why ? " "+ICA.md(ex.why) : "")+"</div>");
            api.attempt(false); api.solved(false);
            if (api.onAnswer) api.onAnswer(false, o);
          } else {
            b.disabled = true;
            api.attempt(false);
            fbw.innerHTML = fbBox("no", "Not quite. Try another answer.", "<div>"+why(o)+"</div>");
          }
        }
      });
    });
  } else {
    btns.forEach(function(b){ b.addEventListener("click", function(){ var i = b.getAttribute("data-i"); picked[i] = !picked[i]; b.classList.toggle("sel", !!picked[i]); b.setAttribute("aria-checked", picked[i] ? "true" : "false"); }); });
    el.querySelector("[data-check]").addEventListener("click", function(){
      var wrongPicked = [], missed = [], rightPicked = [];
      ex.options.forEach(function(o, i){ var p = !!picked[i]; if (p && o.ok) rightPicked.push(o); else if (p && !o.ok) wrongPicked.push(o); else if (!p && o.ok) missed.push(o); });
      var ok = !wrongPicked.length && !missed.length;
      btns.forEach(function(b){ b.classList.remove("right","wrong"); var i = +b.getAttribute("data-i"), o = ex.options[i]; if (picked[i]) b.classList.add(o.ok ? "right" : "wrong"); });
      if (ok){
        lock(); this.disabled = true;
        fbw.innerHTML = fbBox("ok", "All correct.", lis(rightPicked.map(function(o){ return "<b>"+ICA.md(o.t)+"</b>: "+why(o); }))+(ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : ""));
        api.attempt(true); if (api.onAnswer) api.onAnswer(api.state.firstTry);
      } else {
        api.attempt(false);
        var body = "";
        if (wrongPicked.length) body += "<div><b>These don’t belong:</b></div>"+lis(wrongPicked.map(function(o){ return "<b>"+ICA.md(o.t)+"</b>: "+why(o); }));
        if (missed.length) body += "<div><b>"+(missed.length === 1 ? "One more is right." : missed.length+" more are right.")+"</b> "+(api.quiz ? "" : "Look again before you check.")+"</div>";
        if (api.quiz){
          finishReveal(); this.disabled = true;
          if (missed.length) body += lis(missed.map(function(o){ return "<b>"+ICA.md(o.t)+"</b>: "+why(o); }));
          api.solved(false); if (api.onAnswer) api.onAnswer(false);
        }
        fbw.innerHTML = fbBox(wrongPicked.length ? "no" : "part", api.quiz ? "Not quite." : "Not quite yet.", body);
      }
    });
  }
};

/* --- sort items into groups (tap an item, then tap a group) --- */
RENDER.sort = function(el, ex, api){
  var place = {}, sel = null;
  var order = ICA.shuffle(ex.items.map(function(x, i){ return i; }));
  el.innerHTML = head(ex)+'<div class="small muted">Tap an item, then tap the group it belongs in. Tap a placed item to move it back.</div><div class="pool" aria-label="Items to sort"></div><div class="buckets">'+ex.buckets.map(function(b, i){ return '<button type="button" class="bucket" data-b="'+i+'"><h4>'+ICA.md(b)+'</h4><div class="in"></div></button>'; }).join("")+'</div><div class="row"><button type="button" class="btn primary" data-check disabled>Check</button></div><div class="fbw"></div>';
  var pool = el.querySelector(".pool"), fbw = el.querySelector(".fbw"), check = el.querySelector("[data-check]");
  function chip(i){ return '<span role="button" tabindex="0" class="chipbtn'+(sel===i?" sel":"")+'" data-item="'+i+'">'+ICA.md(ex.items[i].t)+'</span>'; }
  function draw(){
    pool.innerHTML = order.filter(function(i){ return place[i] === undefined; }).map(chip).join("") || '<span class="small muted">All placed.</span>';
    ICA.$$(".bucket", el).forEach(function(bk){ var b = +bk.getAttribute("data-b"); bk.classList.toggle("armed", sel !== null); bk.querySelector(".in").innerHTML = order.filter(function(i){ return place[i] === b; }).map(chip).join(""); });
    check.disabled = Object.keys(place).length < ex.items.length || api.state.solved;
  }
  el.addEventListener("click", function(e){
    if (api.state.solved) return;
    var it = e.target.closest("[data-item]");
    /* an item is picked and they tap inside a group (even on an item already there): place it in that group */
    var bk0 = e.target.closest(".bucket");
    if (it && bk0 && sel !== null && +it.getAttribute("data-item") !== sel){ place[sel] = +bk0.getAttribute("data-b"); sel = null; fbw.innerHTML = ""; draw(); return; }
    if (it){ e.stopPropagation(); var i = +it.getAttribute("data-item"); if (place[i] !== undefined){ delete place[i]; sel = i; } else sel = (sel === i ? null : i); fbw.innerHTML = ""; draw(); return; }
    var bk = e.target.closest(".bucket");
    if (bk && sel !== null){ place[sel] = +bk.getAttribute("data-b"); sel = null; draw(); }
  });
  el.addEventListener("keydown", function(e){ if ((e.key === "Enter" || e.key === " ") && e.target.getAttribute("data-item") !== null){ e.preventDefault(); e.target.click(); } });
  check.addEventListener("click", function(){
    var wrong = [];
    ex.items.forEach(function(it, i){ if (place[i] !== it.b) wrong.push(i); });
    if (!wrong.length){
      draw(); ICA.$$("[data-item]", el).forEach(function(c){ c.classList.add("right"); });
      fbw.innerHTML = fbBox("ok", "All sorted correctly.", ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : "");
      api.attempt(true); check.disabled = true; return;
    }
    api.attempt(false);
    ICA.$$("[data-item]", el).forEach(function(c){ var i = +c.getAttribute("data-item"); c.classList.add(wrong.indexOf(i) > -1 ? "wrong" : "right"); });
    fbw.innerHTML = fbBox("no", wrong.length === 1 ? "One item is in the wrong group." : wrong.length+" items are in the wrong group.", lis(wrong.map(function(i){ return "<b>"+ICA.md(ex.items[i].t)+"</b> belongs in <b>"+ICA.md(ex.buckets[ex.items[i].b])+"</b>. "+ICA.md(ex.items[i].why||""); }))+'<div class="row"><button type="button" class="btn small" data-retry>Move the wrong ones back and try again</button></div>');
    fbw.querySelector("[data-retry]").addEventListener("click", function(){ wrong.forEach(function(i){ delete place[i]; }); fbw.innerHTML = ""; draw(); });
    check.disabled = true;
  });
  draw();
};

/* --- put steps in order: tap the steps first to last, or drag them by the handle --- */
RENDER.order = function(el, ex, api){
  var n = ex.items.length, cur, k = 0;   // k = how many steps have been placed at the top
  do { cur = ICA.shuffle(ex.items.map(function(x, i){ return i; })); } while (n > 1 && cur.every(function(v, i){ return v === i; }));
  el.innerHTML = head(ex)+'<div class="small muted">Tap the steps from first to last, or drag them by ⠿. Tap a numbered step to undo it.</div><ol class="orderlist"></ol><div class="row"><button type="button" class="btn primary" data-check>Check order</button><button type="button" class="btn small" data-reset>Start over</button></div><div class="fbw"></div>';
  var ol = el.querySelector(".orderlist"), fbw = el.querySelector(".fbw"), done = function(){ return api.state.solved; };
  function draw(marks){
    ol.innerHTML = cur.map(function(v, pos){
      var placed = pos < k;
      return '<li data-v="'+v+'" data-pos="'+pos+'" class="'+(placed ? "placed " : "")+(marks ? (v === pos ? "right" : "wrong") : "")+'" tabindex="0" role="button" aria-label="'+ICA.esc(ex.items[v].t.replace(/\[([^\]]+)\]\{[^}]*\}/g, "$1"))+(placed ? ", step "+(pos+1) : ", not placed yet")+'"><span class="n">'+(placed ? pos+1 : "·")+'</span><span class="tx">'+ICA.md(ex.items[v].t)+'</span>'+(done() ? "" : '<span class="grip" aria-hidden="true">⠿</span>')+'</li>';
    }).join("");
    el.querySelector("[data-reset]").hidden = done() || k === 0;
  }
  function changed(){ fbw.innerHTML = ""; draw(); }
  function move(from, to){ var v = cur.splice(from, 1)[0]; cur.splice(to, 0, v); }
  function tapRow(pos){
    if (done()) return;
    if (pos >= k){ move(pos, k); k++; }            // place it next
    else { move(pos, k - 1); k--; }               // take it back out
    changed(); var f = ol.children[Math.min(k, n - 1)]; if (f && document.activeElement && ol.contains(document.activeElement)) f.focus();
  }
  ol.addEventListener("click", function(e){ if (e.target.closest(".grip") || dragged) return; var li = e.target.closest("li"); if (li) tapRow(+li.getAttribute("data-pos")); });
  ol.addEventListener("keydown", function(e){
    var li = e.target.closest("li"); if (!li || done()) return; var p = +li.getAttribute("data-pos");
    if (e.key === "Enter" || e.key === " "){ e.preventDefault(); tapRow(p); }
    else if ((e.key === "ArrowUp" && p > 0) || (e.key === "ArrowDown" && p < n - 1)){
      e.preventDefault(); var q = e.key === "ArrowUp" ? p - 1 : p + 1; move(p, q); k = Math.max(k, Math.max(p, q) + 1); changed(); ol.children[q].focus();
    }
  });
  /* drag by the handle (mouse, pen or finger) */
  var drag = null, dragged = false;
  ol.addEventListener("pointerdown", function(e){
    var g = e.target.closest(".grip"); if (!g || done()) return;
    var li = g.closest("li"); e.preventDefault(); dragged = false;
    drag = {li: li, y0: e.clientY, top0: li.offsetTop, id: e.pointerId};
    try { g.setPointerCapture(e.pointerId); } catch(x){}
    li.classList.add("dragging");
  });
  ol.addEventListener("pointermove", function(e){
    if (!drag || e.pointerId !== drag.id) return;
    var li = drag.li, want = drag.top0 + (e.clientY - drag.y0), mid = want + li.offsetHeight/2;
    if (Math.abs(e.clientY - drag.y0) > 4) dragged = true;
    var prev = li.previousElementSibling, next = li.nextElementSibling;
    if (prev && mid < prev.offsetTop + prev.offsetHeight/2) ol.insertBefore(li, prev);
    else if (next && mid > next.offsetTop + next.offsetHeight/2) ol.insertBefore(next, li);
    li.style.transform = "translateY(" + (want - li.offsetTop) + "px)";
  });
  function endDrag(){
    if (!drag) return; var li = drag.li; drag = null; li.style.transform = ""; li.classList.remove("dragging");
    if (dragged){
      var order = ICA.$$("li", ol).map(function(x){ return +x.getAttribute("data-v"); });
      if (order.join() !== cur.join()){ cur = order; var at = order.indexOf(+li.getAttribute("data-v")); k = Math.max(k, at + 1); }
      changed();
    }
    setTimeout(function(){ dragged = false; }, 0);
  }
  ol.addEventListener("pointerup", endDrag); ol.addEventListener("pointercancel", endDrag);
  el.querySelector("[data-reset]").addEventListener("click", function(){ k = 0; changed(); });
  el.querySelector("[data-check]").addEventListener("click", function(){
    var ok = cur.every(function(v, i){ return v === i; });
    if (ok){ api.attempt(true); this.disabled = true; k = n; draw(true); fbw.innerHTML = fbBox("ok", "Right order.", ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : ""); return; }
    api.attempt(false); draw(true);
    var first = -1; cur.forEach(function(v, i){ if (first < 0 && v !== i) first = i; });
    var should = ex.items[first];
    fbw.innerHTML = fbBox("no", "Not in order yet.", "<div>Step "+(first+1)+" should be <b>"+ICA.md(should.t)+"</b>. "+ICA.md(should.why||"")+"</div>"+(api.state.tries >= 2 ? '<div class="row"><button type="button" class="btn small" data-show>Show the correct order</button></div>' : ""));
    var sb = fbw.querySelector("[data-show]");
    if (sb) sb.addEventListener("click", function(){ cur = ex.items.map(function(x, i){ return i; }); k = n; api.solved(false); draw(true); fbw.innerHTML = fbBox("part", "Here’s the correct order.", lis(ex.items.map(function(it){ return "<b>"+ICA.md(it.t)+"</b>"+(it.why ? ": "+ICA.md(it.why) : ""); }))); });
  });
  draw();
};

/* --- match each left item with a right item (drop-downs) --- */
RENDER.match = function(el, ex, api){
  var rights = ICA.shuffle(ex.pairs.map(function(p, i){ return i; }));
  el.innerHTML = head(ex)+'<div class="stack">'+ex.pairs.map(function(p, i){ return '<div class="card" style="padding:10px 12px"><label class="lb" for="m'+i+'_'+(ex.id||"")+'">'+ICA.md(p[0])+'</label><select id="m'+i+'_'+(ex.id||"")+'" data-left="'+i+'" style="width:100%;margin-top:6px;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--bg)"><option value="">Choose…</option>'+rights.map(function(r){ return '<option value="'+r+'">'+ICA.esc(String(ex.pairs[r][1]).replace(/\[([^\]]+)\]\{([^}]+)\}/g, "$1 ($2)").replace(/`([^`]*)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1"))+'</option>'; }).join("")+'</select></div>'; }).join("")+'</div><div class="row"><button type="button" class="btn primary" data-check>Check</button></div><div class="fbw"></div>';
  var fbw = el.querySelector(".fbw");
  el.querySelector("[data-check]").addEventListener("click", function(){
    var sels = ICA.$$("select", el), wrong = [], empty = 0;
    sels.forEach(function(s){ s.style.borderColor = ""; var l = +s.getAttribute("data-left"); if (s.value === "") empty++; else if (+s.value !== l) wrong.push(l); });
    if (empty){ fbw.innerHTML = fbBox("part", "Choose a match for every item first.", ""); return; }
    sels.forEach(function(s){ var l = +s.getAttribute("data-left"); s.style.borderColor = wrong.indexOf(l) > -1 ? "var(--bad)" : "var(--ok)"; });
    if (!wrong.length){ fbw.innerHTML = fbBox("ok", "All matched.", ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : ""); api.attempt(true); sels.forEach(function(s){ s.disabled = true; }); this.disabled = true; return; }
    api.attempt(false);
    fbw.innerHTML = fbBox("no", wrong.length === 1 ? "One match isn’t right." : wrong.length+" matches aren’t right.", "<div>Check these again:</div>"+lis(wrong.map(function(l){ return "<b>"+ICA.md(ex.pairs[l][0])+"</b>"+(ex.pairs[l][2] ? ": "+ICA.md(ex.pairs[l][2]) : ""); }))+(api.state.tries >= 2 ? '<div class="row"><button type="button" class="btn small" data-show>Show the answers</button></div>' : ""));
    var sb = fbw.querySelector("[data-show]");
    if (sb) sb.addEventListener("click", function(){ sels.forEach(function(s){ s.value = s.getAttribute("data-left"); s.style.borderColor = "var(--ok)"; s.disabled = true; }); api.solved(false); fbw.innerHTML = fbBox("part", "Here are the matches.", lis(ex.pairs.map(function(p){ return "<b>"+ICA.md(p[0])+"</b> → "+ICA.md(p[1]); }))); });
  });
};

/* --- spot the parts that matter in a text (emails, links, file names) --- */
RENDER.spot = function(el, ex, api){
  var picked = {};
  el.innerHTML = head(ex)+'<div class="small muted">Tap every part that '+ICA.esc((function(t){ var w = t.split(/\s+/)[0].toLowerCase(); return /^(is|are|was|were|has|have|had|will|would|should|can|could|does|do|did|need|may|might|must|uses|makes|gives|shows|needs)$/.test(w) || /n['’]t$/.test(w) || /\s(is|are|was|were|will|would|should|can|could|might|must)\s/.test(" "+t+" ") || (/[a-z]s$/.test(w) && !/(ous|ss|is|us)$/.test(w)) ? t : "is " + t; })(ex.ask || "is a warning sign"))+'. Tap again to unselect.</div><div class="spot'+(ex.mono?" mono":"")+'">'+ex.parts.map(function(p, i){
    if (typeof p === "string") return ICA.md(p);
    /* a short part (`de`, `co`, a single word) gets a full-size tap target, about 44 x 44 px (Dec 2026) */
    return '<button type="button" class="seg'+(String(p.t).replace(/[*`]/g, "").length <= 14 && !/\s/.test(p.t) ? ' tap' : '')+'" data-s="'+i+'" aria-pressed="false">'+ICA.md(p.t)+'</button>';
  }).join("")+'</div><div class="row"><button type="button" class="btn primary" data-check>Check</button></div><div class="fbw"></div>';
  var fbw = el.querySelector(".fbw"), segs = ICA.$$(".seg", el);
  segs.forEach(function(s){ s.addEventListener("click", function(){ if (api.state.solved) return; var i = s.getAttribute("data-s"); picked[i] = !picked[i]; s.classList.toggle("sel", !!picked[i]); s.setAttribute("aria-pressed", picked[i] ? "true" : "false"); fbw.innerHTML = ""; }); });
  el.querySelector("[data-check]").addEventListener("click", function(){
    var found = [], falseAlarm = [], missed = [];
    segs.forEach(function(s){ var i = +s.getAttribute("data-s"), p = ex.parts[i]; s.classList.remove("right","wrong","missed"); if (picked[i] && p.flag) found.push(i); else if (picked[i] && !p.flag) falseAlarm.push(i); else if (!picked[i] && p.flag) missed.push(i); });
    var ok = !falseAlarm.length && !missed.length;
    found.forEach(function(i){ segs.filter(function(s){ return +s.getAttribute("data-s") === i; })[0].classList.add("right"); });
    falseAlarm.forEach(function(i){ segs.filter(function(s){ return +s.getAttribute("data-s") === i; })[0].classList.add("wrong"); });
    function line(i){ return "<b>"+ICA.md(ex.parts[i].t)+"</b>: "+ICA.md(ex.parts[i].why||""); }
    if (ok){ fbw.innerHTML = fbBox("ok", "You found them all.", lis(found.map(line))+(ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : "")); api.attempt(true); this.disabled = true; return; }
    api.attempt(false);
    var body = "";
    if (found.length) body += "<div><b>Good catches:</b></div>"+lis(found.map(line));
    if (falseAlarm.length) body += "<div><b>These are actually fine:</b></div>"+lis(falseAlarm.map(line));
    if (missed.length) body += "<div><b>"+(missed.length === 1 ? "There’s one more to find." : "There are "+missed.length+" more to find.")+"</b></div>";
    if (missed.length && api.state.tries >= 2) body += '<div class="row"><button type="button" class="btn small" data-show>Show what I missed</button></div>';
    fbw.innerHTML = fbBox(falseAlarm.length ? "no" : "part", "Not quite yet.", body);
    var sb = fbw.querySelector("[data-show]");
    if (sb) sb.addEventListener("click", function(){ missed.forEach(function(i){ segs.filter(function(s){ return +s.getAttribute("data-s") === i; })[0].classList.add("missed"); }); api.solved(false); fbw.innerHTML = fbBox("part", "Here’s what was left.", lis(missed.map(line))); });
  });
};

/* --- calculate a number (with explanations for common wrong answers) --- */
RENDER.number = function(el, ex, api){
  var id = "n_"+(ex.id||Math.random().toString(36).slice(2));
  el.innerHTML = head(ex)+'<div class="numrow"><label class="lb" for="'+id+'">Your answer</label><input type="text" inputmode="decimal" id="'+id+'" autocomplete="off"><button type="button" class="btn neg" data-neg aria-label="Add or remove a minus sign" title="Minus sign: some phone keypads don’t have one">±</button><span>'+ICA.esc(ex.unit||"")+'</span><button type="button" class="btn primary" data-check>Check</button></div><div class="fbw"></div>';
  var inp = el.querySelector("input"), fbw = el.querySelector(".fbw");
  el.querySelector("[data-neg]").addEventListener("click", function(){ if (inp.disabled) return; var t = inp.value.replace(/^\s+/, ""); inp.value = /^[-−–]/.test(t) ? t.replace(/^[-−–]\s*/, "") : "-" + t; inp.focus(); });
  function near(v, target, tol){ return Math.abs(v - target) <= (tol || 0); }
  function go(){
    /* accept numbers the way people type them (Dec 2026): spaces as thousands separators ("1 000 000"), a comma as the
       decimal mark ("4,5" — but "1,000" is still one thousand), a time typed as "19:30" (read as 1930), and $ % € ¥ £ signs */
    var raw = inp.value.trim().replace(/^[−–]/, "-").replace(/[\s\u00a0\u202f]/g, "").replace(/^[$€¥£]|[%$€¥£]$/g, "").replace(/(\d)[A-Za-z]+\.?$/, "$1").replace(/^\+/, "");   /* "45 min", "3 GB", "+23000" */
    if (/^-?\d+,\d{1,2}$/.test(raw)) raw = raw.replace(",", ".");
    else if (/^\d{1,2}:\d{2}$/.test(raw)) raw = raw.replace(":", "");
    raw = raw.replace(/,/g, "");
    var v = /^-?(\d+\.?\d*|\.\d+)$/.test(raw) ? parseFloat(raw) : NaN;
    if (!raw || isNaN(v)){ fbw.innerHTML = fbBox("part", "Type a number first.", ""); return; }
    if (near(v, ex.answer, ex.tol)){ fbw.innerHTML = fbBox("ok", "Correct.", ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : ""); api.attempt(true); inp.disabled = true; el.querySelector("[data-check]").disabled = true; return; }
    api.attempt(false);
    var hit = (ex.wrongs||[]).filter(function(w){ return near(v, w.v, w.tol); })[0];
    var msg = hit ? ICA.md(hit.why) : (v < ex.answer ? "That’s too small." : "That’s too large.")+(ex.hint2 ? " "+ICA.md(ex.hint2) : "");
    fbw.innerHTML = fbBox("no", "Not quite.", "<div>"+msg+"</div>"+(api.state.tries >= 2 ? '<div class="row"><button type="button" class="btn small" data-show>Show the working</button></div>' : ""));
    var sb = fbw.querySelector("[data-show]");
    if (sb) sb.addEventListener("click", function(){ api.solved(false); inp.value = ex.answer; inp.disabled = true; fbw.innerHTML = fbBox("part", "The answer is "+ICA.esc(ex.answer)+" "+ICA.esc(ex.unit||"")+".", ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : ""); });
  }
  el.querySelector("[data-check]").addEventListener("click", go);
  inp.addEventListener("keydown", function(e){ if (e.key === "Enter") go(); });
};

/* --- type the code (Dec 2026): the learner retypes a short snippet shown above the box, so the fingers learn it.
   ex.code: the snippet (one line or a few; "\n" between lines) · ex.lang: py | js | html | css | sh | sql | r | txt
   ex.q: the task · ex.hint (shown under the task) · ex.why (shown once it matches) · ex.wrongs: [{v:"…", why:"…"}] for expected slips (optional).
   The check ignores spaces at the end of a line and empty lines at the end; everything else counts, capitals and
   spaces included. A no-break space counts as a space (it looks the same). Feedback says where the first difference
   is (line and character), and spots curly quotes, long dashes and "…" that phone keyboards type for you. --- */
var CURLY = {"“":'"', "”":'"', "„":'"', "‟":'"', "″":'"', "«":'"', "»":'"', "‘":"'", "’":"'", "‚":"'", "‛":"'", "′":"'", "—":"--", "–":"-", "…":"..."};
ICA.codeLines = function(s){
  var ls = String(s == null ? "" : s).replace(/\r\n?/g, "\n").replace(/ | /g, " ").split("\n").map(function(x){ return x.replace(/[ \t]+$/, ""); });
  while (ls.length > 1 && ls[ls.length - 1] === "") ls.pop();
  return ls;
};
/* the first difference between what was typed and the target: null when they match */
ICA.codeDiff = function(got, want){
  var g = ICA.codeLines(got), w = ICA.codeLines(want);
  for (var i = 0; i < Math.max(g.length, w.length); i++){
    var a = g[i], b = w[i];
    if (a === b) continue;
    if (a === undefined) return {line:i, col:0, got:null, want:b.charAt(0) || "\n", missingLine:true, gl:"", wl:b};
    if (b === undefined) return {line:i, col:0, got:a.charAt(0) || "\n", want:null, extraLine:true, gl:a, wl:""};
    var c = 0; while (c < a.length && c < b.length && a.charAt(c) === b.charAt(c)) c++;
    return {line:i, col:c, got:c < a.length ? a.charAt(c) : null, want:c < b.length ? b.charAt(c) : null, gl:a, wl:b};
  }
  return null;
};
ICA.codeCurly = function(s){ var m = String(s).match(/[“-‟″«»‘’‚‛′—–…]/); return m ? m[0] : null; };
function charName(c){ if (c == null || c === "") return "nothing (the line ends here)"; if (c === " ") return "a space"; if (c === "\t") return "a tab"; if (c === "\n") return "an empty line"; return "<code>"+ICA.esc(c)+"</code>"; }
function markLine(s, col){
  var x = String(s), at = x.charAt(col), show = at === "" ? " " : at === " " ? "␣" : at === "\t" ? "⇥" : at;
  return ICA.esc(x.slice(0, col)) + '<mark>' + ICA.esc(show) + '</mark>' + ICA.esc(x.slice(col + 1));
}
ICA.codeAdvice = function(d, typed){
  var q = d.got && CURLY[d.got], say;
  if (q && (d.want === q || d.want === q.charAt(0))){
    say = d.got === "—" || d.got === "–" ? "Your keyboard typed a long dash (<code>"+d.got+"</code>) where the code has <code>"+ICA.esc(d.want === "-" && q === "--" ? "--" : q)+"</code>. Phone keyboards turn <code>--</code> into a dash by themselves."
      : d.got === "…" ? "Your keyboard typed one “…” character where the code has three dots <code>...</code>. Phone keyboards do this by themselves."
      : "Your keyboard typed a curly quote (<code>"+d.got+"</code>) where the code needs a straight one (<code>"+ICA.esc(q)+"</code>). Code only understands straight quotes.";
    return say + " On an iPhone or iPad, turn off <b>Settings → General → Keyboard → Smart Punctuation</b>. On Android, press and hold the quote key and choose the straight one.";
  }
  if (d.missingLine) return "Line "+(d.line+1)+" is missing. It should be: <code>"+ICA.esc(d.wl)+"</code>";
  if (d.extraLine) return "There’s an extra line at the end: <code>"+ICA.esc(d.gl)+"</code>. The code stops before it.";
  if (d.got != null && d.want != null && d.got !== d.want && d.got.toLowerCase() === d.want.toLowerCase()) return "Check capital letters: the code has "+charName(d.want)+" here, and you typed "+charName(d.got)+". Code treats capital and small letters as different.";
  if (d.want === " " && d.got != null) return "A space is missing here: the code has a space before "+charName(d.wl.charAt(d.col + 1))+".";
  if (d.got === " " && d.want != null) return "There’s an extra space here. The code has "+charName(d.want)+" straight after "+(d.col ? charName(d.wl.charAt(d.col - 1)) : "the start of the line")+".";
  if (d.got == null) return "Your line stops early. Next comes "+charName(d.want)+".";
  if (d.want == null) return "There’s extra text at the end of the line: <code>"+ICA.esc(d.gl.slice(d.col))+"</code>.";
  return "The code has "+charName(d.want)+" here, and you typed "+charName(d.got)+".";
};
RENDER.code = function(el, ex, api){
  var id = "c_"+(ex.id||Math.random().toString(36).slice(2)), lines = String(ex.code).split("\n"), multi = lines.length > 1;
  var lang = {html:"HTML", css:"CSS", js:"JavaScript", sh:"Command line", py:"Python", r:"R", sql:"SQL", txt:"Text"}[ex.lang] || "Code";
  var attrs = ' id="'+id+'" class="codein" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" translate="no"';
  el.innerHTML = head(ex)+'<figure class="codeblk typecode"><figcaption><span class="cbl">Type this · '+lang+'</span></figcaption><pre><code class="lang-'+ICA.esc(ex.lang || "txt")+'">'+ICA.esc(ex.code)+'</code></pre></figure>'+
    '<label class="lb" for="'+id+'">Your typing</label>'+(multi ? '<textarea'+attrs+' rows="'+(lines.length + 1)+'" wrap="off"></textarea>' : '<input type="text"'+attrs+'>')+
    '<div class="row"><button type="button" class="btn primary" data-check>Check</button></div><div class="small muted">Type it yourself, letter by letter: copying doesn’t teach your fingers. Spaces at the end of a line don’t matter; capitals and other spaces do.</div><div class="fbw"></div>';
  var inp = el.querySelector(".codein"), fbw = el.querySelector(".fbw"), chk = el.querySelector("[data-check]");
  /* Tab types spaces in a code box that needs indenting (Shift+Tab still leaves the box) */
  if (multi && /\n[ \t]/.test(ex.code)) inp.addEventListener("keydown", function(e){
    if (e.key !== "Tab" || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault();
    var a = inp.selectionStart, z = inp.selectionEnd; inp.value = inp.value.slice(0, a) + "    " + inp.value.slice(z); inp.setSelectionRange(a + 4, a + 4);
  });
  function go(){
    var v = inp.value;
    if (!v.trim()){ fbw.innerHTML = fbBox("part", "Type the code first.", ""); return; }
    var d = ICA.codeDiff(v, ex.code);
    if (!d){ fbw.innerHTML = fbBox("ok", "Exactly right.", ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : ""); api.attempt(true); inp.readOnly = true; chk.disabled = true; return; }
    api.attempt(false);
    var hit = (ex.wrongs || []).filter(function(w){ return !ICA.codeDiff(v, w.v); })[0];
    var where = (multi ? "Line "+(d.line + 1)+", character "+(d.col + 1) : "Character "+(d.col + 1));
    var cmp = d.missingLine || d.extraLine ? "" : '<pre class="cdiff"><span class="cdl">Code:</span> '+markLine(d.wl, d.col)+'\n<span class="cdl">Yours:</span> '+markLine(d.gl, d.col)+'</pre>';
    var curly = ICA.codeCurly(v), more = curly && !(d.got && CURLY[d.got]) ? '<div class="small">Also: your typing has a curly character (<code>'+ICA.esc(curly)+'</code>) somewhere. Code needs straight quotes <code>"</code> <code>\'</code>; on an iPhone, turn off Settings → General → Keyboard → Smart Punctuation.</div>' : "";
    fbw.innerHTML = fbBox("no", "Not quite. "+where+":", "<div>"+(hit ? ICA.md(hit.why) : ICA.codeAdvice(d, v))+"</div>"+cmp+more);
  }
  chk.addEventListener("click", go);
  if (!multi) inp.addEventListener("keydown", function(e){ if (e.key === "Enter") go(); });
  inp.addEventListener("input", function(){ if (fbw.querySelector(".fb.part")) fbw.innerHTML = ""; });
};

/* ---------- typing: romaji → kana as you type (like a Japanese keyboard on a computer) ----------
   ICA.toKana("kyouha") → "きょうは"; katakana:true → カタカナ with - → ー. A trailing n stays n until the next key
   (so "na" can still be typed); final:true turns it into ん. Kana typed with a Japanese keyboard passes through. */
var ROMA = (function(){
  var t = {}, V = "aiueo", H = "あいうえお";
  var rows = {"":"あいうえお", k:"かきくけこ", s:"さしすせそ", t:"たちつてと", n:"なにぬねの", h:"はひふへほ", m:"まみむめも", y:"や-ゆ-よ", r:"らりるれろ", w:"わ--を",
    g:"がぎぐげご", z:"ざじずぜぞ", d:"だぢづでど", b:"ばびぶべぼ", p:"ぱぴぷぺぽ", x:"ぁぃぅぇぉ", l:"ぁぃぅぇぉ"};
  Object.keys(rows).forEach(function(c){ for (var i = 0; i < 5; i++){ var k = rows[c][i]; if (k !== "-") t[c + V[i]] = k; } });
  "shi:し,chi:ち,tsu:つ,tu:つ,fu:ふ,ji:じ,zi:じ,si:し,ti:ち,hu:ふ,wo:を,ye:いぇ,wi:うぃ,we:うぇ,va:ゔぁ,vi:ゔぃ,vu:ゔ,ve:ゔぇ,vo:ゔぉ,fa:ふぁ,fi:ふぃ,fe:ふぇ,fo:ふぉ,she:しぇ,je:じぇ,che:ちぇ,thi:てぃ,dhi:でぃ,twu:とぅ,dwu:どぅ,tsa:つぁ,xtu:っ,ltu:っ,xtsu:っ,ltsu:っ,xya:ゃ,xyu:ゅ,xyo:ょ,lya:ゃ,lyu:ゅ,lyo:ょ,xwa:ゎ,dzu:づ,nn:ん,-:ー"
    .split(",").forEach(function(p){ var i = p.indexOf(":"); t[p.slice(0, i)] = p.slice(i + 1); });
  t["n'"] = "ん";
  var Y = {ky:"き",gy:"ぎ",sy:"し",zy:"じ",ty:"ち",dy:"ぢ",ny:"に",hy:"ひ",by:"び",py:"ぴ",my:"み",ry:"り",cy:"ち",jy:"じ"};
  Object.keys(Y).forEach(function(c){ t[c + "a"] = Y[c] + "ゃ"; t[c + "u"] = Y[c] + "ゅ"; t[c + "o"] = Y[c] + "ょ"; t[c + "e"] = Y[c] + "ぇ"; t[c + "i"] = Y[c] + "ぃ"; });
  "sh:し,ch:ち,j:じ".split(",").forEach(function(p){ var a = p.split(":"); t[a[0] + "a"] = a[1] + "ゃ"; t[a[0] + "u"] = a[1] + "ゅ"; t[a[0] + "o"] = a[1] + "ょ"; });
  t.ja = "じゃ"; t.ju = "じゅ"; t.jo = "じょ"; t.cha = "ちゃ"; t.chu = "ちゅ"; t.cho = "ちょ"; t.sha = "しゃ"; t.shu = "しゅ"; t.sho = "しょ";
  return t;
})();
ICA.toKata = function(s){ return s.replace(/[ぁ-ゖ]/g, function(c){ return String.fromCharCode(c.charCodeAt(0) + 0x60); }); };
ICA.toHira = function(s){ return s.replace(/[ァ-ヶ]/g, function(c){ return String.fromCharCode(c.charCodeAt(0) - 0x60); }); };
ICA.toKana = function(s, o){
  o = o || {}; var out = "", i = 0, low = s.toLowerCase();
  while (i < low.length){
    var c = low[i];
    if (!/[a-z'\-]/.test(c)){ out += s[i]; i++; continue; }
    if (c === "n" && i + 1 < low.length && !/[aiueoyn']/.test(low[i + 1])){ out += "ん"; i++; continue; }   // kanji → かんじ
    if (c === "n" && low[i + 1] === "n" && i + 2 === low.length && !o.final){ out += s.slice(i); break; }   // nn: wait for the next key
    if (c === "n" && low[i + 1] === "n" && /[aiueoy]/.test(low[i + 2] || "")){ out += "ん"; i++; continue; }   // minna → みんな, konnichiwa → こんにちわ
    if (/[bcdfghjklmpqrstvwxyz]/.test(c) && c !== "n" && low[i + 1] === c){ out += "っ"; i++; continue; }   // kitte → きって
    if (c === "t" && low[i + 1] === "c" && low[i + 2] === "h"){ out += "っ"; i++; continue; }                 // matcha → まっちゃ
    var hit = null;
    for (var L = 4; L >= 1; L--){ var k = low.substr(i, L); if (k.length === L && ROMA[k]){ hit = k; break; } }
    if (hit){ out += ROMA[hit]; i += hit.length; continue; }
    if (c === "n" && i === low.length - 1 && o.final){ out += "ん"; i++; continue; }
    out += s.slice(i); break;   // an unfinished syllable (k, ky, ts): keep it as typed until the next key
  }
  if (o.katakana) out = ICA.toKata(out);
  return out;
};
/* how close a typed kana answer is: 'same', or a hint for the commonest slips */
function kanaNorm(s){ return ICA.toHira(String(s).normalize("NFKC")).replace(/[\s。、．，.,!！?？「」]/g, ""); }
function kanaSlip(got, want){
  var g = kanaNorm(got), w = kanaNorm(want); if (g === w) return "same";
  var nod = function(x){ return x.normalize("NFD").replace(/[゙゚]/g, "").normalize("NFC"); };
  var big = function(x){ return x.replace(/[ぁぃぅぇぉっゃゅょゎ]/g, function(c){ return String.fromCharCode(c.charCodeAt(0) + 1); }); };
  var nolong = function(x){ return x.replace(/ー/g, "").replace(/([おこそとのほもよろごぞどぼぽょ])う/g, "$1").replace(/([えけせてねへめれげぜでべぺ])い/g, "$1").replace(/(.)\1/g, "$1"); };
  var part = function(x){ return x.replace(/は/g, "わ").replace(/へ/g, "え").replace(/を/g, "お"); };
  if (part(g) === part(w)) return "Close: the particles are written は (wa), へ (e) and を (wo), even though they sound like わ, え and お.";
  if (w.indexOf("ー") >= 0 && g.indexOf("ー") < 0 && Math.abs(g.length - w.length) <= 3) return "Close: katakana long vowels use ー. Type a hyphen (-) after the syllable.";
  if (nod(g) === nod(w)) return "Close: check the ゛ and ゜ marks (か/が, は/ば/ぱ).";
  if (big(g) === big(w)) return "Close: check the small kana (つ/っ, や/ゃ).";
  if (nolong(g) === nolong(w)) return "Close: check the long vowels (おう, えい, ー) and double letters.";
  return null;
}
RENDER.type = function(el, ex, api){
  var id = "t_"+(ex.id||Math.random().toString(36).slice(2)), answers = [].concat(ex.answer);
  var kata = ex.script ? ex.script === "katakana" : /^[ァ-ヶー・\s]+$/.test(answers[0]);
  var sayBtn = ex.say ? '<button type="button" class="btn small" data-hear>▶ Listen</button>' : "";
  el.innerHTML = head(ex)+(sayBtn ? '<div class="row">'+sayBtn+'</div>' : "")+'<div class="numrow typerow"><label class="lb" for="'+id+'">Your answer</label><input type="text" id="'+id+'" lang="ja" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="'+(kata ? "e.g. ko-hi- → コーヒー" : "e.g. mizu → みず")+'"><button type="button" class="btn primary" data-check>Check</button></div><div class="small muted">Romaji turns into '+(kata ? "katakana" : "hiragana")+' as you type; nn or n’ gives ん'+(kata ? ", and a hyphen gives the long-vowel mark ー" : "")+'. A Japanese keyboard works too.</div><div class="fbw"></div>';
  var inp = el.querySelector("input"), fbw = el.querySelector(".fbw"), composing = false;
  if (ex.say){ el.querySelector("[data-hear]").addEventListener("click", function(e){ ICA.say("ja", ex.say, e.currentTarget); }); }
  inp.addEventListener("compositionstart", function(){ composing = true; });
  inp.addEventListener("compositionend", function(){ composing = false; conv(); });
  /* a final "nn" shows ん at once (testers expected it); if a vowel or y follows, it was みんな-style after all, so the n comes back */
  var nnShown = false;
  function conv(){ if (composing) return; var v = inp.value;
    if (nnShown && /[んン][aiueoy][a-z]*$/i.test(v)) v = v.replace(/[んン]([aiueoy][a-z]*)$/i, "nn$1");
    nnShown = false;
    var k = ICA.toKana(v, {katakana:kata});
    if (/nn$/i.test(k)){ k = k.slice(0, -2) + (kata ? "ン" : "ん"); nnShown = true; }
    if (k !== inp.value){ var end = inp.selectionStart === inp.value.length; inp.value = k; if (end) inp.setSelectionRange(k.length, k.length); } }
  inp.addEventListener("input", conv);
  function done(){ inp.disabled = true; el.querySelector("[data-check]").disabled = true; }
  function go(){
    inp.value = ICA.toKana(inp.value, {katakana:kata, final:true});
    var v = inp.value.trim();
    if (!v){ fbw.innerHTML = fbBox("part", "Type your answer first.", ""); return; }
    if (/[a-z]/i.test(v)){ fbw.innerHTML = fbBox("part", "Part of that is still in romaji.", "<div>Finish the syllable, or use nn for ん.</div>"); return; }
    /* kanji typed with a Japanese keyboard (Nov 2026): accept a listed written form (ex.accept), else ask for kana, not counted as a try */
    if (/[㐀-鿿々]/.test(v)){
      var norm = function(x){ return String(x).normalize("NFKC").replace(/\s/g, ""); };
      if ((ex.accept || []).some(function(a){ return norm(a) === norm(v); })){ fbw.innerHTML = fbBox("ok", "Correct.", "<div>In kana: <span lang=\"ja\">"+ICA.esc(answers[0])+"</span></div>"+(ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : "")); api.attempt(true); done(); return; }
      fbw.innerHTML = fbBox("part", "Please type this one in kana.", "<div>This exercise checks the reading, so write it in hiragana (or katakana), not kanji.</div>"); return;
    }
    /* "kinnyoubi": phone keyboards differ on nn + y/vowel (きんようび vs きんにょうび); accept the reading the answer has */
    var nnAlt = v.replace(/んに([ゃゅょ])/g, function(m, y){ return "ん" + {"ゃ":"や","ゅ":"ゆ","ょ":"よ"}[y]; }).replace(/ん([なにぬねの])/g, function(m, k){ return "ん" + "あいうえお"["なにぬねの".indexOf(k)]; });
    if (nnAlt !== v && !answers.some(function(a){ return kanaSlip(v, a) === "same"; }) && answers.some(function(a){ return kanaSlip(nnAlt, a) === "same"; })){ v = nnAlt; inp.value = v; }
    if (answers.some(function(a){ return kanaSlip(v, a) === "same"; })){
      var exact = answers.some(function(a){ return String(a).normalize("NFKC").replace(/\s/g, "") === v.normalize("NFKC").replace(/\s/g, ""); });
      fbw.innerHTML = fbBox("ok", "Correct.", (exact ? "" : "<div>Written as: <span lang=\"ja\">"+ICA.esc(answers[0])+"</span></div>")+(ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : ""));
      api.attempt(true); done(); return;
    }
    api.attempt(false);
    var hit = (ex.wrongs||[]).filter(function(w){ return kanaSlip(v, w.v) === "same"; })[0];
    var near = hit ? null : kanaSlip(v, answers[0]);
    /* particle spelled by sound (でわ for では, お for を, え for へ): say so instead of "Try again" */
    if (!hit && answers.some(function(a){ var A = String(a).normalize("NFKC").replace(/\s/g, ""), V = v.normalize("NFKC").replace(/\s/g, ""); if (A.length !== V.length || A === V) return false; for (var j = 0; j < A.length; j++){ if (A[j] !== V[j] && !((A[j] === "は" && V[j] === "わ") || (A[j] === "を" && V[j] === "お") || (A[j] === "へ" && V[j] === "え"))) return false; } return true; }))
      near = "Close: the particles は, を and へ are said *wa*, *o* and *e*, but written は, を and へ. Check the particle in your answer.";
    fbw.innerHTML = fbBox("no", "Not quite.", "<div>"+(hit ? ICA.md(hit.why) : near || (ex.hint2 ? ICA.md(ex.hint2) : "Try again."))+"</div>"+(api.state.tries >= 2 ? '<div class="row"><button type="button" class="btn small" data-show>Show the answer</button></div>' : ""));
    var sb = fbw.querySelector("[data-show]");
    if (sb) sb.addEventListener("click", function(){ api.solved(false); inp.value = answers[0]; done(); fbw.innerHTML = fbBox("part", "The answer is <span lang=\"ja\">"+ICA.esc(answers[0])+"</span>.", ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : ""); });
  }
  el.querySelector("[data-check]").addEventListener("click", go);
  inp.addEventListener("keydown", function(e){ if (e.key === "Enter" && !e.isComposing && !composing) go(); });
};

/* IPA answers (How English Works, Nov 2026): a text box plus on-screen IPA keys, so nobody needs to install a keyboard.
   ex.answer: one or more accepted transcriptions. Slashes, brackets and spaces don't matter; "r" and "ɹ", "g" and "ɡ",
   ":" and "ː" count as the same. Stress marks (ˈ ˌ) are ignored unless ex.stress is true. ex.keys can replace the key set.
   ex.wrongs: [{v:"…", why:"…"}] for expected mistakes. */
ICA.IPA_KEYS = ["i","ɪ","e","ɛ","æ","ɑ","ɒ","ɔ","ʊ","u","ʌ","ə","ɜ","ɚ","ɝ","eɪ","aɪ","ɔɪ","oʊ","əʊ","aʊ","ɪə","eə","ʊə","θ","ð","ʃ","ʒ","tʃ","dʒ","ŋ","j","ɹ","ɾ","ʔ","ˈ","ˌ","ː"];
ICA.ipaNorm = function(x, stress){
  x = String(x).normalize("NFC").replace(/[\/\[\]\s.]/g, "").replace(/ɡ/g, "g").replace(/r/g, "ɹ").replace(/:/g, "ː").replace(/'/g, "ˈ").replace(/,/g, "ˌ");
  return stress ? x : x.replace(/[ˈˌ]/g, "");
};
RENDER.ipa = function(el, ex, api){
  var id = "ipa_"+(ex.id||Math.random().toString(36).slice(2)), answers = [].concat(ex.answer), keys = ex.keys || ICA.IPA_KEYS;
  el.innerHTML = head(ex)+'<div class="numrow typerow"><label class="lb" for="'+id+'">Your transcription</label><input type="text" id="'+id+'" class="ipa-in" lang="und" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="e.g. /ʃɪp/"><button type="button" class="btn primary" data-check>Check</button></div>'+
    '<div class="ipakeys" role="group" aria-label="IPA symbols">'+keys.map(function(k){ return '<button type="button" class="ipak" data-k="'+ICA.esc(k)+'" aria-label="Insert '+ICA.esc(k)+'">'+ICA.esc(k)+'</button>'; }).join("")+'</div>'+
    '<div class="small muted">Type ordinary letters on your keyboard and tap the keys for the special symbols. Slashes are optional'+(ex.stress ? '; this one checks the stress mark ˈ too' : '')+'.</div><div class="fbw"></div>';
  var inp = el.querySelector("input"), fbw = el.querySelector(".fbw");
  el.querySelector(".ipakeys").addEventListener("click", function(e){
    var b = e.target.closest("[data-k]"); if (!b || inp.disabled) return;
    var k = b.getAttribute("data-k"), a = inp.selectionStart != null ? inp.selectionStart : inp.value.length, z = inp.selectionEnd != null ? inp.selectionEnd : a;
    inp.value = inp.value.slice(0, a) + k + inp.value.slice(z); inp.focus(); inp.setSelectionRange(a + k.length, a + k.length);
  });
  function done(){ inp.disabled = true; el.querySelector("[data-check]").disabled = true; }
  function go(){
    var v = inp.value.trim(); if (!v){ fbw.innerHTML = fbBox("part", "Type your transcription first.", ""); return; }
    var nv = ICA.ipaNorm(v, ex.stress);
    if (answers.some(function(a){ return ICA.ipaNorm(a, ex.stress) === nv; })){ fbw.innerHTML = fbBox("ok", "Correct.", (ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : "")); api.attempt(true); done(); return; }
    api.attempt(false);
    var hit = (ex.wrongs||[]).filter(function(w){ return ICA.ipaNorm(w.v, ex.stress) === nv; })[0];
    var stressOnly = ex.stress && answers.some(function(a){ return ICA.ipaNorm(a) === ICA.ipaNorm(v); });
    fbw.innerHTML = fbBox("no", "Not quite.", "<div>"+(hit ? ICA.md(hit.why) : stressOnly ? "The sounds are right. Check where the stress mark ˈ goes: it comes just before the stressed syllable." : (ex.hint2 ? ICA.md(ex.hint2) : "Try again. Say the word slowly and write one symbol for each sound."))+"</div>"+(api.state.tries >= 2 ? '<div class="row"><button type="button" class="btn small" data-show>Show the answer</button></div>' : ""));
    var sb = fbw.querySelector("[data-show]");
    if (sb) sb.addEventListener("click", function(){ api.solved(false); inp.value = "/"+answers[0].replace(/^\/|\/$/g, "")+"/"; done(); fbw.innerHTML = fbBox("part", "The answer is /"+ICA.esc(answers[0].replace(/^\/|\/$/g, ""))+"/.", ex.why ? "<div>"+ICA.md(ex.why)+"</div>" : ""); });
  }
  el.querySelector("[data-check]").addEventListener("click", go);
  inp.addEventListener("keydown", function(e){ if (e.key === "Enter") go(); });
};

/* ---------- backup helpers ---------- */
ICA.exportText = function(){ return JSON.stringify(ICA.load(), null, 1); };
ICA.download = function(name, text){
  try {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], {type:"application/json"})); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 500); return true;
  } catch(e){ return false; }
};
ICA.copy = function(text, done){
  function fallback(){ var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly",""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand("copy"); } catch(e){} document.body.removeChild(ta); done(ok); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function(){ done(true); }, fallback); else fallback();
};

ICA.applySettings();
})();


/* ---------- Audio: ▶ buttons for Japanese examples and Mugi's lines ----------
   data/audio-index.js sets window.ICA_AUDIO = {ja:{text:file}, mugi:{text:file}, en:{text:file}}; clips live in audio/.
   Japanese text is found after rendering: runs of <span lang="ja"> and <ruby lang="ja"> that sit side by side. */
ICA.audioIndex = function(){ var a = window.ICA_AUDIO || {ja:{}, mugi:{}}; if (!a.en) a.en = {};   /* en: model English lines (US voice, Speaking Lab) */ if (window.ICA_STORY_AUDIO) a.story = window.ICA_STORY_AUDIO; a.listen = window.ICA_LISTEN || {}; return a; };
ICA.sayText = function(nodes){ return nodes.map(function(n){ if (n.nodeType === 3) return n.nodeValue; var c = n.cloneNode(true); ICA.$$("rt,rp", c).forEach(function(r){ r.parentNode.removeChild(r); }); return c.textContent; }).join("").replace(/\s+/g, " ").trim(); };
function jaNode(n){ return n && n.nodeType === 1 && (n.tagName === "SPAN" || n.tagName === "RUBY") && n.getAttribute("lang") === "ja" && !n.classList.contains("say"); }
/* a tappable word inside a Japanese line ("Spot it" exercises): part of the spoken line, not a break in it */
function segNode(n){ return !!(n && n.nodeType === 1 && n.tagName === "BUTTON" && n.classList.contains("seg") && /[ぁ-ヿ㐀-鿿]/.test(n.textContent) && !/[A-Za-z]/.test(n.textContent)); }
function readOf(x){ if (x.nodeType === 3) return x.nodeValue; if (x.tagName === "RUBY"){ var rt = x.querySelector("rt"); return rt ? rt.textContent : x.textContent; } return Array.prototype.map.call(x.childNodes, readOf).join(""); }
/* text between two Japanese runs that still belongs to one spoken line: Japanese punctuation, the spaces of beginner
   spacing (わたしは がくせいです), a "+" after a kanji with furigana (飲 + みます), or a placeholder letter (A は B ほど) */
var PH = /^\s*[XYABC]?\s*$/;
function joins(x){
  if (!x || x.nodeType !== 3 || !(jaNode(x.nextSibling) || segNode(x.nextSibling))) return false;
  var v = x.nodeValue;
  if (/^[　-〿！-｠]+$/.test(v)) return true;
  if (/^\s*[+＋]\s*$/.test(v)) return !!(x.previousSibling && x.previousSibling.tagName === "RUBY");
  if (/^\s*[XYABC]\s*$/.test(v) && /[ぁ-ゖ]$/.test(x.previousSibling ? x.previousSibling.textContent : "")) return true;   // は B より
  if (!/^\s+$/.test(v)) return false;
  /* plain spaces: only beginner spacing, after a word or particle ending in hiragana and before a word (これは ほんです),
     not a kana-chart row (あ い う), a word and its reading (富士山 ふじさん) or a list of kanji */
  var L = x.previousSibling ? x.previousSibling.textContent.replace(/\s/g, "") : "", R = x.nextSibling.textContent.replace(/\s/g, "");
  if (!/[ぁ-ゖ]$/.test(L) || !(L.length >= 2 || /^[はがをにでともへの]$/.test(L))) return false;
  if (R.length < 2 && x.nextSibling.tagName !== "RUBY") return false;
  if (/^[ぁ-ゖ]+$/.test(L) && /^[ぁ-ゖ]+$/.test(R) && L.length + R.length <= 4 && !/^[はがをにでともへの]$/.test(L)) return false;   // chart rows (きゃ きゅ)
  return true;
}
/* groups of neighbouring Japanese nodes: [{nodes, key}] (also used by tools/extract_audio to list what to record) */
ICA.sayGroups = function(root){
  var out = [], seen = new Set();
  ICA.$$('span[lang="ja"],ruby[lang="ja"]', root).forEach(function(n){
    if (seen.has(n) || n.closest(".say,rt,.ttsb") || (n.parentElement && n.parentElement.closest("ruby"))) return;
    if (n.parentElement && segNode(n.parentElement)){ if (n.previousSibling) return; n = n.parentElement; }   // a tappable word: its line may start here
    var prev = n.previousSibling; if (jaNode(prev) || segNode(prev) || (joins(prev) && (jaNode(prev.previousSibling) || segNode(prev.previousSibling)))) return;   // not the start of a run
    var g = [n]; seen.add(n); if (segNode(n)) ICA.$$('span[lang="ja"],ruby[lang="ja"]', n).forEach(function(c){ seen.add(c); }); var x = n.nextSibling;
    while (x && (jaNode(x) || segNode(x) || (x.nodeType === 3 && /^[　-〿！-｠]+$/.test(x.nodeValue)) || joins(x))){ g.push(x); if (x.nodeType === 1){ seen.add(x); ICA.$$('span[lang="ja"],ruby[lang="ja"]', x).forEach(function(c){ seen.add(c); }); } x = x.nextSibling; }
    while (g.length > 1 && g[g.length - 1].nodeType === 3 && !/[^\s]/.test(g[g.length - 1].nodeValue)) g.pop();
    var lead = prev && prev.nodeType === 3 && prev.nodeValue.match(/(?:^|[\s(（「“])([XYABC])\s*$/);   // "X は どこですか": the placeholder before it
    if (lead && !/^[ぁ-ゖ]/.test(ICA.sayText(g))) lead = null;   // only before a particle (X は, A な), not a speaker label (A：…) or a noun
    var key = (lead ? lead[1] + " " : "") + ICA.sayText(g), read = g.map(readOf).join("").replace(/\s+/g, " ").trim();
    if (lead) read = lead[1] + " " + read;
    var core = key.replace(/[　-〿！-｠・\s]/g, "");
    if (!/[ぁ-んァ-ヴ㐀-鿿々]/.test(key) || /^[っゃゅょぁぃぅぇぉッャュョァィゥェォー゛゜]+$/.test(core)) return;
    if (/[㐀-鿿々]/.test(core) && core.length === 1 && read === key) return;   // a lone kanji with no reading given
    if (/^[㐀-鿿々](・[㐀-鿿々])+$/.test(key) && read === key) return;            // a list of lone kanji (上・下・中): no reading given either
    if (core === "は" || core === "へ"){   // letter (ha/he) or particle (wa/e)? only when the romaji written next to it says
      var t = "", y = g[g.length - 1].nextSibling; for (var j = 0; y && j < 3; j++, y = y.nextSibling) t += y.textContent;
      var m = t.match(/^\s*\(\s*(ha|wa|he|e)\b/i); if (!m) return;
      key = core + "|" + m[1].toLowerCase();
    }
    out.push({nodes:g, key:key, read:read});
  });
  return out;
};
var AUD = {cache:{}, el:null, btn:null, kind:null};
/* volume, 0..1, from Settings: every voice is "voice" x its own slider (Mugi, or everyone else); arcade music and effects stand alone */
ICA.vol = function(kind){
  var v = (ICA.load().settings || {}).vol || {}, g = function(k){ var n = parseFloat(v[k]); return isNaN(n) ? 1 : Math.max(0, Math.min(100, n)) / 100; };
  if (kind === "music" || kind === "fx") return g(kind);
  return g("voice") * (kind === "mugi" ? g("mugi") : g("cast"));
};
/* phones that ignore audio.volume (iPhone, iPad): route the player through a gain node instead */
var VOLRO = (function(){ try { var t = new Audio(); t.volume = 0.5; return t.volume === 1; } catch(e){ return false; } })(), VAC = null, VGAIN = null;
function setVol(){
  if (!AUD.el) return; var v = ICA.vol(AUD.kind);
  if (!VOLRO){ AUD.el.volume = v; return; }
  try {
    if (!VAC){ VAC = new (window.AudioContext || window.webkitAudioContext)(); VGAIN = VAC.createGain(); VAC.createMediaElementSource(AUD.el).connect(VGAIN); VGAIN.connect(VAC.destination); }
    if (VAC.state === "suspended" && VAC.resume) VAC.resume(); VGAIN.gain.value = v;
  } catch(e){}
}
ICA.setVolume = setVol;
/* startup volume (intro and setup; owner asked 20 Nov 2026): one slider that sets voices, music and effects together.
   Any of the three nobody has chosen yet starts at 50%. Settings → Sound still has the separate sliders. */
ICA.startVolDefaults = function(){
  var st = ICA.load(); st.settings = st.settings || {}; var v = st.settings.vol = st.settings.vol || {}, ch = false;
  ["voice", "music", "fx"].forEach(function(k){ if (v[k] == null){ v[k] = 50; ch = true; } });
  if (ch) ICA.save(true);
};
ICA.volControl = function(cls){
  var cur = function(){ var n = parseFloat(((ICA.load().settings || {}).vol || {}).music); return isNaN(n) ? 100 : n; }, last = cur() || 50;
  var w = document.createElement("div"); w.className = "volctl" + (cls ? " " + cls : "");
  w.innerHTML = '<button type="button" class="vc-b"></button><input type="range" min="0" max="100" step="5" aria-label="Volume">';
  var b = w.firstChild, r = w.lastChild;
  function icon(v){
    var waves = v ? '<path d="M15.5 9.2a4 4 0 0 1 0 5.6"/>' + (v > 40 ? '<path d="M18.4 6.4a8 8 0 0 1 0 11.2"/>' : '') : '<path d="M16 9.5l5 5M21 9.5l-5 5"/>';
    return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/>' + waves + '</svg>';
  }
  function show(v){ r.value = v; b.innerHTML = icon(v); b.setAttribute("aria-label", v ? "Mute" : "Sound on"); r.setAttribute("aria-valuetext", v ? v + "%" : "Off"); r.style.setProperty("--p", v + "%"); }
  function set(v){
    var s = ICA.load(); s.settings = s.settings || {}; s.settings.vol = s.settings.vol || {};
    ["voice", "music", "fx"].forEach(function(k){ s.settings.vol[k] = v; });
    ICA.save(true); setVol(); if (v) last = v; show(v);
    try { document.dispatchEvent(new CustomEvent("ica:settings", {detail:{k:"vol", v:"music"}})); } catch(x){}
  }
  r.addEventListener("input", function(){ set(+r.value); });
  r.addEventListener("change", function(){ ICA.save(); });
  b.addEventListener("click", function(e){ e.stopPropagation(); set(+r.value ? 0 : (last || 50)); ICA.save(); });
  w.addEventListener("click", function(e){ e.stopPropagation(); });
  show(cur());
  return w;
};
/* "Keep playing" in the story: when a line ends, the next line plays if it follows directly (it stops at narration, props, notes and breaks) */
function storyNext(btn){
  if (!btn || !btn.isConnected || ((ICA.load().settings || {}).storyChain !== "on")) return false;
  var cur = btn.closest(".sline"), nl = cur && cur.nextElementSibling;          // stops at narration, a prop, a note or a scene break
  var nx = nl && nl.classList.contains("sline") ? nl.querySelector(".ttsb.sl") : null; if (!nx) return false;
  try { nx.scrollIntoView({block:"center", behavior:"smooth"}); } catch(e){ nx.scrollIntoView(); }
  setTimeout(function(){ if (!AUD.btn || AUD.btn === btn) ICA.say("story", nx.getAttribute("data-key"), nx); }, 650);
  return true;
}
ICA.say = function(kind, key, btn){
  var many = String(key).split("\u0001");
  if (many.length > 1){ var i = 0; AUD.gap = kind === "ja" ? 450 : 0; AUD.queue = function(){ i++; if (i < many.length){ ICA.say(kind, many[i], btn); if (btn) btn.classList.add("playing"); } else AUD.queue = null; }; AUD.queueKeep = true; ICA.say(kind, many[0], btn); return true; }
  if (!AUD.queueKeep) AUD.queue = null; AUD.queueKeep = false;
  var f = (ICA.audioIndex()[kind] || {})[key]; if (!f) return false;
  var url = ICA.base + "audio/" + f, st = ICA.load().settings || {}, rate = parseFloat(st.audioSpeed) || 1;
  if (!AUD.el){ AUD.el = new Audio(); try { AUD.el.setAttribute("data-voice", ""); document.body.appendChild(AUD.el); } catch(x){}   /* in the page, so music can hear it start and fade under it */ AUD.el.addEventListener("ended", function(){ if (AUD.queue){ var q = AUD.queue; setTimeout(function(){ if (AUD.queue !== q) return; AUD.queueKeep = true; q(); }, AUD.gap || 0); return; } var done = AUD.btn, k = AUD.kind; if (AUD.btn) AUD.btn.classList.remove("playing"); AUD.btn = null; if (k === "story") storyNext(done); }); }
  var a = AUD.el; a.pause(); if (AUD.btn) AUD.btn.classList.remove("playing");
  a.src = AUD.cache[url] || url; a.playbackRate = rate; try { a.preservesPitch = true; } catch(e){}
  AUD.kind = kind; setVol();
  var p = a.play(); if (p && p.catch) p.catch(function(){});
  if (btn){ btn.classList.add("playing"); AUD.btn = btn; }
  if (!AUD.cache[url] && window.fetch) fetch(url).then(function(r){ return r.ok ? r.blob() : null; }).then(function(b){ if (b) AUD.cache[url] = URL.createObjectURL(b); }).catch(function(){});
  return true;
};
function ttsBtn(kind, key, label){
  var b = document.createElement("button"); b.type = "button"; b.className = "ttsb"; b.setAttribute("data-say", kind); b.setAttribute("data-key", key);
  b.setAttribute("aria-label", label); b.title = label; b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.6a6 6 0 0 1 0 8.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  return b;
}
/* kana-only words whose melody depends on the meaning (あめ: rain or candy). One recording would pick an arbitrary
   accent, so the English gloss written after the word decides: "あめ (rain)" plays 雨, "はな (flower or nose)" plays both */
var PITCHPAIR = {"あめ":[["rain","雨"],["candy","飴"]], "はし":[["chopsticks","箸"],["bridge","橋"],["edge","端"]], "はな":[["flower","花"],["nose","鼻"]],
  "かき":[["persimmon","柿"],["oyster","牡蠣"]], "さけ":[["salmon","鮭"],["sake","酒"],["alcohol","酒"]], "きる":[["cut","切る"],["wear","着る"],["put on","着る"]]};
function glossKeys(g, idx){
  var opts = PITCHPAIR[g.key]; if (!opts) return null;
  var t = "", y = g.nodes[g.nodes.length - 1].nextSibling;
  for (var j = 0; y && j < 5 && t.length < 60; j++, y = y.nextSibling) t += y.textContent;
  var m = t.match(/^\s*(?:\(([^)]*)\)|meaning ([a-z ]+))/i); if (!m) return null;
  var gl = (m[1] || m[2]).toLowerCase(), ks = [];
  opts.forEach(function(o){ if (new RegExp("\\b" + o[0] + "\\b").test(gl) && ks.indexOf(o[1]) < 0 && idx.ja[o[1]]) ks.push(o[1]); });
  return ks.length ? ks : null;
}
/* a bubble's text as recorded clips: the whole line, or (Arcade, 22 Dec 2026) consecutive sentences that each have a clip,
   such as a result line followed by "And a new best!". Any sentence without a clip: none, so nothing plays half a line. */
function mugiPieces(t, m){
  if (m[t]) return [t];
  var ss = t.split(/(?<=[.!?…])\s+/), out = [], i = 0;
  while (i < ss.length){ var j = ss.length, hit = null; for (; j > i; j--){ var c = ss.slice(i, j).join(" "); if (m[c]){ hit = c; break; } } if (!hit) return []; out.push(hit); i = j; }
  return out;
}
ICA.voiceScan = function(root){
  var idx = ICA.audioIndex(); if (!root || !root.querySelectorAll) return;
  if (idx.ja && Object.keys(idx.ja).length) ICA.sayGroups(root).forEach(function(g){
    var vk = g.key + "|" + g.read; if (idx.ja[vk]) g.key = vk;   // same words, different furigana (何 read なに in a "spot the mistake" item): its own clip
    var label = g.key, paired = false;
    if (!idx.ja[g.key]){ var pk = glossKeys(g, idx); if (pk){ label = g.key + " (" + pk.join(", then ") + ")"; g.key = pk.join("\u0001"); paired = true; } }
    var first = segNode(g.nodes[0]) ? g.nodes[0].parentElement : g.nodes[0];   // a line that starts with a tappable word
    if (!(paired || idx.ja[g.key]) || first.closest("button,label,select,option,[data-nosay]")) return;
    var w = document.createElement("span"); w.className = "say"; w.setAttribute("lang", "ja");
    g.nodes[0].parentNode.insertBefore(w, g.nodes[0]); g.nodes.forEach(function(n){ w.appendChild(n); });
    w.appendChild(ttsBtn("ja", g.key, "Listen: " + label));
  });
  /* Mugi's speech bubbles: one button per bubble, playing its lines in turn (data-say-lines, or its paragraphs) */
  var BUB = ".sbub,.ssay,.bub,.mugi .bubble,.mline,.bsay";
  if (idx.mugi && Object.keys(idx.mugi).length) ICA.$$(BUB, root.matches && root.matches(BUB) ? root.parentNode : root).forEach(function(bub){
    if (bub.querySelector(".ttsb.mugib")) return;
    var clean = function(t){ return t.replace(/\s+/g, " ").replace(/^Mugi:\s*/, "").trim(); };
    var ps = ICA.$$("p", bub), lines = bub.getAttribute("data-say-lines");
    var keys = [];
    (lines ? lines.split("\u0001") : ps.length ? ps.map(function(p){ return clean(p.textContent); }) : [clean(bub.textContent)]).forEach(function(k){ keys = keys.concat(mugiPieces(k, idx.mugi)); });
    if (!keys.length) return;
    var b = ttsBtn("mugi", keys.join("\u0001"), "Hear Mugi"); b.classList.add("mugib");
    (ps.length ? ps[ps.length - 1] : bub).appendChild(b);
    if ((ICA.load().settings || {}).mugiAuto === "on" && !AUTO_DONE.has(bub) && bub.getBoundingClientRect().height && !bub.closest(".sheet")){ AUTO_DONE.add(bub); MUGI_NEXT = b; }
  });
};
document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest(".ttsb"); if (!b) return; e.preventDefault(); e.stopPropagation(); ICA.say(b.getAttribute("data-say"), b.getAttribute("data-key"), b); }, true);
if (window.MutationObserver) (function(){
  var q = [], t = null;
  new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(n){ if (n.nodeType === 1 && !n.classList.contains("ttsb") && !n.classList.contains("say")) q.push(n); }); }); if (!t) t = setTimeout(function(){ var list = q; q = []; t = null; list.forEach(function(n){ if (n.isConnected) ICA.voiceScan(n); }); ICA.autoSay(); }, 40); })
    .observe(document.documentElement, {childList:true, subtree:true});
})();
/* auto-play: a newly shown Mugi bubble (setting "mugiAuto"), else the first Japanese line of a new exercise ("audioAuto") */
var AUTO_DONE = new WeakSet(), MUGI_NEXT = null;
ICA.autoSay = function(){
  var st = ICA.load().settings || {};
  var sheet = document.getElementById("sheetbg"), hidden = function(b){ return sheet && !sheet.contains(b); };   // behind a pop-up: wait for it to close
  if (MUGI_NEXT){ if (hidden(MUGI_NEXT)) return; var m = MUGI_NEXT; MUGI_NEXT = null; if (m.isConnected){ ICA.say("mugi", m.getAttribute("data-key"), m); return; } }
  if (sheet) return;
  if (st.audioAuto !== "on") return;
  var q = ICA.$$(".ex .q .ttsb, .qcard .ttsb").filter(function(b){ var ex = b.closest(".ex,.qcard"); return ex && !AUTO_DONE.has(ex) && !ex.closest(".story") && ex.getBoundingClientRect().height; })[0];   // story check questions never start on their own
  if (q){ AUTO_DONE.add(q.closest(".ex,.qcard")); ICA.say(q.getAttribute("data-say"), q.getAttribute("data-key"), q); }
};

/* pages that don't load the course (the labs) still get the audio list, so Mugi's bubbles can speak there too */
setTimeout(function(){
  if (window.ICA_AUDIO || !document.body) return;
  var sc = document.createElement("script"); sc.src = ICA.base + "data/audio-index.js?v=" + ICA.version;
  sc.onload = function(){ ICA.voiceScan(document.body); ICA.autoSay(); }; document.head.appendChild(sc);
}, 1200);

/* home-screen app: register the service worker from the site root (one folder above shared/) */
(function(){
  try {
    var src = document.currentScript && document.currentScript.src;
    if (!src || !("serviceWorker" in navigator) || location.protocol !== "https:" && location.hostname !== "localhost") return;
    var root = src.replace(/shared\/engine\.js.*$/, "");
    window.addEventListener("load", function(){ navigator.serviceWorker.register(root + "sw.js", {scope: root}).catch(function(){}); });
  } catch(e){}
})();


document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest("[data-copycode]"); if (!b) return; var t = (ICA.codes || {})[b.getAttribute("data-copycode")] || ""; ICA.copy ? ICA.copy(t) : (navigator.clipboard && navigator.clipboard.writeText(t)); b.textContent = "Copied ✓"; setTimeout(function(){ b.textContent = "Copy"; }, 1500); });

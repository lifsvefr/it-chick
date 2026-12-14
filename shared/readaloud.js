/* IT CHICK Academy · Listen (reader pages): reads the page aloud with the device's own voice (the Web Speech API:
   free, no audio files, no credits). Owner asked 1 Dec 2026.
   - One sentence at a time (reliable on every browser; long utterances get cut off on Android and Chrome).
   - The sentence being read is highlighted without changing the page's text (CSS Custom Highlight API; older browsers
     get the whole paragraph highlighted instead), and the page scrolls along.
   - Starts from the first paragraph on screen. While it plays, tap any paragraph to jump there.
   - Pause is done as stop-and-remember (pause() is unreliable on Android); resume restarts the current sentence.
   - At the end of a page it goes on to the next page by itself, but only if the device really spoke on this page.
   - If the device's voice fails (no sound, an error, or "done" before it could have spoken), it tries the sentence
     once more, then stops with a message. Before 13 Dec 2026 a failing voice skipped every sentence at once and
     raced to the end of the book in silence.
   Usage: ICAListen.attach(articleEl, {button: el, next: function(){ return the next-page link or null }}). */
(function(){
  "use strict";
  var SS = window.speechSynthesis, U = window.SpeechSynthesisUtterance;
  if (!SS || !U){ window.ICAListen = {attach: function(){}, supported: false, stop: function(){}}; return; }
  var HL = !!(window.CSS && CSS.highlights && window.Highlight);
  var art = null, opts = {}, list = [], at = 0, playing = false, bar = null, token = 0, voices = [];
  var spoke = false, fails = 0, note = "", plain = false;   /* plain: the chosen voice failed, so let the device pick its own */   /* spoke: the voice really started on this page; fails: failures in a row */
  var RATES = [0.8, 1, 1.2, 1.5];
  function st(){ try { return ICA.load().settings; } catch(e){ return {}; } }
  function save(){ try { ICA.save(true); } catch(e){} }
  function loadVoices(){ voices = SS.getVoices() || []; fillVoices(); }
  loadVoices(); if ("onvoiceschanged" in SS) SS.onvoiceschanged = loadVoices;

  /* ---- what to read: leaf text blocks, minus page furniture, notes and code ---- */
  var BLOCKS = "h1,h2,h3,h4,p,li,figcaption,blockquote,dt,dd";
  var SKIP = ".rtools,.printrow,.rnav,.credit,.fn,.noprint,nav,pre,table,.eyebrow,.ra-bar,script,style";
  function blocks(){
    return Array.prototype.filter.call(art.querySelectorAll(BLOCKS), function(el){
      if (el.closest(SKIP)) return false;
      if (el.querySelector(BLOCKS)) return false;                 // keep the innermost blocks only
      return /[A-Za-z0-9぀-ヿ一-鿿]/.test(el.textContent);
    });
  }
  function textNodes(el){
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {acceptNode: function(n){
      var p = n.parentNode; while (p && p !== el){ if (/^(SUP|SCRIPT|STYLE)$/.test(p.nodeName) || (p.classList && p.classList.contains("ra-skip"))) return NodeFilter.FILTER_REJECT; p = p.parentNode; }
      return NodeFilter.FILTER_ACCEPT; }}), out = [], n;
    while ((n = w.nextNode())) out.push(n);
    return out;
  }
  var SEG = null; try { SEG = new Intl.Segmenter("en", {granularity: "sentence"}); } catch(e){}
  function sentences(s){
    if (SEG){ var r = []; for (var it = SEG.segment(s)[Symbol.iterator](), x; !(x = it.next()).done;) r.push([x.value.index, x.value.index + x.value.segment.length]); return r; }
    var out = [], re = /[^.!?。！？]+[.!?。！？]*["”’)\]]*\s*/g, m; while ((m = re.exec(s))) out.push([m.index, m.index + m[0].length]); return out.length ? out : [[0, s.length]];
  }
  function build(){
    list = [];
    blocks().forEach(function(el){
      var ns = textNodes(el), whole = "", map = [];
      ns.forEach(function(n){ map.push([n, whole.length]); whole += n.nodeValue; });
      if (!whole.trim()) return;
      sentences(whole).forEach(function(se){
        var a = se[0], b = se[1], t = whole.slice(a, b);
        while (a < b && /\s/.test(whole[a])) a++; while (b > a && /\s/.test(whole[b - 1])) b--;
        if (b <= a || !/[A-Za-z0-9぀-ヿ一-鿿]/.test(t)) return;
        var r = document.createRange(); pos(r, map, a, true); pos(r, map, b, false);
        list.push({el: el, range: r, text: whole.slice(a, b).replace(/\s+/g, " ")});
      });
    });
  }
  function pos(r, map, off, start){
    for (var i = map.length - 1; i >= 0; i--) if (map[i][1] <= off || i === 0){
      var n = map[i][0], o = Math.min(n.nodeValue.length, Math.max(0, off - map[i][1]));
      if (start) r.setStart(n, o); else r.setEnd(n, o); return; }
  }

  /* ---- speaking ---- */
  function langOf(t){ return /[぀-ヿ一-鿿]/.test(t) && (t.match(/[぀-ヿ一-鿿]/g) || []).length > t.length / 3 ? "ja-JP" : (document.documentElement.lang || "en-US"); }
  function voiceFor(lang){
    var want = st().listenVoice, pref = lang.slice(0, 2);
    if (want && pref === "en"){ for (var i = 0; i < voices.length; i++) if (voices[i].voiceURI === want) return voices[i]; }
    var vs = voices.filter(function(v){ return (v.lang || "").replace("_", "-").slice(0, 2) === pref; });
    return vs.filter(function(v){ return /^en-US/.test(v.lang) && v.default; })[0] || vs.filter(function(v){ return /^en-US/i.test(v.lang); })[0] || vs[0] || null;
  }
  function rate(){ var r = +st().listenRate; return RATES.indexOf(r) > -1 ? r : 1; }
  function speak(){
    var my = ++token;
    if (at >= list.length){ finish(); return; }
    var s = list[at], u = new U(s.text), lang = langOf(s.text), v = plain ? null : voiceFor(lang);
    u.lang = v ? String(v.lang).replace("_", "-") : lang; if (v) u.voice = v; u.rate = rate();
    var t0 = Date.now(), started = false;
    u.onstart = function(){ if (my !== token) return; started = true; spoke = true; fails = 0; if (note){ note = ""; ui(); } };
    u.onend = function(){ if (my !== token || !playing) return;
      if (!started && Date.now() - t0 < 300) return failed(my);     /* "done" with no sound: the voice didn't work */
      fails = 0; at++; speak(); };
    u.onerror = function(e){ if (my !== token || !playing) return; if (e && (e.error === "interrupted" || e.error === "canceled")) return; failed(my); };
    show(); try { SS.resume(); } catch(e){} SS.speak(u);
  }
  function failed(my){
    fails++;
    /* Some Android phones list voices that aren't really installed, and they drop a sentence spoken right after
       cancel(). So: first retry with the device's own default voice, after a short pause (14 Dec 2026). */
    if (fails === 1){ plain = true; setTimeout(function(){ if (my === token && playing) speak(); }, 300); return; }
    if (fails === 2 && spoke){ at++; speak(); return; }                                                     /* one bad sentence: skip it */
    playing = false; token++; SS.cancel(); fails = 0;
    note = "Your device didn’t read this aloud. Check that sound is on, or pick another voice, then tap Play."; ui();
  }
  function show(){
    var s = list[at]; if (!s) return;
    if (HL) CSS.highlights.set("ra-now", new Highlight(s.range));
    art.querySelectorAll(".ra-on").forEach(function(e){ e.classList.remove("ra-on"); }); s.el.classList.add("ra-on");
    var r = s.range.getBoundingClientRect(), bh = bar ? bar.offsetHeight : 0;
    if (!r.height) r = s.el.getBoundingClientRect();
    if (r.top < 70 || r.bottom > innerHeight - bh - 16) window.scrollBy({top: r.top - innerHeight * 0.3, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  }
  function clearShow(){ if (HL) CSS.highlights.delete("ra-now"); if (art) art.querySelectorAll(".ra-on").forEach(function(e){ e.classList.remove("ra-on"); }); }
  function play(){ if (!list.length) build(); if (!list.length) return; playing = true; fails = 0; note = ""; plain = false;
    if (SS.speaking || SS.pending){ SS.cancel(); var my = token; setTimeout(function(){ if (playing && my === token) speak(); }, 120); } else speak();   /* never speak in the same moment as cancel() */
    ui(); }
  function pause(){ playing = false; token++; SS.cancel(); ui(); }
  function stop(){ playing = false; token++; SS.cancel(); clearShow(); if (bar){ bar.remove(); bar = null; } document.documentElement.classList.remove("ra-open"); }
  function finish(){
    var nx = opts.next && opts.next();
    if (nx && spoke){ try { sessionStorage.setItem("itchick-listen-go", "1"); } catch(e){} playing = false; nx.click(); return; }
    stop();
  }
  function firstOnScreen(){
    for (var i = 0; i < list.length; i++){ var r = list[i].range.getBoundingClientRect(); if (r.bottom > 60) return i; }
    return 0;
  }

  /* ---- the control bar ---- */
  function fillVoices(){
    var sel = bar && bar.querySelector("select"); if (!sel) return;
    var en = voices.filter(function(v){ return /^en/i.test(v.lang); }), cur = (voiceFor("en-US") || {}).voiceURI;
    sel.innerHTML = en.length ? en.map(function(v){ return '<option value="' + String(v.voiceURI).replace(/"/g, "&quot;") + '"' + (v.voiceURI === cur ? " selected" : "") + '>' + String(v.name).replace(/</g, "&lt;") + ' (' + v.lang + ')</option>'; }).join("") : '<option>Your device’s voice</option>';
    sel.disabled = !en.length;
  }
  function ui(){
    if (!bar){
      bar = document.createElement("div"); bar.className = "ra-bar noprint"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Listen controls");
      bar.innerHTML = '<button type="button" data-ra="back" aria-label="Previous sentence">⏮</button><button type="button" data-ra="toggle" class="ra-main"></button><button type="button" data-ra="fwd" aria-label="Next sentence">⏭</button>' +
        '<button type="button" data-ra="rate" aria-label="Reading speed"></button><label class="ra-v"><span class="sr">Voice</span><select aria-label="Voice"></select></label><button type="button" data-ra="stop" aria-label="Stop listening">✕</button><p class="ra-note" role="status" hidden></p>';
      document.body.appendChild(bar); document.documentElement.classList.add("ra-open"); fillVoices();
      bar.addEventListener("click", function(e){
        var b = e.target.closest("[data-ra]"); if (!b) return; var k = b.getAttribute("data-ra");
        if (k === "toggle") playing ? pause() : play();
        else if (k === "back"){ at = Math.max(0, at - 1); if (playing){ SS.cancel(); speak(); } else show(); }
        else if (k === "fwd"){ at = Math.min(list.length - 1, at + 1); if (playing){ SS.cancel(); speak(); } else show(); }
        else if (k === "rate"){ var s = st(), i = RATES.indexOf(rate()); s.listenRate = RATES[(i + 1) % RATES.length]; save(); ui(); if (playing){ SS.cancel(); speak(); } }
        else if (k === "stop") stop();
      });
      bar.querySelector("select").addEventListener("change", function(e){ var s = st(); s.listenVoice = e.target.value; save(); plain = false; fails = 0; if (playing){ SS.cancel(); token++; var my = token; setTimeout(function(){ if (playing && my === token) speak(); }, 120); } });
    }
    var t = bar.querySelector(".ra-main"); t.textContent = playing ? "⏸ Pause" : "▶ Play"; t.setAttribute("aria-label", playing ? "Pause" : "Play");
    bar.querySelector('[data-ra="rate"]').textContent = rate() + "×";
    var nt = bar.querySelector(".ra-note"); nt.textContent = note; nt.hidden = !note;
    if (opts.button) opts.button.setAttribute("aria-pressed", String(!!bar));
  }

  /* tap a paragraph while listening: read from there */
  document.addEventListener("click", function(e){
    if (!bar || !art || e.target.closest("a,button,select,input,.ra-bar")) return;
    var el = e.target.closest(BLOCKS); if (!el || !art.contains(el)) return;
    for (var i = 0; i < list.length; i++) if (list[i].el === el || el.contains(list[i].el)){ at = i; SS.cancel(); playing = true; speak(); ui(); return; }
  });
  window.addEventListener("hashchange", function(){ if (playing || bar){ var go = false; try { go = sessionStorage.getItem("itchick-listen-go") === "1"; } catch(e){} if (!go) stop(); else { token++; SS.cancel(); clearShow(); } } });
  window.addEventListener("pagehide", function(){ SS.cancel(); });

  window.ICAListen = {
    supported: true,
    stop: stop,
    /* call after each page is drawn */
    attach: function(el, o){
      art = el; opts = o || {}; list = []; at = 0; spoke = false; fails = 0;
      if (opts.button) opts.button.onclick = function(){ if (bar){ stop(); return; } build(); at = firstOnScreen(); play(); };
      var go = false; try { go = sessionStorage.getItem("itchick-listen-go") === "1"; sessionStorage.removeItem("itchick-listen-go"); } catch(e){}
      if (go){ build(); at = 0; playing = true; setTimeout(function(){ SS.cancel(); speak(); ui(); }, 300); }
      else if (bar) stop();
    }
  };
})();

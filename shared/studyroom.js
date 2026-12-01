/* IT CHICK Academy: the study room behind Mugi on the desk page (the #today box).
   Mugi is the learner's tutor, in a room with them: she stands behind her desk; behind her are a window whose sky
   follows the device's clock (morning, day, sunset, night), a wall clock showing the real time, a notice and a
   bookshelf. Drawn as an SVG background of the box (repainted every 30 s), so the site's own image styles never touch
   it. The desk in front of Mugi is the box's ::after (style.css). Dark theme dims the room; E-ink mode keeps it plain. */
(function(){
  var timer = null;

  function phase(d){ var h = d.getHours() + d.getMinutes() / 60;
    return h >= 7 && h < 16.5 ? "day" : h >= 5 && h < 7 ? "morning" : h >= 16.5 && h < 19 ? "dusk" : "night"; }

  function dark(){ var c = getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [255, 255, 255];
    return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) < 110; }

  var SKY = {
    morning: ["#f6c9a8", "#fbe9d2", '<circle cx="64" cy="58" r="9" fill="#ffd27a"/>'],
    day:     ["#9fd3e6", "#e6f3f4", '<circle cx="66" cy="20" r="9" fill="#ffe08a"/><circle cx="66" cy="20" r="15" fill="#ffe08a" opacity=".25"/><path d="M14 22 q5-4 9 1 q5-4 10 0" fill="#fffaf2"/>'],
    dusk:    ["#e98a6b", "#f6c48e", '<circle cx="62" cy="54" r="10" fill="#ffb36b"/><path d="M10 30 q8-5 14 1 q6-4 12 0" fill="#f7d6c4" opacity=".8"/>'],
    night:   ["#1f2a4a", "#3a4a72", '<path d="M66 18 a9 9 0 1 0 6 15 a7 7 0 1 1 -6 -15z" fill="#f4ecc8"/><circle cx="18" cy="16" r="1.4" fill="#fff"/><circle cx="34" cy="30" r="1" fill="#fff"/><circle cx="48" cy="12" r="1.2" fill="#fff"/><circle cx="24" cy="44" r="1" fill="#fff"/>']
  };

  function svg(w, h, d){
    var p = phase(d), s = SKY[p], dk = dark();
    var wall = dk ? "#3a2d24" : "#efe2cc", floor = dk ? "#2c2119" : "#cdb08a", wood = dk ? "#5e4130" : "#8a5d3d", wood2 = dk ? "#4a3326" : "#6e4a31";
    var paper = dk ? "#d9cdb8" : "#fffaf2", fy = h - 40;   /* the floor starts exactly at the desk's top, so no edge shows above it */
    var out = '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">';
    out += '<rect width="'+w+'" height="'+h+'" fill="'+wall+'"/><rect y="'+fy+'" width="'+w+'" height="40" fill="'+floor+'"/>';
    /* window (behind Mugi's shoulder; its top shows above her head) */
    var wx = 14, wy = 10;
    out += '<g transform="translate('+wx+' '+wy+')"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+s[0]+'"/><stop offset="1" stop-color="'+s[1]+'"/></linearGradient>'+
      '<clipPath id="pane"><rect width="84" height="72" rx="3"/></clipPath></defs><g clip-path="url(#pane)"><rect width="84" height="72" fill="url(#sky)"/>'+s[2]+'</g>'+
      '<rect width="84" height="72" rx="3" fill="none" stroke="'+wood+'" stroke-width="5"/><path d="M42 0 V72 M0 36 H84" stroke="'+wood+'" stroke-width="3"/><rect x="-5" y="70" width="94" height="6" rx="2" fill="'+wood2+'"/></g>';
    /* wall clock with the real time */
    var cx = Math.round(w * 0.47), cy = 30, hr = (d.getHours() % 12 + d.getMinutes() / 60) * 30, mn = d.getMinutes() * 6;
    out += '<g transform="translate('+cx+' '+cy+')"><circle r="19" fill="'+paper+'" stroke="'+wood+'" stroke-width="4"/>'+
      [0, 90, 180, 270].map(function(a){ return '<rect x="-1" y="-15" width="2" height="4" fill="'+wood2+'" transform="rotate('+a+')"/>'; }).join("")+
      '<path d="M0 0 V-9" stroke="#3b2419" stroke-width="2.6" stroke-linecap="round" transform="rotate('+hr+')"/>'+
      '<path d="M0 0 V-14" stroke="#3b2419" stroke-width="1.8" stroke-linecap="round" transform="rotate('+mn+')"/><circle r="2" fill="#c9764f"/></g>';
    /* notice pinned on the wall */
    var nx = Math.round(w * 0.6);
    out += '<g transform="translate('+nx+' 12)"><rect x="0" y="0" width="30" height="36" fill="'+paper+'" stroke="#c9764f" stroke-width="1.5" transform="rotate(-3 15 18)"/>'+
      '<path d="M6 11 h17 M6 18 h17 M6 25 h11" stroke="#c9b9a8" stroke-width="2" transform="rotate(-3 15 18)"/><circle cx="15" cy="3" r="2.5" fill="#e9785a"/></g>';
    /* bookshelf on the right, floor to near the ceiling */
    var bw = 96, bx = w - bw - 10, by = 8, bh = fy - by + 2, rows = 3, rh = (bh - 12) / rows;
    var cols = ["#c9764f", "#3d5c3e", "#e0b84d", "#6f8fb5", "#b35a5a", "#9a7bb8"];
    out += '<rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" fill="'+wood+'"/><rect x="'+(bx + 6)+'" y="'+(by + 6)+'" width="'+(bw - 12)+'" height="'+(bh - 12)+'" fill="'+wood2+'"/>';
    for (var r = 0; r < rows; r++){ var ry = by + 6 + r * rh;
      for (var i = 0; i < 7; i++){ var bh2 = rh - 8 - (i % 3) * 3; out += '<rect x="'+(bx + 9 + i * 11.5)+'" y="'+(ry + rh - 4 - bh2)+'" width="9" height="'+bh2+'" rx="1.5" fill="'+cols[(i + r * 2) % 6]+'"'+(dk ? ' opacity=".75"' : '')+'/>'; }
      out += '<rect x="'+(bx + 6)+'" y="'+(ry + rh - 4)+'" width="'+(bw - 12)+'" height="4" fill="'+wood+'"/>'; }
    /* a plant on the floor by the shelf */
    var px = bx - 34, py = fy - 30;
    out += '<g transform="translate('+px+' '+py+')"><path d="M14 26 C6 18 4 8 7 2 C12 8 14 16 14 26Z" fill="#6f9e5b"/><path d="M14 26 C22 18 25 10 22 4 C17 10 15 18 14 26Z" fill="#83b46c"/>'+
      '<path d="M4 26 h20 l-3 16 h-14z" fill="#c9764f"/></g>';
    /* evening and night: the room gets a little dimmer, with lamplight by the desk */
    if (p === "night" || p === "dusk") out += '<rect width="'+w+'" height="'+h+'" fill="#1a1230" opacity="'+(p === "night" ? (dk ? .18 : .12) : .06)+'"/>'+
      '<radialGradient id="lamp" cx="0.2" cy="0.85" r="0.45"><stop offset="0" stop-color="#ffd98a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient><rect width="'+w+'" height="'+h+'" fill="url(#lamp)"/>';
    return out + '</svg>';
  }

  function paint(box){
    if (!box) return;
    var eink = document.documentElement.classList.contains("eink") || document.body.classList.contains("eink") || document.documentElement.getAttribute("data-theme") === "eink";
    if (eink){ box.classList.remove("room"); box.style.backgroundImage = ""; return; }
    box.classList.add("room");
    var w = Math.max(280, Math.round(box.clientWidth)), h = Math.max(160, Math.round(box.clientHeight));
    box.style.backgroundImage = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(w, h, new Date())) + '")';
    box.setAttribute("data-phase", phase(new Date()));
  }

  var ro = null;
  window.ICARoom = {
    paint: function(box){
      paint(box);
      /* repaint whenever the box changes size (fonts loading, the bubble's text), so the room always fills it */
      try { if (ro) ro.disconnect(); var lw = 0, lh = 0; ro = new ResizeObserver(function(){ var w = Math.round(box.clientWidth), h = Math.round(box.clientHeight); if (w !== lw || h !== lh){ lw = w; lh = h; paint(box); } }); ro.observe(box); } catch(e){}
      if (timer) clearInterval(timer);
      timer = setInterval(function(){ if (document.visibilityState !== "hidden") paint(box); }, 30000);
    },
    phase: phase
  };
  document.addEventListener("visibilitychange", function(){ var b = document.getElementById("today"); if (document.visibilityState === "visible" && b && b.classList.contains("room")) paint(b); });
  window.addEventListener("resize", function(){ var b = document.getElementById("today"); if (b && b.classList.contains("room")) paint(b); });
})();

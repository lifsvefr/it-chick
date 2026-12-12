/* IT CHICK Academy · Arcade music STYLES (samples for the owner to choose from, 10 Dec 2026).
   Eight original loops of about 20–25 s, made with the SAME instruments as shared/chipmusic.js: NES-style 12.5% and 25% pulse
   waves, square, triangle bass, sine sub, filtered-noise drums and the dotted echo. Nothing here changes the current tunes:
   loading it only ADDS ids (the defaults and every game's own tune stay the same). Since 11 Dec 2026 three arcade games
   (Bug Hunt, Which Came First?, Coop Corners) load it for the owner's mixes below; Color Match's mix is in chipmusic.js.
   The styles are "inspired by" textures (scales, meters, instrument roles), not any traditional or existing song.

   Why a second engine: chipmusic.js only knows 4/4 bars of sixteen 16ths and a fixed chord table, and these styles need
   9/8, 6/8 and 12/8 bars, swing, fractional pitches (the Hicaz koma, the pelog tuning) and ornaments shorter than one step.

   Use (once a style is chosen):
     <script src="../shared/chipmusic.js"></script><script src="../shared/chipmusic-styles.js"></script>
     AFX.musicStart("st-nightdrive")       // ChipMusic.start() hands any "st-…" id to this engine; other ids work as before
   or directly: ChipStyles.start(audioContext, outputNode, id) · ChipStyles.stop() · ChipStyles.ids() · ChipStyles.info(id)

   Song format (all times in steps; a step = 60/bpm/grid seconds):
     bpm, grid (steps per beat), bar (steps per bar), bars, swing (0..0.5 of a step, delays every 2nd step), echo (in beats)
     tracks: [{w: "p12"|"p25"|"square"|"triangle"|"sine", v: volume, len: gate 0..1, echo, vib, oct: transpose,
               strum: seconds between chord notes, dbl: {w, v, oct, det} (a second voice), notes: [[midi or [midi…] or 0, steps], …]}]
               midi may be fractional (63.15 = an E-flat a koma sharp); a track shorter than the song repeats
     drums:  {k: kick, s: snare, r: rim, h: hat, O: open hat, c: crash, t: low tom, b: bell, g: gong}: one character a step,
               "x" full, "o" soft, anything else rest; a pattern shorter than the song repeats
     bell: [high midi, low midi] for "x"/"o" bell hits · gong: midi of the gong
   Mixes (owner, 11 Dec 2026, made in dev/music/bgm-mixer.html): a song can be a mix of another without copying notes:
     tempoMul: tempo factor (1.25 = 125%) · a track's gain: 0..1, or mute: true · drumGain: {k: .95, h: .48, t: 0, …}
     (the open hat "O" follows "h" unless given, a crash "c" also comes from sg.crash). mixOf(base, {…}) below builds one. */
(function(root){
"use strict";
var S = {}, AC = null, OUT = null, BUS = null, LP = null, ECHO = null, NB = null, PW = {}, timer = null, step = 0, next = 0, cur = null;
function mf(n){ return 440*Math.pow(2, (n - 69)/12); }
/* ---------- the instruments: copied unchanged from shared/chipmusic.js, so the sound is the same ---------- */
/* Since 12 Dec 2026 each start gets its own output chain (BUS -> a low-pass -> OUT, with the echo), so a stop can fade
   the old chain out while the next tune fades in on a new one (S.swap: a short crossfade; S.stop: a quick fade). A song
   may set lp (Hz) to play muffled, as a calm in-play version does. */
function chain(fadeIn){
  BUS = AC.createGain(); LP = AC.createBiquadFilter(); LP.type = "lowpass"; LP.frequency.value = AC.sampleRate/2; LP.Q.value = .5;
  BUS.connect(LP); LP.connect(OUT);
  if (fadeIn){ var t = AC.currentTime; BUS.gain.setValueAtTime(.0001, t); BUS.gain.exponentialRampToValueAtTime(1, t + fadeIn); }
  ECHO = AC.createDelay(1); var fb = AC.createGain(), wet = AC.createGain(), lp = AC.createBiquadFilter();
  fb.gain.value = .3; wet.gain.value = .26; lp.type = "lowpass"; lp.frequency.value = 3200;
  ECHO.connect(lp); lp.connect(fb); fb.connect(ECHO); lp.connect(wet); wet.connect(BUS);
}
/* fade the current chain out over d s and let it go (notes already scheduled ring out inside it) */
function release(d){
  if (!BUS || !AC) return; var b = BUS, l = LP, t = AC.currentTime;
  try { b.gain.cancelScheduledValues(t); b.gain.setValueAtTime(Math.max(.0001, b.gain.value), t); b.gain.exponentialRampToValueAtTime(.0001, t + d); } catch(e){}
  setTimeout(function(){ try { l.disconnect(); } catch(e){} }, (d + .4) * 1000);
  BUS = null;
}
function setup(ctx, out){
  if (AC === ctx && OUT === out) return;
  AC = ctx; OUT = out; BUS = null;
  NB = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
  var d = NB.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1;
  [.125, .25].forEach(function(duty){
    var n = 48, re = new Float32Array(n), im = new Float32Array(n);
    for (var k = 1; k < n; k++) re[k] = 2/(k*Math.PI)*Math.sin(k*Math.PI*duty);
    PW[duty === .125 ? "p12" : "p25"] = AC.createPeriodicWave(re, im);
  });
}
function voice(f, t, d, w, vol, o){
  o = o || {}; var s = AC.createOscillator(), g = AC.createGain();
  if (PW[w]) s.setPeriodicWave(PW[w]); else s.type = w;
  s.frequency.setValueAtTime(f, t); if (o.slide) s.frequency.exponentialRampToValueAtTime(o.slide, t + Math.min(d, .08));
  if (o.vib && d > .22){ var l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = 6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f*.014, t + d*.7); l.connect(lg); lg.connect(s.frequency); l.start(t); l.stop(t + d + .05); }
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .004);
  g.gain.setValueAtTime(vol*.75, t + Math.max(.006, d*.55)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  s.connect(g); g.connect(BUS); if (o.echo) g.connect(ECHO); s.start(t); s.stop(t + d + .05);
}
function nz(t, d, vol, type, f1, f2, q, attack){
  var n = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  n.buffer = NB; f.type = type; f.frequency.setValueAtTime(f1, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + d); if (q) f.Q.value = q;
  if (attack){ g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + d + .02); }
  else { g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); }
  n.connect(f); f.connect(g); g.connect(BUS); n.start(t, Math.random()*.4); n.stop(t + d + .05);
}
function kick(t, v){ var o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(175, t); o.frequency.exponentialRampToValueAtTime(42, t + .13);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.95*v, t + .003); g.gain.exponentialRampToValueAtTime(.0001, t + .24);
  o.connect(g); g.connect(BUS); o.start(t); o.stop(t + .26); voice(1400, t, .012, "square", .06*v); }
function snare(t, v){ voice(210, t, .09, "triangle", .32*v, {slide:150}); nz(t, .16, .42*v, "highpass", 1300); }
function hat(t, v, open){ nz(t, open ? .2 : .035, (open ? .1 : .13)*v, "highpass", 8000); }
function crash(t, g){ g = g == null ? 1 : g; nz(t, 1.5, .2*g, "highpass", 4200); nz(t, .9, .1*g, "bandpass", 6500, 0, 1); }
/* a few more hits, built from the same two primitives */
function rim(t, v){ voice(420, t, .03, "triangle", .2*v); nz(t, .045, .22*v, "bandpass", 2600, 0, 3); }
function tom(t, v){ voice(150, t, .22, "triangle", .5*v, {slide:85}); }
function bell(t, v, n){ voice(mf(n), t, .09, "p12", .07*v); voice(mf(n)*2.76, t, .03, "triangle", .03*v); nz(t, .02, .06*v, "bandpass", 5200, 0, 6); }
function gong(t, n, g){ var f = mf(n); g = g == null ? 1 : g; voice(f, t, 3.4, "triangle", .34*g); voice(f + .7, t, 3.4, "triangle", .2*g); voice(f/2, t, 2.6, "sine", .22*g); voice(f*2.4, t, .9, "sine", .035*g); }

/* ---------- small helpers for writing the songs ---------- */
function rep(a, n){ var r = []; for (var i = 0; i < n; i++) r = r.concat(a); return r; }
function arp(chords, pat, len){ var r = []; chords.forEach(function(c){ pat.forEach(function(i){ r.push([i < 0 ? 0 : c[i], len]); }); }); return r; }
function bassline(roots, pat){ var r = []; roots.forEach(function(n){ pat.forEach(function(p){ r.push([p[0] === null ? 0 : n + p[0], p[1]]); }); }); return r; }
function shift(notes, by){ return notes.map(function(m){ return [m[0] ? (Array.isArray(m[0]) ? m[0].map(function(x){ return x + by; }) : m[0] + by) : 0, m[1]]; }); }
/* a diatonic third below, inside a scale given as pitch classes */
function thirdBelow(notes, scale){ return notes.map(function(m){ if (!m[0]) return m; var n = m[0], c = 0, x = n;
  while (c < 2 && x > n - 6){ x--; if (scale.indexOf(((x % 12) + 12) % 12) >= 0) c++; } return [x, m[1]]; }); }

var X = {};
/* a. Night Drive: D minor, 88 bpm, sixteenth arpeggios over a steady eighth bass, long lead with echo */
(function(){
  var ch = [[62,65,69,72],[58,62,65,69],[55,58,62,65],[57,61,64,67],[62,65,69,72],[58,62,65,69],[60,64,67,70],[57,61,64,69]];
  var roots = [38,34,31,33,38,34,36,33];
  X["st-nightdrive"] = {name: "Night Drive", feel: "cool arcade: minor arpeggios, driving bass, night-drive", bpm: 88, grid: 4, bar: 16, bars: 8, echo: .75, crash: true,
    tracks: [
      {w: "p12", v: .03, len: .6, notes: arp(ch, [0,1,2,3,2,1,0,1, 0,1,2,3,2,3,2,1], 1), oct: 12},
      {w: "triangle", v: .26, len: .8, notes: bassline(roots, [[12,2],[24,2],[12,2],[24,2],[12,2],[24,2],[12,2],[19,2]])},
      {w: "p25", v: .05, len: .45, notes: bassline(roots, [[24,2],[null,2],[24,2],[null,2],[24,2],[null,2],[24,2],[null,2]])},
      {w: "sine", v: .17, len: .9, notes: bassline(roots, [[0,8],[0,8]])},
      {w: "p25", v: .08, len: .9, echo: true, vib: true, dbl: {w: "p12", v: .03, oct: -12},
       notes: [[69,6],[72,2],[74,8], [77,6],[76,2],[74,4],[72,4], [74,6],[70,2],[67,8], [69,4],[73,4],[76,8],
               [77,6],[76,2],[77,4],[81,4], [79,6],[77,2],[74,8], [76,4],[79,4],[84,4],[82,4], [81,12],[0,4]]}],
    drums: {k: "x.......x.x.....", s: "....x.......x...", h: "o.x.o.x.o.x.o.xo", O: "..............x."}};
})();
/* b. Quiet Focus: G major, 76 bpm, soft pulse lead, slow eighth arpeggio, a heartbeat kick, no snare */
(function(){
  var ch = [[67,71,74,78],[64,67,71,74],[60,64,67,71],[62,66,69,72],[67,71,74,78],[59,62,66,69],[60,64,67,71],[62,67,69,74]];
  var roots = [43,40,36,38,43,35,36,38];
  X["st-focus"] = {name: "Quiet Focus", feel: "calm Game Boy: soft squares, slow and gentle", bpm: 76, grid: 4, bar: 16, bars: 8, echo: .75,
    tracks: [
      {w: "p12", v: .028, len: .9, notes: arp(ch, [0,2,1,3,2,1,3,2], 2), oct: 0},
      {w: "triangle", v: .24, len: .9, notes: bassline(roots, [[12,8],[19,4],[12,4]])},
      {w: "p25", v: .06, len: .92, echo: true, vib: true,
       notes: [[74,8],[71,4],[74,4], [76,8],[74,4],[71,4], [67,4],[71,4],[76,8], [69,12],[0,4],
               [71,4],[74,4],[78,8], [78,4],[76,4],[74,8], [76,6],[74,2],[72,4],[71,4], [69,16]]}],
    drums: {k: "x...............", h: "....o.......o..."}};
})();
/* c. Study Loop: C major / D dorian, 80 bpm, swung, mellow 7th and 9th chords on triangle and thin pulse */
(function(){
  var ch = [[65,69,72,76],[65,71,76],[64,67,71,74],[67,72,76],[65,69,72,76],[65,71,76],[67,71,74],[67,73,76]];
  var roots = [38,43,36,45,38,43,40,45];
  var keys = []; ch.forEach(function(c){ keys.push([c,6],[c,4],[0,6]); });   /* on 1, on the "and" of 2 */
  X["st-lofi"] = {name: "Study Loop", feel: "lo-fi chiptune: mellow 7th chords, swung gentle beat", bpm: 80, grid: 4, bar: 16, bars: 8, swing: .3, echo: .75,
    tracks: [
      {w: "triangle", v: .07, len: .95, strum: .018, notes: keys},
      {w: "p12", v: .016, len: .7, strum: .018, notes: shift(keys, 12)},
      {w: "triangle", v: .3, len: .85, notes: bassline(roots, [[12,6],[12,4],[19,4],[null,2]])},
      {w: "p25", v: .05, len: .85, echo: true, vib: true,
       notes: [[0,4],[69,2],[72,2],[76,6],[74,2], [0,8],[71,2],[74,2],[77,4], [76,10],[74,2],[71,4], [72,12],[0,4],
               [0,4],[69,2],[72,2],[77,6],[76,2], [74,8],[0,4],[71,2],[72,2], [74,6],[71,2],[67,8], [73,6],[76,2],[69,8]]}],
    drums: {k: "x......x..x.....", r: "....x.......x...", h: "o.o.o.o.o.o.o.oo"}};
})();
/* d. Anatolian 9/8: D Hicaz (D E♭ F♯ G A B♭ C D), aksak 2+2+2+3, a drone, a plucked saz-like pulse with quick ornaments.
      E♭ is a koma sharp and F♯ a koma flat of the piano notes (fractional pitches), as in the makam's tuning. */
(function(){
  var D = 74, E = 75.15, F = 77.82, G = 79, A = 81, B = 82, C = 84, D2 = 86, E2 = 87.15, c = 72, b = 70;
  var lead = [
    [D,2],[E,1],[F,1], [G,2],[F,2], [G,1],[A,1],[G,1],[F,1], [E,2],[D,4],
    [0,2],[D,1],[E,1], [F,4], [G,2],[A,2], [B,1],[A,1],[G,4],
    [A,2],[B,1],[A,1], [G,2],[F,2], [G,1],[F,1],[E,1],[F,1], [D,6],
    [c,2],[D,2], [E,2],[D,1],[c,1], [b,2],[c,2], [D,6],
    [A,1],[B,1],[C,2], [D2,4], [C,1],[D2,1],[C,1],[B,1], [A,6],
    [G,2],[A,2], [B,2],[A,1],[G,1], [F,2],[G,2], [A,2],[G,1],[F,1],[E,2],
    [D,1],[E,1],[F,1],[G,1], [A,2],[G,2], [F,2],[E,2], [F,2],[D,4],
    [0,4], [D,2],[E,2], [F,2],[E,2], [D,6],
    [D2,.5],[E2,.5],[D2,1],[C,2], [B,2],[C,2], [D2,2],[C,1],[B,1], [A,6],
    [A,.5],[B,.5],[A,1],[G,2], [F,4], [G,1],[A,1],[B,1],[A,1], [G,2],[F,4],
    [E,.5],[F,.5],[E,1],[D,2], [c,2],[D,2], [E,2],[F,2], [G,4],[F,2],
    [E,2],[D,2], [c,1],[D,1],[E,1],[c,1], [D,4], [0,6]];
  var strum = []; for (var i = 0; i < 12; i++){ var low = (i % 4 === 3) ? [60,67] : [62,69]; strum.push([low,4],[low,4],[low,4],[low,3],[low,3]); }
  var bass = []; for (i = 0; i < 12; i++){ bass.push([50,8],[(i % 4 === 3) ? 48 : 45,4],[50,6]); }
  X["st-anatolian"] = {name: "Anatolian 9/8", feel: "Hicaz makam on D, aksak 9/8 (2+2+2+3), drone and saz-like pulse", bpm: 150, grid: 4, bar: 18, bars: 12, echo: .5,
    tracks: [
      {w: "triangle", v: .13, len: 1, notes: [[38,18]]},                                  /* the drone, re-struck each bar */
      {w: "p25", v: .075, len: .55, echo: true, dbl: {w: "p12", v: .035, oct: -12, det: .06}, notes: lead},
      {w: "p12", v: .028, len: .3, strum: .012, notes: strum},                            /* the rhythm strings, on each beat of 2+2+2+3 */
      {w: "triangle", v: .22, len: .5, notes: bass}],
    drums: {k: "x.......x.........", r: "....x.......x..x..", h: "..o...o...o...o.o.", t: "..............o..."}};
})();
/* e. Highland Jig: E dorian, 6/8, 90 dotted-quarter bpm, a light lead with cuts over a boom-chuck accompaniment */
(function(){
  var A = [[71,1],[67,1],[64,1],[66,2],[67,1], [69,1],[66,1],[62,1],[66,1],[69,1],[74,1], [71,2],[73,1],[74,1],[73,1],[71,1], [69,1],[73,1],[76,1],[73,2],[69,1],
           [71,1],[67,1],[64,1],[67,2],[71,1], [74,2],[73,1],[74,1],[76,1],[78,1], [79,1],[78,1],[76,1],[73,1],[74,1],[71,1], [71,1],[69,1],[66,1],[64,3]];
  var B = [[76,1],[78,1],[79,1],[78,1],[76,1],[74,1], [74,2],[78,1],[81,2],[78,1], [79,1],[78,1],[76,1],[71,2],[76,1], [73,1],[76,1],[81,1],[76,2],[73,1],
           [76,1],[78,1],[79,1],[83,2],[81,1], [78,1],[74,1],[78,1],[81,2],[78,1], [79,1],[78,1],[76,1],[73,2],[69,1], [71,1],[73,1],[69,1],[64,3]];
  /* a "cut" (a very quick upper grace note) on a few long notes */
  function cut(notes, at){ var r = []; notes.forEach(function(m, i){ if (at.indexOf(i) >= 0 && m[1] >= 2){ r.push([m[0] + 2, .2],[m[0], m[1] - .2]); } else r.push(m); }); return r; }
  var lead = cut(A, [3, 12, 21]).concat(cut(B, [7, 16, 27]));
  var prog = [[52,[64,67,71]],[50,[62,66,69]],[52,[64,67,71]],[45,[61,64,69]],[52,[64,67,71]],[50,[62,66,69]],[43,[62,67,71]],[52,[64,67,71]]];
  prog = prog.concat(prog);
  var bass = [], chords = []; prog.forEach(function(p){ bass.push([p[0],3],[p[0] + 7,3]); chords.push([0,1],[p[1],1],[p[1],1],[0,1],[p[1],1],[p[1],1]); });
  X["st-jig"] = {name: "Highland Jig", feel: "Celtic-inspired: E dorian jig in 6/8, light and lilting", bpm: 90, grid: 3, bar: 6, bars: 16, echo: 1/3,
    tracks: [
      {w: "p25", v: .075, len: .8, echo: true, notes: lead},
      {w: "p12", v: .025, len: .85, notes: shift(lead, -12)},
      {w: "triangle", v: .28, len: .7, notes: bass},
      {w: "p12", v: .018, len: .4, strum: .01, notes: chords}],
    drums: {k: "x..o..", h: "o.oo.o", r: "...........o"}};
})();
/* f. Bell Groove 12/8: G major pentatonic, 88 dotted-quarter bpm, a bell timeline, call (pulse) and response (a lower "group") */
(function(){
  var call = [[74,2],[76,1],[79,2],[76,1],[74,3],[71,3], [0,12],
              [79,1],[81,1],[79,1],[76,3],[74,1],[76,1],[79,1],[76,3], [0,12],
              [83,2],[81,1],[79,2],[81,1],[83,3],[0,3], [0,12],
              [76,1],[79,1],[81,1],[83,1],[81,1],[79,1],[76,3],[74,3], [0,12]];
  var resp = [[0,12], [71,2],[69,1],[67,3],[69,2],[67,1],[64,3],
              [0,12], [74,1],[76,1],[74,1],[71,3],[69,1],[71,1],[67,4],
              [0,12], [71,2],[69,1],[67,2],[69,1],[71,3],[0,3],
              [0,12], [64,1],[67,1],[69,1],[71,1],[69,1],[67,1],[67,6]];
  var riff = [[0,2],[null,1],[7,1],[null,1],[9,1],[0,2],[null,1],[4,1],[7,2]];
  X["st-bells"] = {name: "Bell Groove 12/8", feel: "West African-inspired: 12/8 bell timeline, pentatonic call and response", bpm: 88, grid: 3, bar: 12, bars: 8, echo: 2/3,
    bell: [86, 79],
    tracks: [
      {w: "p25", v: .08, len: .7, echo: true, notes: call},
      {w: "square", v: .04, len: .8, notes: resp},
      {w: "triangle", v: .2, len: .8, notes: shift(resp, -12)},
      {w: "p12", v: .02, len: .8, notes: thirdBelow(resp, [7,9,11,2,4,0])},
      {w: "triangle", v: .27, len: .75, notes: bassline([43,43,43,48,43,43,48,50], riff)}],
    drums: {b: "x.o.xo.o.o.o", k: "x.....x..o..", t: "...o.....xo.", h: "oooooooooooo"}};
})();
/* g. Andean Huayno: A minor pentatonic with C major turns, 2/4, 88 bpm, a breathy square "flute" in thirds, strummed charango-like plucks */
(function(){
  var A = [[76,2],[76,1],[79,1],[81,4], [79,2],[76,1],[74,1],[76,4], [72,2],[74,1],[76,1],[79,2],[76,2], [74,2],[72,1],[69,1],[67,4],
           [76,2],[76,1],[79,1],[81,2],[84,2], [81,2],[79,1],[76,1],[79,2],[76,2], [79,2],[76,1],[74,1],[76,4], [72,2],[69,1],[69,1],[69,4]];
  var B = [[84,2],[84,1],[81,1],[79,4], [79,2],[81,1],[79,1],[74,4], [76,2],[79,1],[76,1],[72,2],[74,2], [76,6],[0,2],
           [84,2],[81,1],[84,1],[86,4], [84,2],[81,1],[79,1],[81,2],[79,2], [76,2],[79,1],[76,1],[74,2],[72,2], [69,2],[69,1],[72,1],[69,4]];
  var lead = A.concat(B), harm = A.map(function(m){ return [0, m[1]]; }).concat(thirdBelow(B, [9,11,0,2,4,5,7]));
  var Am = [57,64,69,72], C = [55,64,67,72], G = [55,62,67,71], Em = [52,59,64,67];
  var prog = [Am,Am,C,G,Am,Am,Em,Am, C,G,Am,Em,C,G,Am,Am], roots = [45,45,48,43,45,45,40,45, 48,43,45,40,48,43,45,45];
  var strum = []; prog.forEach(function(c){ strum.push([c,2],[c,1],[c,1],[c,2],[c,1],[c,1]); });   /* long-short-short on each beat */
  X["st-huayno"] = {name: "Andean Huayno", feel: "Andean-inspired: minor pentatonic, flute-like square, charango plucks, huayno lilt", bpm: 88, grid: 4, bar: 8, bars: 16, echo: .75,
    tracks: [
      {w: "square", v: .045, len: .9, echo: true, vib: true, notes: lead},
      {w: "square", v: .028, len: .9, vib: true, notes: harm},
      {w: "p12", v: .02, len: .35, strum: .014, notes: shift(strum, 12)},
      {w: "triangle", v: .27, len: .6, notes: bassline(roots, [[0,3],[7,1],[12,2],[7,2]])}],
    drums: {k: "x..xx...", r: "......o.", h: "o.oxo.oo"}};
})();
/* h. Pelog Cycle: a pelog-like five-note scale in non-piano tuning, a 16-beat cycle closed by a low gong,
      a core melody on the beat and two interlocking high parts (each slightly detuned from the other, for a shimmer) */
(function(){
  var P = {1: 62, 2: 63.2, 3: 64.7, 5: 68.7, 6: 69.85}, ORD = [1,2,3,5,6];
  function pn(d, o){ return P[d] + 12*(o || 0); }
  function up(d){ var i = ORD.indexOf(d); return i === 4 ? [1, 1] : [ORD[i + 1], 0]; }
  function dn(d){ var i = ORD.indexOf(d); return i === 0 ? [6, -1] : [ORD[i - 1], 0]; }
  /* core melody: [degree, octave], one per beat, two 16-beat cycles */
  var core = [[3,0],[2,0],[3,0],[1,0], [3,0],[2,0],[1,0],[6,-1], [1,0],[2,0],[3,0],[5,0], [6,0],[5,0],[3,0],[2,0],
              [5,0],[6,0],[5,0],[3,0], [2,0],[1,0],[2,0],[6,-1], [1,0],[2,0],[3,0],[5,0], [3,0],[2,0],[1,0],[2,0]];
  var polos = [], sangsih = [], balungan = [], kenong = [];
  core.forEach(function(c, i){
    var tgt = core[(i + 1) % core.length], u = up(tgt[0]), l = dn(tgt[0]);
    /* the two parts take turns, sixteenth by sixteenth, circling the next core note and landing on it */
    polos.push([pn(tgt[0], tgt[1] + 2), 1], [0, 1], [pn(l[0], tgt[1] + l[1] + 2), 1], [0, 1]);
    sangsih.push([0, 1], [pn(u[0], tgt[1] + u[1] + 2) + .1, 1], [0, 1], [pn(tgt[0], tgt[1] + 2) + .1, 1]);
    balungan.push([pn(c[0], c[1] + 1), 4]);
    kenong.push([(i % 4 === 3) ? pn(c[0], c[1]) : 0, 4]);
  });
  X["st-pelog"] = {name: "Pelog Cycle", feel: "Javanese gamelan-inspired: pelog-like scale, interlocking metallophones, low gong", bpm: 86, grid: 4, bar: 16, bars: 8, echo: .5,
    gong: P[2] - 24,
    tracks: [
      {w: "p25", v: .07, len: 1, notes: balungan.map(function(m){ return [m[0], m[1]]; })},
      {w: "triangle", v: .08, len: 1, notes: shift(balungan, 12)},
      {w: "p12", v: .04, len: 1.6, echo: true, notes: polos},
      {w: "p12", v: .04, len: 1.6, echo: true, notes: sangsih},
      {w: "triangle", v: .2, len: 2.2, notes: kenong}],
    drums: {g: rep(["."], 60).join("") + "x...",                          /* the gong on the last beat of each 16-beat cycle */
            t: "....o.......o..." + "....o.......o..." + "....o.......o..." + "....o...o...o.oo",
            r: "..o...o...o...o."}};
})();

/* ===== second batch (owner feedback 10 Dec 2026): game tempo, and "inspired mixes" rather than whole traditional styles ===== */
function chordSeq(chs, pat){ var r = []; chs.forEach(function(c){ pat.forEach(function(p){ r.push([p[0] ? c : 0, p[1]]); }); }); return r; }
/* a grace note from the next scale note above, on notes at least 2 steps long */
function graces(notes, at, scale){ var r = []; notes.forEach(function(m, i){
  if (at.indexOf(i) >= 0 && m[0] && m[1] >= 2){ var g = m[0] + 1; while (scale.indexOf(((g % 12) + 12) % 12) < 0) g++; r.push([g, .25], [m[0], m[1] - .25]); } else r.push(m); }); return r; }
/* 1. Pocket Quest: E minor, 140 bpm, the warm Game Boy tone moving at game speed, a legato hook, light drums */
(function(){
  var ch = [[64,67,71],[60,64,67],[67,71,74],[62,66,69], [64,67,71],[60,64,67],[67,71,74],[62,66,69],
            [60,64,67],[62,66,69],[64,67,71],[64,67,71], [60,64,67],[62,66,69],[63,66,71],[64,67,71]];
  var roots = [40,36,43,38, 40,36,43,38, 36,38,40,40, 36,38,35,40];
  X["st-quest"] = {name: "Pocket Quest", feel: "Game Boy warmth at game tempo: legato hook, light drums", bpm: 140, grid: 4, bar: 16, bars: 16, echo: .75,
    tracks: [
      {w: "p12", v: .026, len: .6, oct: 12, notes: arp(ch, [0,1,2,1, 0,1,2,1, 0,1,2,1, 0,2,1,2], 1)},
      {w: "triangle", v: .27, len: .8, notes: bassline(roots, [[12,3],[12,3],[19,2],[24,4],[19,2],[12,2]])},
      {w: "p25", v: .075, len: .95, echo: true, vib: true,
       notes: [[71,4],[74,2],[76,6],[74,2],[71,2], [72,6],[71,2],[67,4],[64,4], [67,2],[71,2],[74,4],[79,6],[78,2], [76,8],[74,4],[69,4],
               [71,4],[74,2],[76,6],[79,2],[78,2], [76,6],[74,2],[72,4],[71,4], [74,4],[71,2],[67,6],[71,2],[74,2], [78,12],[0,4],
               [79,6],[76,2],[72,4],[76,4], [78,6],[74,2],[69,4],[74,4], [76,4],[79,4],[83,8], [81,4],[79,4],[78,4],[76,4],
               [79,6],[76,2],[72,4],[84,4], [83,4],[81,4],[78,4],[74,4], [75,6],[78,2],[83,8], [79,4],[78,4],[76,8]]}],
    drums: {k: "x.......x.x.....", r: "....o.......o...", h: "..o...o...o...o."}};
})();
/* 2. Lo-fi Run: D dorian / C major, 128 bpm, light swing, 7th and 9th chords pushed by a driving eighth pulse bass */
(function(){
  var ch = [[65,69,72,76],[65,71,76],[64,67,71,74],[67,72,76],[65,69,72,76],[65,71,76],[67,71,74],[67,73,76]];
  ch = ch.concat(ch); var roots = [38,43,36,45,38,43,40,45]; roots = roots.concat(roots);
  var hook = [[0,2],[76,2],[77,2],[76,2],[72,4],[69,4], [71,2],[74,2],[77,4],[76,6],[0,2], [79,2],[76,2],[74,2],[76,2],[71,4],[67,4], [72,10],[0,2],[71,2],[72,2]];
  X["st-lofirun"] = {name: "Lo-fi Run", feel: "lo-fi 7th/9th chords at play tempo over a driving pulse bass", bpm: 128, grid: 4, bar: 16, bars: 16, swing: .12, echo: .75,
    tracks: [
      {w: "triangle", v: .06, len: .9, strum: .012, notes: chordSeq(ch, [[1,6],[1,4],[0,6]])},
      {w: "p12", v: .015, len: .7, strum: .012, notes: shift(chordSeq(ch, [[1,6],[1,4],[0,6]]), 12)},
      {w: "p25", v: .055, len: .5, notes: bassline(roots, rep([[12,2]], 8))},
      {w: "triangle", v: .26, len: .9, notes: bassline(roots, [[0,6],[0,4],[7,6]])},
      {w: "p25", v: .065, len: .85, echo: true, vib: true,
       notes: hook.concat([[74,2],[76,2],[77,2],[81,2],[79,4],[77,4], [76,4],[74,2],[71,2],[74,8], [74,2],[71,2],[67,2],[71,2],[74,4],[79,4], [76,8],[73,4],[0,4]],
                          hook, [[81,4],[79,2],[77,2],[76,4],[74,4], [77,6],[76,2],[74,8], [71,2],[74,2],[79,2],[76,2],[74,4],[71,4], [73,6],[76,2],[69,8]])}],
    drums: {k: "x.....x.x.x.....", s: "....o.......o...", h: "o.oo.oo.o.oo.oo."}};
})();
/* 3. Amber Road (fusion A): D minor lo-fi/GB groove in 4/4; the closing phrase of each 8 bars borrows the Hicaz
      augmented second (B♭–C♯ over A), and bar 8 has a 2+2+2+3+2+2+3 accent fill */
(function(){
  var ch = [[65,69,72,76],[62,65,69,72],[65,69,70,74],[61,64,67,70]]; ch = rep(ch, 4);
  var roots = rep([38,46,43,45], 4);
  var A1 = [[69,2],[72,2],[76,6],[74,2],[72,2],[74,2]], B1 = [[69,2],[72,2],[76,6],[77,2],[76,2],[74,2]];
  var mid = [[77,6],[76,2],[74,4],[72,4], [70,2],[74,2],[77,4],[79,6],[77,2], [76,12],[0,4], [81,4],[79,2],[77,2],[76,4],[74,4], [72,2],[74,2],[77,4],[76,4],[72,4]];
  var lead = A1.concat(mid, [[70,4],[69,2],[70,2],[73,4],[74,4], [76,.5],[77,.5],[76,1],[74,2],[73,2],[70,2],[69,8]],
                       B1, mid, [[82,4],[81,2],[82,2],[85,4],[86,4], [88,.5],[89,.5],[88,1],[86,2],[85,2],[82,2],[81,8]]);
  var groove = {k: "x.....x...x.....", s: "....o.......o...", h: "o.o.o.o.o.o.o.oo"};
  function withFill(k, fill){ return rep([groove[k]], 7).join("") + fill; }
  X["st-amberroad"] = {name: "Amber Road", feel: "fusion: lo-fi/GB groove with a hint of Hicaz color and a 2+2+2+3 fill", bpm: 132, grid: 4, bar: 16, bars: 16, swing: .08, echo: .75,
    tracks: [
      {w: "triangle", v: .06, len: .9, strum: .012, notes: chordSeq(ch, [[1,6],[1,4],[0,6]])},
      {w: "p12", v: .024, len: .55, oct: 12, notes: arp(ch, [0,1,2,3,2,1,0,1], 2)},
      {w: "p25", v: .05, len: .5, notes: bassline(roots, [[12,2],[12,2],[24,2],[12,2],[12,2],[12,2],[24,2],[12,2]])},
      {w: "triangle", v: .26, len: .9, notes: bassline(roots, [[0,6],[0,4],[7,6]])},
      {w: "p25", v: .07, len: .8, echo: true, vib: true, dbl: {w: "p12", v: .025, oct: -12, det: .05}, notes: lead}],
    drums: {k: withFill("k", "x.......x......."), s: withFill("s", "................"), h: withFill("h", "o.o.o.o.o.o.o.o."),
            t: rep(["."], 112).join("") + "x.o.x.o..x.o.x..",   /* accents at 0,2,4,6 | 9,11,13 = 2+2+2+3+2+2+3 */
            r: rep(["."], 112).join("") + "..o...o....o..o."}};
})();
/* 4. Crossbell (fusion B): A minor lo-fi/GB chords in 4/4, with a 12-step bell line laid over the 16-step bar so it
      drifts across the beat (3 against 4), coming round every 3 bars */
(function(){
  var ch = [[64,67,69,72],[62,67,71,74],[64,65,69,72],[64,67,71,72]]; ch = rep(ch, 4);
  var roots = rep([41,40,38,45], 4);
  var half = [[0,2],[76,3],[74,3],[72,2],[69,2],[72,4], [74,3],[71,3],[67,2],[71,8], [0,2],[72,3],[74,3],[76,2],[79,2],[76,4], [74,6],[72,2],[69,8],
              [81,3],[79,3],[76,2],[79,3],[76,3],[74,2], [76,6],[74,2],[71,8], [72,3],[74,3],[76,2],[81,4],[79,4], [76,12],[0,4]];
  var silent = half.map(function(m){ return [0, m[1]]; });
  X["st-crossbell"] = {name: "Crossbell", feel: "fusion: lo-fi/GB chords with a bell line weaving 3-against-4 through the groove", bpm: 130, grid: 4, bar: 16, bars: 16, echo: .75,
    bell: [88, 81],
    tracks: [
      {w: "triangle", v: .06, len: .9, strum: .014, notes: chordSeq(ch, [[1,6],[1,4],[0,6]])},
      {w: "p12", v: .014, len: .7, strum: .014, notes: shift(chordSeq(ch, [[1,6],[1,4],[0,6]]), 12)},
      {w: "triangle", v: .27, len: .8, notes: bassline(roots, [[12,3],[12,3],[19,2],[24,3],[19,3],[12,2]])},
      {w: "p25", v: .07, len: .85, echo: true, vib: true, notes: half.concat(half)},
      {w: "p12", v: .03, len: .85, notes: silent.concat(thirdBelow(half, [9,11,0,2,4,5,7]))}],
    drums: {b: "x..o..o..x.o", k: "x.....x...x.....", s: "....o.......o...", h: ".o.o.o.o.o.o.o.o"}};
})();
/* 5. Dorian Dash (fusion C): D dorian, 4/4 backbeat on a triplet grid (the 6/8 lilt inside 4/4), an upbeat lead with jig-style grace notes */
(function(){
  var DOR = [2,4,5,7,9,11,0];
  var raw = [[74,2],[77,1],[81,2],[77,1],[74,1],[76,1],[77,1],[79,2],[77,1], [76,3],[72,1],[76,1],[79,1],[84,3],[79,3],
             [83,2],[81,1],[79,2],[83,1],[86,3],[83,2],[79,1], [81,3],[77,3],[74,6],
             [86,2],[84,1],[81,2],[84,1],[86,1],[84,1],[81,1],[79,3], [76,2],[79,1],[84,2],[79,1],[76,3],[72,3],
             [76,2],[77,1],[79,2],[81,1],[84,2],[81,1],[79,3], [83,6],[79,3],[81,3],
             [74,2],[77,1],[81,2],[77,1],[74,1],[76,1],[77,1],[79,2],[77,1], [76,3],[72,1],[76,1],[79,1],[84,3],[79,3],
             [83,2],[81,1],[79,2],[83,1],[86,3],[83,2],[79,1], [81,3],[77,3],[76,3],[77,3],
             [81,2],[84,1],[86,2],[84,1],[81,3],[77,3], [79,2],[76,1],[72,2],[76,1],[79,3],[84,3],
             [83,2],[86,1],[83,2],[79,1],[83,3],[81,3], [77,2],[76,1],[74,9]];
  var at = []; raw.forEach(function(m, i){ if (m[1] >= 3 && i % 2 === 0) at.push(i); });
  var lead = graces(raw, at, DOR);
  var Dm = [62,65,69], Cc = [60,64,67], G = [62,67,71], Am = [60,64,69], F = [60,65,69];
  var ch = [Dm,Cc,G,Dm,Dm,Cc,Am,G, Dm,Cc,G,Dm,F,Cc,G,Dm], roots = [38,36,43,38,38,36,45,43, 38,36,43,38,41,36,43,38];
  X["st-dorian"] = {name: "Dorian Dash", feel: "fusion: upbeat Dorian lead with jig-style graces, triplet lilt over a 4/4 backbeat", bpm: 132, grid: 3, bar: 12, bars: 16, echo: 2/3,
    tracks: [
      {w: "p25", v: .075, len: .8, echo: true, notes: lead},
      {w: "p12", v: .022, len: .8, notes: shift(raw, -12)},
      {w: "p12", v: .02, len: .6, strum: .01, notes: chordSeq(ch, [[1,2],[1,1],[1,2],[1,1],[1,2],[1,1],[1,2],[1,1]])},
      {w: "triangle", v: .27, len: .85, notes: bassline(roots, [[0,3],[7,2],[12,1],[0,3],[7,3]])}],
    drums: {k: "x.....x..o..", s: "...x.....x..", h: "o.oo.oo.oo.o"}};
})();
/* 6. Steady Mind: B minor, 110 bpm, an even eighth pulse and a slow arpeggio, a few long warm notes on top: for thinking games */
(function(){
  var Bm = [62,66,69,71], Gm7 = [62,66,67,71], D = [62,66,69,74], A = [61,64,69,73], Em = [62,64,67,71], Fm = [61,64,66,69];
  var ch = [Bm,Gm7,D,A, Bm,Gm7,Em,Fm, Gm7,A,Bm,Bm], roots = [47,43,38,45, 47,43,40,42, 43,45,47,47];
  X["st-steady"] = {name: "Steady Mind", feel: "puzzle focus: warm GB tone, steady eighth pulse, gently driving", bpm: 110, grid: 4, bar: 16, bars: 12, echo: .75,
    tracks: [
      {w: "p12", v: .03, len: .8, oct: 12, notes: arp(ch, [0,1,2,3,2,1,2,3], 2)},
      {w: "p25", v: .05, len: .45, notes: bassline(roots, rep([[0,2]], 8))},
      {w: "triangle", v: .25, len: .95, notes: bassline(roots, [[-12,8],[-5,8]])},
      {w: "p25", v: .065, len: .92, echo: true, vib: true,
       notes: [[74,6],[73,2],[71,8], [0,4],[66,2],[71,2],[74,4],[78,4], [76,6],[74,2],[69,8], [0,4],[69,2],[73,2],[76,8],
               [78,6],[76,2],[74,4],[73,4], [71,8],[74,4],[78,4], [79,6],[78,2],[76,8], [73,12],[0,4],
               [74,4],[78,4],[83,8], [81,6],[78,2],[76,8], [78,4],[74,4],[71,4],[73,4], [74,12],[0,4]]}],
    drums: {k: "x.......x.......", r: "............o...", h: "..o...o...o...o."}};
})();

/* ===== the owner's mixes (11 Dec 2026, dev/music/bgm-mixer.html): melody off or low, the groove kept, one texture layer,
   faster, quieter hats. Gains follow each song's tracks[] in order (the mixer's layers), and its drum keys. ===== */
function mixOf(base, o){
  var b = X[base], v = {}, k; for (k in b) v[k] = b[k];
  v.name = o.name; v.feel = o.feel; v.from = base; v.tempoMul = o.tempoMul || 1; v.drumGain = o.drums || {};
  v.tracks = b.tracks.map(function(tr, i){ var c = {}, g = o.tracks[i]; for (var j in tr) c[j] = tr[j]; c.gain = g == null ? 1 : g; return c; });   /* the same notes arrays */
  return v;
}
/* Coop Corners: Pocket Quest at 125% (175 bpm): bass and light drums only */
X["mix-quest"] = mixOf("st-quest", {name: "Pocket Quest · mix", feel: "owner's mix: bass and light drums, quiet hats, 125% tempo", tempoMul: 1.25,
  tracks: [0, .74, 0], drums: {k: .95, r: 1, h: .48}});   /* arp, bass, lead */
/* Coop Corners in play (owner, 12 Dec 2026: two tunes, as Dye Shed): the same tune, calmer, while the chick is moving.
   Pocket Quest at 109% (152 bpm, 87% of the mix above), no melody, a softer bass and kick, a quiet rim and hats, all
   muffled by a 1300 Hz low-pass, so the pecks and bonks stay on top. mix-quest plays between fields. */
X["mix-quest-calm"] = mixOf("st-quest", {name: "Pocket Quest · calm", feel: "in-play: soft bass and light drums, muffled, 87% of the mix's tempo", tempoMul: 1.25 * .87,
  tracks: [0, .56, 0], drums: {k: .55, r: .5, h: .26}});
X["mix-quest-calm"].lp = 1300;
/* Which Came First?: Lo-fi Run at 120% (154 bpm): the 7th-chord keys over the bass and a full kit */
X["mix-lofirun"] = mixOf("st-lofirun", {name: "Lo-fi Run · mix", feel: "owner's mix: keys and bass, no lead, quiet hats, 120% tempo", tempoMul: 1.2,
  tracks: [1, 0, 0, 1, 0], drums: {k: 1, s: 1, h: .51}});   /* keys, keys sparkle, pulse bass, bass, lead */
/* Bug Hunt: Amber Road at 140% (185 bpm): arpeggio, pulse bass, the lead lower, every drum but the tom */
X["mix-amber"] = mixOf("st-amberroad", {name: "Amber Road · mix", feel: "owner's mix: arp, pulse bass and a softer lead over full drums, 140% tempo", tempoMul: 1.4,
  tracks: [0, 1, .42, 0, .68], drums: {k: 1, s: 1, r: 1, h: 1, t: 0}});   /* keys, arp, pulse bass, bass, lead */

/* ---------- the engine: the same look-ahead scheduler as chipmusic.js, with fractional positions ---------- */
function build(sg){
  var L = sg.bar*sg.bars, ev = [];
  sg.tracks.forEach(function(tr){
    if (tr.mute || tr.gain === 0) return;
    var len = tr.notes.reduce(function(a, m){ return a + m[1]; }, 0); if (!len) return;
    for (var base = 0; base < L; base += len){
      var pos = base;
      tr.notes.forEach(function(m){ if (m[0] && pos < L) ev.push({p: pos, n: m[0], d: m[1], tr: tr}); pos += m[1]; });
    }
  });
  Object.keys(sg.drums || {}).forEach(function(k){
    var pat = sg.drums[k].replace(/\|/g, ""); if (!pat.length || !dg(sg, k)) return;
    for (var i = 0; i < L; i++){ var c = pat[i % pat.length]; if (c === "x" || c === "o") ev.push({p: i, dr: k, v: c === "x" ? 1 : .6}); }
  });
  ev.sort(function(a, b){ return a.p - b.p; });
  return {ev: ev, L: L};
}
/* a drum's gain in a mix (the open hat follows the hats) */
function dg(sg, k){ var m = sg.drumGain; if (!m) return 1; if (m[k] != null) return m[k]; if (k === "O" && m.h != null) return m.h; return 1; }
function fire(e, t, sp, sg){
  if (e.dr){ var g = dg(sg, e.dr), v = e.v*g;
    if (e.dr === "k") kick(t, v); else if (e.dr === "s") snare(t, .85*v); else if (e.dr === "r") rim(t, v); else if (e.dr === "h") hat(t, v);
    else if (e.dr === "O") hat(t, v, true); else if (e.dr === "c") crash(t, g); else if (e.dr === "t") tom(t, v);
    else if (e.dr === "b") bell(t, v, (sg.bell || [86, 79])[e.v === 1 ? 0 : 1]); else if (e.dr === "g") gong(t, sg.gong || 38, g);
    return; }
  var tr = e.tr, d = sp*e.d*(tr.len || .85), ns = Array.isArray(e.n) ? e.n : [e.n], o = tr.oct || 0, tg = tr.gain == null ? 1 : tr.gain;
  ns.forEach(function(n, i){
    var ti = t + i*(tr.strum || 0);
    voice(mf(n + o), ti, d, tr.w || "p25", (tr.v || .08)*tg, {echo: tr.echo, vib: tr.vib && e.d*sp >= .3});
    if (tr.dbl) voice(mf(n + o + (tr.dbl.oct || 0) + (tr.dbl.det || 0)), ti, d, tr.dbl.w || "p12", (tr.dbl.v || .03)*tg);
  });
}
function bpmOf(sg){ return sg.bpm*(sg.tempoMul || 1); }
function sched(){
  if (!AC || !cur) return; var sg = cur.sg, sp = 60/bpmOf(sg)/sg.grid;
  if (next < AC.currentTime) next = AC.currentTime + .03;
  while (next < AC.currentTime + .15){
    var s = step % cur.L;
    if (s === 0 && sg.crash && dg(sg, "c")) crash(next, dg(sg, "c"));
    for (var i = cur.idx[s]; i < cur.ev.length && cur.ev[i].p < s + 1; i++){
      var e = cur.ev[i], f = e.p - s, sw = (s % 2 === 1) ? (sg.swing || 0)*sp : 0;   /* swing: every 2nd step a little late */
      fire(e, next + f*sp + sw, sp, sg);
    }
    step++; next += sp;
  }
}
var SONGS = X;
S.add = function(id, sg){ SONGS[id] = sg; };
S.ids = function(){ return Object.keys(SONGS); };
S.has = function(id){ return !!SONGS[id]; };
S.get = function(id){ return SONGS[id] || null; };   /* read only: the Prize Counter's player builds its tempo / less-melody copies from it */
S.info = function(id){ var s = SONGS[id]; return s ? {name: s.name, feel: s.feel, seconds: 60/bpmOf(s)/s.grid*s.bar*s.bars, bpm: bpmOf(s)} : null; };
S.start = function(ctx, out, id, fadeIn){
  S.stop(fadeIn ? fadeIn : null); if (!SONGS[id]) return false; setup(ctx, out); chain(fadeIn);
  var sg = SONGS[id], b = build(sg), idx = [], j = 0;
  if (sg.lp) LP.frequency.value = sg.lp;
  for (var s = 0; s < b.L; s++){ while (j < b.ev.length && b.ev[j].p < s) j++; idx.push(j); }
  ECHO.delayTime.value = Math.min(.95, 60/bpmOf(sg)*(sg.echo || .75));
  cur = {sg: sg, id: id, ev: b.ev, L: b.L, idx: idx}; step = 0; next = AC.currentTime + .06; timer = setInterval(sched, 25); return true;
};
/* stop with a quick fade (fade s, .12 by default), never a click */
S.stop = function(fade){ if (timer){ clearInterval(timer); timer = null; } cur = null; release(fade == null ? .12 : fade); };
/* a short crossfade to another tune on the same output (fade s each way, .4 by default); false if nothing is playing */
S.swap = function(id, fade){ if (!timer || !AC || !SONGS[id]) return false; if (cur && cur.id === id) return true; return S.start(AC, OUT, id, fade == null ? .4 : fade); };
S.current = function(){ return cur ? cur.id : null; };
S.playing = function(){ return !!timer; };
root.ChipStyles = S;

/* let ChipMusic.start() (and so AFX.musicStart) play a style by its "st-…" id; every other id goes to ChipMusic as before */
var CM = root.ChipMusic;
if (CM && !CM._styles){
  var start0 = CM.start, stop0 = CM.stop, playing0 = CM.playing, has0 = CM.has;
  CM.start = function(ctx, out, id){ if (SONGS[id]){ stop0(); return S.start(ctx, out, id); } S.stop(); return start0(ctx, out, id); };
  CM.stop = function(){ S.stop(); stop0(); };
  CM.playing = function(){ return S.playing() || (playing0 ? playing0() : false); };
  /* a crossfade between two "st-…" / mix ids while one plays (Coop Corners' two tunes); false: start it the usual way */
  CM.swap = function(id, fade){ return S.playing() && !!SONGS[id] && S.swap(id, fade); };
  CM.has = function(id){ return !!SONGS[id] || (has0 ? has0(id) : false); };
  CM._styles = true;
}
})(typeof window !== "undefined" ? window : this);

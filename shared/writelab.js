/* IT CHICK Academy · Writing Lab (labs/write.html)
   One writing sheet and seven tools, one at a time: Draft, Check, Outline, Cut 10%, Freewrite, Read aloud, Versions (compare).
   Work is saved per task in IndexedDB on this device (the working draft, the last 20 versions + one ★ best); nothing is uploaded.
   Lesson links: #tool=…&task=…&p=…&r=…&t=…&x=…&xl=…&c=…&s=…&w=min-max&sec=…&ul=…&lt=… (see writeLink() in shared/engine.js).
   All text checks are simple rules in plain JS that run on this device. They are guesses, never a grammar check.
   Plain ES5 like the rest of the site, so it runs on older phones and tablets. */
(function(){
"use strict";
var WL = window.WL = {};

/* =====================================================================
   TEXT ANALYSIS (pure functions, also used by tools/check_writelab.py through WL.T)
   ===================================================================== */
var WCH = "A-Za-z0-9\u00C0-\u024F";
function wordRe(){ return new RegExp("[" + WCH + "]+(?:['\u2019\\-][" + WCH + "]+)*", "g"); }
function wordsIn(text, off){ var out = [], m, re = wordRe(); off = off || 0; while ((m = re.exec(text))){ out.push({w:m[0], s:off + m.index, e:off + m.index + m[0].length}); } return out; }
function countWords(text){ var m = String(text || "").match(wordRe()); return m ? m.length : 0; }

/* paragraphs: blocks between blank lines, with their offsets; h = heading level for a "# Heading" first line */
function paragraphs(text){
  var out = [], re = /\n[ \t]*(?:\n[ \t]*)+/g, last = 0, m;
  function push(s, e){ var seg = text.slice(s, e), lead = seg.match(/^\s*/)[0].length, trail = seg.match(/\s*$/)[0].length; if (seg.trim()){ var ps = s + lead, pe = e - trail, t = text.slice(ps, pe), h = /^(#{1,6})\s+\S/.exec(t); out.push({s:ps, e:pe, text:t, h:h ? h[1].length : 0}); } }
  while ((m = re.exec(text))){ push(last, m.index); last = m.index + m[0].length; }
  push(last, text.length);
  return out;
}
/* abbreviations that never end a sentence; a.m., p.m. and etc. end one only before a capital letter */
var NOEND = {mr:1, mrs:1, ms:1, dr:1, prof:1, sr:1, jr:1, st:1, vs:1, "e.g":1, "i.e":1, no:1, fig:1, approx:1, dept:1, ave:1, est:1, vol:1, ch:1, pp:1, p:1};
function isListLine(l){ return /^\s*(?:[-*\u2022]\s+|\d{1,3}[.)]\s+)/.test(l); }
/* sentences: inside each paragraph, a heading or list line is its own sentence; a line break also ends a sentence
   unless the next line starts with a small letter (a hard-wrapped line) */
function sentences(text, paras){
  paras = paras || paragraphs(text);
  var out = [];
  paras.forEach(function(p, pi){
    var lines = [], pos = p.s;
    p.text.split("\n").forEach(function(l){ lines.push({s:pos, e:pos + l.length, t:l}); pos += l.length + 1; });
    var runs = [], cur = null;
    lines.forEach(function(L, li){
      var head = /^#{1,6}\s/.test(L.t), list = isListLine(L.t);
      if (!L.t.trim()){ cur = null; return; }
      if (head || list || !cur || !/^\s*[a-z]/.test(L.t)){ cur = {s:L.s, e:L.e, head:head, list:list}; runs.push(cur); if (head) cur = null; }
      else { cur.e = L.e; }
    });
    runs.forEach(function(r){
      if (r.head){ addS(out, text, r.s, r.e, pi, true); return; }
      var seg = text.slice(r.s, r.e), re = /[.!?\u2026]+["'\u201d\u2019)\]]*(?=\s+|$)/g, m, st = 0;
      while ((m = re.exec(seg))){
        var end = m.index + m[0].length, after = seg.slice(end), next = /^\s+(\S)/.exec(after);
        if (after.trim() && m[0].charAt(0) === "."){
          var before = /([A-Za-z.]+)$/.exec(seg.slice(0, m.index)), wd = before ? before[1].toLowerCase().replace(/^\./, "") : "";
          if (NOEND[wd] || /^[A-Z]$/.test(before ? before[1] : "")) continue;
          if ((wd === "a.m" || wd === "p.m" || wd === "etc" || wd === "u.s") && next && !/[A-Z"\u201c]/.test(next[1])) continue;
          if (next && /[a-z,;:]/.test(next[1])) continue;
          if (/\d$/.test(seg.slice(0, m.index)) && /^\d/.test(after)) continue;
        } else if (after.trim() && next && /[a-z]/.test(next[1]) && m[0].charAt(0) !== ".") continue;
        addS(out, text, r.s + st, r.s + end, pi, false, r.list); st = end;
      }
      if (seg.slice(st).trim()) addS(out, text, r.s + st, r.e, pi, false, r.list);
    });
  });
  return out;
}
function addS(out, text, s, e, pi, head, list){
  var seg = text.slice(s, e), lead = seg.match(/^\s*/)[0].length, trail = seg.match(/\s*$/)[0].length; s += lead; e -= trail;
  if (e <= s) return;
  var ws = wordsIn(text.slice(s, e), s); if (!ws.length) return;
  out.push({s:s, e:e, text:text.slice(s, e), words:ws, n:ws.length, para:pi, head:!!head, list:!!list});
}

/* syllables: a rule-based count (good to about one syllable in ten on everyday words) plus a list of common exceptions */
var SYLX = {every:2, business:2, evening:2, different:3, area:3, idea:3, create:2, created:3, creates:2, real:1, really:2, being:2, science:2, quiet:2, diet:2, poem:2, poet:2, people:2, family:3, chocolate:3, interest:2, interesting:3, several:3, camera:3, average:3, natural:3, general:3, beautiful:3, naive:2, cafe:2, "café":2, recipe:3, coyote:3, user:2, users:2, toward:2, towards:2, fire:1, hour:1, hours:1, our:1, flour:1, ours:1, eye:1, eyes:1, queue:1, ocean:2, video:3, radio:3, piano:3, period:3, maybe:2, simile:3, apostrophe:4, epitome:4, hyperbole:4, catastrophe:4, anyone:3, someone:2, everyone:3, somewhere:2, everywhere:3, sometimes:2, themselves:2, therefore:2, whatever:3, however:3, forever:3, moreover:3, likely:2, lonely:2, lively:2, safety:2, ninety:2, extremely:3, completely:3, immediately:5, definitely:4, absolutely:4, separately:4, fortunately:4, unfortunately:5, lovely:2, hopefully:3, carefully:3, wanted:2, needed:2, decided:3, started:2, ended:2, added:2, visited:3, waited:2, pointed:2};
function sylWord(w){
  w = String(w).toLowerCase().replace(/[\u2019']s$/, "").replace(/[^a-z\u00e0-\u00ff]/g, "");
  if (!w) return 0; if (SYLX[w]) return SYLX[w]; if (/s$/.test(w) && SYLX[w.slice(0, -1)]) return SYLX[w.slice(0, -1)];
  if (w.length <= 3) return 1;
  var x = w, add = 0;
  if (/[^aeiouy]le$/.test(x)){ add = 1; x = x.slice(0, -2); }
  else if (/[^aeiouytd]ed$/.test(x)) x = x.slice(0, -2);
  else if (/[^aeiouyszxhgc]es$/.test(x)) x = x.slice(0, -2);
  else if (/[^aeiouy]e$/.test(x)) x = x.slice(0, -1);
  if (/[^aeiouy]e(ly|ment|ments|ful|less|ness)$/.test(x)) add -= 1;
  x = x.replace(/^y/, "");
  var n = (x.match(/[aeiouy\u00e0-\u00ff]+/g) || []).length + add;
  n += (x.match(/[^cgstx]i[ao](?!u?s$)|[^cgstx]i[ao]us$/g) || []).length;   /* ra-di-o, pe-ri-od, me-di-a, se-ri-ous */
  if (/[aeiouy]ing$/.test(w)) n += 1;                                       /* be-ing, go-ing, play-ing */
  if (/[^aeiou]ism$/.test(w)) n += 1;                                       /* real-is-m */
  return Math.max(1, n);
}
function syllables(w){ if (/^\d+$/.test(w)) return Math.min(4, Math.max(1, w.length - 1)); return String(w).split(/[-\u2019']/).filter(Boolean).reduce(function(t, p){ return t + sylWord(p); }, 0) || 1; }
/* Flesch–Kincaid grade = 0.39 × (words ÷ sentences) + 11.8 × (syllables ÷ words) − 15.59; headings are left out */
function fk(sents){
  var S = sents.filter(function(s){ return !s.head; }), W = 0, Y = 0;
  S.forEach(function(s){ s.words.forEach(function(w){ W++; Y += syllables(w.w); }); });
  if (!S.length || !W) return null;
  return {grade:0.39 * (W / S.length) + 11.8 * (Y / W) - 15.59, words:W, sents:S.length, syl:Y};
}

/* ---------- the checks ---------- */
/* passive: be or get + (adverb) + past participle. A guess: it also finds some adjectives ("is closed") */
var BE = {am:1, is:1, are:1, was:1, were:1, be:1, been:1, being:1, "isn't":1, "aren't":1, "wasn't":1, "weren't":1, "it's":1, "that's":1, "there's":1, "he's":1, "she's":1, "they're":1, "we're":1, "you're":1, "i'm":1};
var GET = {get:1, gets:1, got:1, gotten:1, getting:1};
var ADV = {not:1, never:1, also:1, already:1, just:1, often:1, always:1, still:1, now:1, all:1, both:1, then:1, usually:1, recently:1, quickly:1, rarely:1, soon:1, being:1, been:1};
var IRREG = ("arisen awoken born borne beaten become begun bent bet bitten bled blown broken bred brought built burnt burst bought cast caught chosen clung come cost crept cut dealt done drawn dreamt driven drunk dug eaten fallen fed felt fought found fled flung flown forbidden forecast foreseen forgotten forgiven frozen given gone ground grown hung had heard hidden hit held hurt kept knelt known laid led leant leapt learnt left lent let lain lit lost made meant met mistaken misunderstood overcome overheard overlooked overtaken overthrown paid proven put quit read rebuilt redone repaid rewritten rid ridden risen run said seen sought sold sent set sewn shaken shed shone shot shown shrunk shut sung sunk slain slept slid slung spoken sped spent spilt spun spat split spread sprung stood stolen stuck stung stridden struck strung sworn swept swollen swum swung taken taught torn told thought thrown thrust trodden understood undertaken undone upheld upset woken worn woven wept won wound withdrawn withheld written").split(" ");
var IRR = {}; IRREG.forEach(function(w){ IRR[w] = 1; });
/* -ed words that are usually adjectives after "be" (I am tired), or not verbs at all: never marked as passive */
var EDNO = {need:1, indeed:1, speed:1, feed:1, seed:1, bleed:1, breed:1, exceed:1, proceed:1, succeed:1, greed:1, hundred:1, naked:1, wicked:1, sacred:1, embed:1, shed:1, bed:1, red:1, wed:1,
  tired:1, interested:1, excited:1, bored:1, worried:1, pleased:1, surprised:1, scared:1, confused:1, embarrassed:1, disappointed:1, satisfied:1, concerned:1, relaxed:1, annoyed:1, amazed:1, ashamed:1, crowded:1, delighted:1, frightened:1, frustrated:1, impressed:1, exhausted:1, qualified:1, talented:1, experienced:1, married:1, divorced:1, closed:1, dressed:1, located:1, based:1, related:1, involved:1, supposed:1, used:1, prepared:1, finished:1, retired:1, determined:1, motivated:1, organized:1, complicated:1, detailed:1, limited:1, skilled:1, balanced:1, focused:1, stressed:1, overwhelmed:1, thrilled:1, puzzled:1, aged:1, beloved:1, crooked:1, ragged:1, rugged:1, open:1, gone:1, had:1, come:1, become:1, run:1, read:1, let:1, quit:1, upset:1, lit:1};
function isPart(w){ w = w.toLowerCase(); if (EDNO[w]) return false; if (IRR[w]) return true; return /^[a-z]{3,}ed$/.test(w) && w.length > 4; }
/* nouns made from verbs: the common ones, each with the verb (or short phrase) to try instead */
var NOMS = {implementation:"implement", utilization:"use", utilisation:"use", consideration:"consider", decision:"decide", determination:"determine", evaluation:"evaluate", identification:"identify", investigation:"investigate", recommendation:"recommend", explanation:"explain", observation:"observe", expression:"express", reduction:"reduce", provision:"provide", facilitation:"help, make easier", continuation:"continue", distribution:"hand out, share", participation:"take part", preparation:"prepare", examination:"examine", assessment:"assess", establishment:"set up", improvement:"improve", requirement:"need, require", agreement:"agree", achievement:"achieve", arrangement:"arrange", measurement:"measure", adjustment:"adjust", announcement:"announce", replacement:"replace", enjoyment:"enjoy", encouragement:"encourage", involvement:"take part", acknowledgment:"acknowledge, thank", acknowledgement:"acknowledge, thank", appearance:"appear", assistance:"help", avoidance:"avoid", maintenance:"maintain, look after", acceptance:"accept", compliance:"comply, follow", reliance:"rely on", resistance:"resist", existence:"exist", occurrence:"happen", preference:"prefer", dependence:"depend on", interference:"interfere", insistence:"insist", expenditure:"spend", availability:"is available", capability:"can", possibility:"could, might", functionality:"works, does", effectiveness:"works well", usefulness:"is useful", awareness:"know", willingness:"is willing", completion:"finish, complete", creation:"create", discussion:"discuss", introduction:"introduce", intention:"intend, plan", operation:"operate, run", production:"produce, make", protection:"protect", selection:"choose", suggestion:"suggest", assumption:"assume", conclusion:"conclude", description:"describe", reaction:"react", satisfaction:"is satisfied, like", dissatisfaction:"is unhappy, dislike", expectation:"expect", indication:"show, indicate", notification:"tell, notify", modification:"change", clarification:"clarify, explain", verification:"check", justification:"justify", simplification:"simplify", analysis:"analyze", inclusion:"include", prevention:"prevent", attendance:"attend", submission:"submit, send", revision:"revise", comparison:"compare", transmission:"send", conversion:"convert, change", interruption:"interrupt, stop", obstruction:"block", contribution:"contribute, give", allocation:"give, share out", cancellation:"cancel", confirmation:"confirm", coordination:"coordinate, organize", cooperation:"work together", demonstration:"show", estimation:"estimate", exploration:"explore", illustration:"illustrate, show", interpretation:"interpret", limitation:"limit", negotiation:"negotiate", presentation:"present", realization:"realize", registration:"register, sign up", reorganization:"reorganize", representation:"represent", resolution:"resolve, solve", separation:"separate", termination:"end", transformation:"change, transform", validation:"check, confirm", commitment:"commit, promise", enhancement:"improve", fulfillment:"fulfill", deployment:"use, put in place", procurement:"buy", attainment:"reach", approval:"approve", removal:"remove", refusal:"refuse", arrival:"arrive", denial:"deny", renewal:"renew", proposal:"propose", dismissal:"dismiss", retrieval:"find, get back", expansion:"expand, grow", inspection:"inspect, check", collaboration:"work together", communication:"tell, talk", consultation:"consult, ask", correction:"correct, fix", elimination:"remove, end", enforcement:"enforce", formulation:"form, write", installation:"install", integration:"combine", optimization:"improve", prioritization:"put first", publication:"publish", recognition:"recognize", reflection:"reflect, think about", restriction:"restrict, limit", utilizing:"use", failure:"fail", closure:"close", acquisition:"get, buy"};
/* hedges, filler and wordy phrases, longest first, each with a plainer swap ("" = cut it) */
var FILL = [
  ["due to the fact that", "because"], ["in spite of the fact that", "although"], ["despite the fact that", "although"], ["it is important to note that", ""], ["it should be noted that", ""], ["it is worth noting that", ""], ["please do not hesitate to", "please"],
  ["at this point in time", "now"], ["in the event that", "if"], ["for the purpose of", "to, for"], ["with regard to", "about"], ["with respect to", "about"], ["in regard to", "about"], ["regarding the matter of", "about"], ["in relation to", "about"], ["a large number of", "many"], ["a number of", "some, several"], ["the majority of", "most"],
  ["in order to", "to"], ["in order for", "for"], ["prior to", "before"], ["subsequent to", "after"], ["in the process of", ""], ["has the ability to", "can"], ["have the ability to", "can"], ["is able to", "can"], ["are able to", "can"], ["on a daily basis", "daily"], ["on a regular basis", "regularly"], ["in a timely manner", "soon, on time"], ["until such time as", "until"],
  ["each and every", "each, every"], ["first and foremost", "first"], ["at the end of the day", ""], ["needless to say", ""], ["in my opinion", ""], ["i am writing to inform you that", ""], ["i am writing this email", ""], ["i am writing to", ""], ["i would like to", "I'd like to"], ["whether or not", "whether"], ["the fact that", "that"], ["in terms of", "in, for"], ["make a decision", "decide"], ["take into consideration", "consider"], ["give consideration to", "consider"], ["make a change to", "change"], ["at some point", "soon, later"],
  ["kind of", ""], ["sort of", ""], ["a little bit", "a little"], ["it seems that", ""], ["i think that", ""], ["i think", ""], ["i believe", ""], ["i feel like", ""], ["might possibly", "might"], ["could possibly", "could"], ["very", ""], ["really", ""], ["just", ""], ["actually", ""], ["basically", ""], ["simply", ""], ["quite", ""], ["rather", ""], ["somewhat", ""], ["perhaps", ""], ["maybe", ""], ["extremely", ""], ["totally", ""], ["literally", ""], ["honestly", ""], ["definitely", ""], ["certainly", ""], ["obviously", ""], ["clearly", ""]
];
var FILLRE = FILL.map(function(f){ return [new RegExp("\\b" + f[0].replace(/ /g, "\\s+").replace(/'/g, "['\u2019]") + "\\b", "gi"), f[0], f[1]]; });
/* "just" meaning "only" or "a moment ago" is not filler: before a number or a time word, or after have/has/had */
var JUST_OK = /^\s+(?:\d|one\b|two\b|three\b|a\s+(?:few|little|minute|moment|second|bit|week|day|year)\b|now\b|then\b|before\b|after\b|as\b|when\b|in\s+time\b|in\s+case\b|yesterday\b|today\b|tonight\b|tomorrow\b|last\b|this\s+(?:morning|week|year|month)\b|once\b|enough\b|over\b|under\b|about\b|minutes?\b|hours?\b|days?\b|weeks?\b|months?\b|the\s+same\b|right\b|like\b)/i;
/* plain language for every reader: a short list of idioms and phrasal verbs, short forms, number-only dates, slashes and "9ish".
   A guess from a small list: it misses many, and some of these are fine for some readers. */
var PLAIN = [
  ["heads[- ]up", "a short note, a warning"], ["kick(?:s|ed|ing)?\\s+off", "start"], ["all\\s+hands\\s+on\\s+deck", "we need everyone"], ["ball\\s?park", "about, an estimate"], ["(?:a\\s+)?piece\\s+of\\s+cake", "easy"],
  ["pitch(?:es|ed|ing)?\\s+in", "help"], ["chip(?:s|ped|ping)?\\s+in", "help, give"], ["rain\\s+or\\s+shine", "even if it rains"], ["no\\s+worries", "that’s fine"], ["touch(?:es|ed|ing)?\\s+base", "talk, contact"],
  ["circl(?:e|es|ed|ing)\\s+back", "come back to"], ["on\\s+the\\s+same\\s+page", "agree"], ["up\\s+in\\s+the\\s+air", "not decided"], ["in\\s+the\\s+loop", "informed"], ["out\\s+of\\s+the\\s+blue", "suddenly"],
  ["under\\s+the\\s+weather", "ill"], ["call(?:s|ed|ing)?\\s+it\\s+a\\s+day", "stop, finish"], ["get\\s+the\\s+ball\\s+rolling", "start"], ["hit\\s+the\\s+ground\\s+running", "start quickly"], ["go\\s+the\\s+extra\\s+mile", "do more"],
  ["low[- ]hanging\\s+fruit", "easy wins"], ["think\\s+outside\\s+the\\s+box", "think in new ways"], ["drop(?:s|ped|ping)?\\s+the\\s+ball", "make a mistake"], ["back\\s+to\\s+square\\s+one", "back to the start"], ["bite\\s+the\\s+bullet", "do it anyway"],
  ["break\\s+the\\s+ice", "start talking"], ["a\\s+long\\s+shot", "unlikely"], ["call(?:s|ed|ing)?\\s+off", "cancel"], ["put(?:s|ting)?\\s+off", "delay"], ["(?:hold(?:s|ing)?|held)\\s+off", "wait"],
  ["iron(?:s|ed|ing)?\\s+out", "fix, solve"], ["wrap(?:s|ped|ping)?\\s+up", "finish"], ["(?:swing(?:s|ing)?|swung)\\s+by", "come to, visit"], ["drop(?:s|ped|ping)?\\s+by", "visit"], ["show(?:s|ed|ing)?\\s+up", "come, arrive"],
  ["sort(?:s|ed|ing)?\\s+out", "fix, organize"], ["get(?:s|ting)?\\s+back\\s+to\\s+(?:you|me|us)", "reply"], ["(?:is|it’s|it's)\\s+a\\s+go\\b", "will happen"]
].map(function(p){ return [new RegExp("\\b" + p[0] + "\\b", "gi"), p[1], "idiom"]; }).concat([
  ["ASAP", "by [a date]"], ["BBQ", "barbecue"], ["FYI", "(cut it)"], ["TBD", "not decided yet"], ["TBC", "not confirmed yet"], ["ETA", "arrival time"], ["DOB", "date of birth"]
].map(function(p){ return [new RegExp("\\b" + p[0] + "\\b", "g"), p[1], "abbr"]; })).concat([
  ["poss", "possible"], ["pls", "please"], ["plz", "please"], ["thx", "thanks"], ["approx", "about"]
].map(function(p){ return [new RegExp("\\b" + p[0] + "\\b(?!\\.\\w)", "gi"), p[1], "abbr"]; }));
function plainIssues(text, issues){
  PLAIN.forEach(function(p){ var re = p[0], m; re.lastIndex = 0; while ((m = re.exec(text))) issues.push({kind:"plain", sub:p[2], s:m.index, e:m.index + m[0].length, swap:p[1]}); });
  var m, re;
  /* 05/08, 4.5.2027, 03-04-27: both numbers 12 or less, so day and month can swap. Fractions (1/2) and decimals (2.5) are left alone */
  re = /\b(\d{1,2})([\/.\-])(\d{1,2})(?:\2(\d{2,4}))?\b/g;
  while ((m = re.exec(text))){ var a = +m[1], b = +m[3], three = m[4] != null;
    if (!a || !b || a > 12 || b > 12) continue; if (!three && (m[2] !== "/" || (m[1].length < 2 && m[3].length < 2))) continue;
    issues.push({kind:"plain", sub:"date", s:m.index, e:m.index + m[0].length}); }
  /* word/word (gloves/water, and/or, Y/N), but not inside a web address */
  re = /[A-Za-z]+(?:\/[A-Za-z]+)+/g;
  while ((m = re.exec(text))){ var ls = text.lastIndexOf(" ", m.index) + 1, tok = text.slice(ls, text.indexOf(" ", m.index) < 0 ? text.length : text.indexOf(" ", m.index));
    if (/[:.]\S|www|^\//.test(tok.replace(/[.,;:!?)]+$/, ""))) continue;
    issues.push({kind:"plain", sub:"slash", s:m.index, e:m.index + m[0].length}); }
  re = /\b\d{1,2}(?::\d\d)?\s?-?ish\b/gi;
  while ((m = re.exec(text))) issues.push({kind:"plain", sub:"time", s:m.index, e:m.index + m[0].length});
}
var STOP = {};
("about above after again against also although always among another anyone anything around because been before being below between both cannot could does doing down during each either else even ever every few from further have having here hers herself himself however into itself just least less like made make many more most much must myself neither never next none nothing once only other ours ourselves over same should since some such than that their theirs them themselves then there these they thing things this those though through under until upon very want were what when where whether which while whom whose will with within without would your yours yourself yourselves also know really still well good said says take takes took going come comes back time times year years people day days first last other others that's it's don't can't won't isn't you're we're they're i'm let's").split(" ").forEach(function(w){ STOP[w] = 1; });
function stem(w){ w = w.toLowerCase().replace(/[\u2019']s$/, ""); if (w.length > 4 && /[^s]s$/.test(w)) w = w.slice(0, -1); return w; }

function analyze(text, opt){
  opt = opt || {}; text = String(text || "");
  var LONG = opt.long || 25, paras = paragraphs(text), sents = sentences(text, paras), issues = [];
  var allW = wordsIn(text, 0);
  /* long sentences */
  sents.forEach(function(s, i){ if (!s.head && s.n >= LONG) issues.push({kind:"long", s:s.s, e:s.e, si:i, n:s.n}); });
  /* passive (a guess) */
  sents.forEach(function(s){ if (s.head) return; var W = s.words;
    for (var i = 0; i < W.length; i++){
      var lw = W[i].w.toLowerCase().replace(/\u2019/g, "'"); if (!BE[lw] && !GET[lw]) continue;
      var j = i + 1; while (j < W.length && j <= i + 3 && (ADV[W[j].w.toLowerCase()] || (/ly$/.test(W[j].w) && W[j].w.length > 4))) j++;
      if (j < W.length && isPart(W[j].w)){
        if (GET[lw] && /^(used|rid|lost|married|dressed|started|ready|going)$/i.test(W[j].w)) continue;
        if (j + 1 < W.length && /^(to)$/i.test(W[j + 1].w) && /^(used|supposed|allowed)$/i.test(W[j].w)) continue;
        issues.push({kind:"passive", s:W[i].s, e:W[j].e}); i = j;
      }
    } });
  /* nouns made from verbs */
  allW.forEach(function(w){ var k = w.w.toLowerCase(), base = NOMS[k] ? k : (/s$/.test(k) && NOMS[k.slice(0, -1)] ? k.slice(0, -1) : "");
    if (base) issues.push({kind:"noun", s:w.s, e:w.e, word:w.w, verb:NOMS[base]});
    else if (/^[a-z]{3,}i[sz]ations?$/i.test(k)) issues.push({kind:"noun", s:w.s, e:w.e, word:w.w, verb:k.replace(/i[sz]ations?$/, "ize")});
    else if (/^[a-z]{3,}ifications?$/i.test(k)) issues.push({kind:"noun", s:w.s, e:w.e, word:w.w, verb:k.replace(/ifications?$/, "ify")}); });
  /* filler, hedges and wordy phrases (no overlaps: the longest phrase wins) */
  var taken = [];
  FILLRE.forEach(function(f){ var re = f[0], m; re.lastIndex = 0;
    while ((m = re.exec(text))){ var s = m.index, e = s + m[0].length;
      if (taken.some(function(t){ return s < t[1] && e > t[0]; })) continue;
      if (/^#/.test(text.slice(text.lastIndexOf("\n", s) + 1, s + 1))) continue;
      if (f[1] === "just" && (JUST_OK.test(text.slice(e, e + 40)) || /\b(?:have|has|had|['’]ve|['’]d)\s+$/i.test(text.slice(Math.max(0, s - 12), s)))) continue;
      taken.push([s, e]); issues.push({kind:"filler", s:s, e:e, phrase:f[1], swap:f[2], said:m[0]}); } });
  /* plain language: idioms, short forms, number-only dates, slashes */
  plainIssues(text, issues);
  /* the same word again within 20 words, in the same paragraph. Left alone: a word that ends one sentence (or starts it) and
     starts the next, the old-to-new chain that links two sentences on purpose */
  function sOf(pos){ for (var i = 0; i < sents.length; i++) if (pos >= sents[i].s && pos < sents[i].e) return i; return -1; }
  function edge(si, pos){ var W = sents[si].words, k = 0; for (; k < W.length; k++) if (W[k].s === pos) break; return {start:k < 4, end:k >= W.length - 4}; }
  paras.forEach(function(p){ if (p.h) return; var W = wordsIn(p.text, p.s), seen = {};
    W.forEach(function(w, i){ var k = stem(w.w); if (k.length < 4 || STOP[k] || /^\d/.test(k)) return;
      if (seen[k] != null && i - seen[k] <= 20){
        var pw = W[seen[k]], a = sOf(pw.s), b = sOf(w.s), chain = false;
        if (a > -1 && b === a + 1){ var ea = edge(a, pw.s), eb = edge(b, w.s); chain = eb.start && (ea.end || ea.start); }
        if (!chain) issues.push({kind:"repeat", s:w.s, e:w.e, word:w.w, gap:i - seen[k], prev:pw});
      }
      seen[k] = i; }); });
  issues.sort(function(a, b){ return a.s - b.s || b.e - a.e; });
  var body = sents.filter(function(s){ return !s.head; }), lens = body.map(function(s){ return s.n; });
  var avg = lens.length ? lens.reduce(function(a, b){ return a + b; }, 0) / lens.length : 0;
  var sd = lens.length > 1 ? Math.sqrt(lens.reduce(function(a, b){ return a + (b - avg) * (b - avg); }, 0) / lens.length) : 0;
  var count = {long:0, passive:0, noun:0, filler:0, plain:0, repeat:0}; issues.forEach(function(x){ count[x.kind]++; });
  return {text:text, paras:paras, sents:sents, issues:issues, count:count, words:allW.length, chars:text.length, charsNS:text.replace(/\s/g, "").length,
    nsent:body.length, npara:paras.filter(function(p){ return !p.h; }).length, avg:avg, sd:sd, min:lens.length ? Math.min.apply(null, lens) : 0, max:lens.length ? Math.max.apply(null, lens) : 0, fk:fk(sents), long:LONG};
}

/* ---------- word-level diff: LCS (longest common subsequence) on words with their trailing spaces ---------- */
function units(t){ return String(t || "").match(/\s+|[^\s]+\s*/g) || []; }
function lcsOps(a, b, key){
  key = key || function(x){ return x.replace(/\s+$/, ""); };
  var A = a.map(key), B = b.map(key), n = A.length, m = B.length, pre = 0, suf = 0, ops = [];
  while (pre < n && pre < m && A[pre] === B[pre]) pre++;
  while (suf < n - pre && suf < m - pre && A[n - 1 - suf] === B[m - 1 - suf]) suf++;
  for (var k = 0; k < pre; k++) ops.push(["=", a[k], b[k]]);
  var N = n - pre - suf, M = m - pre - suf, i, j;
  if (N && M && N * M <= 4e6){
    var W = M + 1, dp = new Uint32Array((N + 1) * W);
    for (i = N - 1; i >= 0; i--) for (j = M - 1; j >= 0; j--) dp[i * W + j] = A[pre + i] === B[pre + j] ? dp[(i + 1) * W + j + 1] + 1 : Math.max(dp[(i + 1) * W + j], dp[i * W + j + 1]);
    i = 0; j = 0;
    while (i < N && j < M){
      if (A[pre + i] === B[pre + j]){ ops.push(["=", a[pre + i], b[pre + j]]); i++; j++; }
      else if (dp[(i + 1) * W + j] >= dp[i * W + j + 1]){ ops.push(["-", a[pre + i]]); i++; }
      else { ops.push(["+", b[pre + j]]); j++; }
    }
    for (; i < N; i++) ops.push(["-", a[pre + i]]); for (; j < M; j++) ops.push(["+", b[pre + j]]);
  } else { for (i = 0; i < N; i++) ops.push(["-", a[pre + i]]); for (j = 0; j < M; j++) ops.push(["+", b[pre + j]]); }
  for (k = n - suf; k < n; k++) ops.push(["=", a[k], b[k - n + m]]);
  return ops;
}
function paraChunks(t){ t = String(t || ""); var out = [], re = /\n[ \t]*\n\s*/g, last = 0, m; while ((m = re.exec(t))){ out.push(t.slice(last, m.index + m[0].length)); last = m.index + m[0].length; } if (last < t.length) out.push(t.slice(last)); return out; }
/* diff(a, b) → [[op, text]] with op "=", "-" (only in a) or "+" (only in b). Very long texts are compared paragraph by paragraph first */
function diff(a, b){
  var ua = units(a).filter(function(x){ return /\S/.test(x); }), ub = units(b).filter(function(x){ return /\S/.test(x); });
  var ops;
  if (ua.length * ub.length <= 4e6) ops = lcsOps(ua, ub);
  else {
    var pa = paraChunks(a), pb = paraChunks(b), P = lcsOps(pa, pb, function(x){ return x.trim(); }), out = [], da = [], db = [];
    var flush = function(){ if (da.length || db.length){ out = out.concat(lcsOps(units(da.join("")).filter(function(x){ return /\S/.test(x); }), units(db.join("")).filter(function(x){ return /\S/.test(x); }))); da = []; db = []; } };
    P.forEach(function(o){ if (o[0] === "="){ flush(); units(o[2]).filter(function(x){ return /\S/.test(x); }).forEach(function(u){ out.push(["=", u, u]); }); } else if (o[0] === "-") da.push(o[1]); else db.push(o[1]); });
    flush(); ops = out;
  }
  var res = [];
  ops.forEach(function(o){ var t = o[0] === "=" ? o[2] : o[1], last = res[res.length - 1]; if (last && last[0] === o[0]) last[1] += t; else res.push([o[0], t]); });
  return res;
}

WL.T = {wordsIn:wordsIn, countWords:countWords, paragraphs:paragraphs, sentences:sentences, syllables:syllables, fk:fk, analyze:analyze, diff:diff, isPart:isPart};

/* =====================================================================
   THE LAB (the page; Node, as in the checks, stops here)
   ===================================================================== */
if (typeof document === "undefined") return;
var esc = window.ICA ? ICA.esc : function(s){ return String(s); }, md = window.ICA ? ICA.md : esc;
function $(id){ return document.getElementById(id); }
function qa(s, el){ return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
function paras(t){ return String(t || "").split(/\n\s*\n/).filter(function(x){ return x.trim(); }).map(function(x){ return "<p>" + md(x.trim()) + "</p>"; }).join(""); }
var RMQ = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;
function reduced(){ return !!(RMQ && RMQ.matches) || lst().motion === "off"; }
function fine(){ try { return matchMedia("(pointer: fine)").matches; } catch(e){ return false; } }
function lst(){ var s = ICA.load(); s.labs = s.labs || {}; var L = s.labs.write = s.labs.write || {}; L.tasks = L.tasks || {}; L.docs = L.docs || {}; return L; }
function toast(m){ if (ICA.toast) ICA.toast(m); }
function say(m){ var a = $("wl-said"); if (a){ a.textContent = ""; setTimeout(function(){ a.textContent = m; }, 30); } }
function plural(n, one, many){ return n + " " + (n === 1 ? one : (many || one + "s")); }
function fmtN(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function when(ts){ var d = new Date(ts), now = new Date(), t; try { t = d.toLocaleTimeString("en-US", {hour:"numeric", minute:"2-digit"}); } catch(e){ t = d.toTimeString().slice(0, 5); }
  if (d.toDateString() === now.toDateString()) return "Today, " + t; try { return d.toLocaleDateString("en-US", {month:"short", day:"numeric"}) + ", " + t; } catch(e){ return d.toDateString(); } }
function ago(ts){ var m = Math.round((Date.now() - ts) / 60000); if (m < 1) return "just now"; if (m < 60) return m + " min ago"; var h = Math.round(m / 60); if (h < 24) return plural(h, "hour") + " ago"; var d = Math.round(h / 24); return d < 7 ? plural(d, "day") + " ago" : when(ts); }
function readTime(w){ return w ? Math.max(1, Math.round(w / 238)) + " min" : "0 min"; }

/* ---------- storage: IndexedDB on this device, with an in-memory fallback (a private window, for example) ---------- */
var DB = {db:null, ok:false, drafts:{}, vers:[], memId:1};
function dbOpen(){
  return new Promise(function(res){
    try {
      if (!window.indexedDB){ res(false); return; }
      var r = indexedDB.open("itchick-write", 1);
      r.onupgradeneeded = function(){ var d = r.result; d.createObjectStore("drafts", {keyPath:"key"}); var v = d.createObjectStore("versions", {keyPath:"id", autoIncrement:true}); v.createIndex("key", "key"); };
      r.onsuccess = function(){ DB.db = r.result; DB.ok = true; res(true); };
      r.onerror = function(){ res(false); }; r.onblocked = function(){ res(false); };
    } catch(e){ res(false); }
  });
}
function store(name, mode){ return DB.db.transaction(name, mode).objectStore(name); }
function req(fn, dflt){ return new Promise(function(res){ try { var r = fn(); r.onsuccess = function(){ res(r.result); }; r.onerror = function(){ res(dflt); }; } catch(e){ res(dflt); } }); }
function getDraft(key){ if (!DB.ok) return Promise.resolve(DB.drafts[key] || null); return req(function(){ return store("drafts", "readonly").get(key); }, null).then(function(x){ return x || null; }); }
function putDraft(d){ if (!DB.ok){ DB.drafts[d.key] = d; return Promise.resolve(true); } return req(function(){ return store("drafts", "readwrite").put(d); }, null).then(function(x){ return x != null; }); }
function versions(key){
  if (!DB.ok) return Promise.resolve(DB.vers.filter(function(v){ return v.key === key; }).sort(function(a, b){ return a.ts - b.ts; }));
  return req(function(){ return store("versions", "readonly").index("key").getAll(key); }, []).then(function(a){ return (a || []).sort(function(x, y){ return x.ts - y.ts; }); });
}
function putVersion(v){
  if (!DB.ok){ if (!v.id) v.id = DB.memId++; var i = DB.vers.map(function(x){ return x.id; }).indexOf(v.id); if (i > -1) DB.vers[i] = v; else DB.vers.push(v); return Promise.resolve(v.id); }
  return req(function(){ return store("versions", "readwrite").put(v); }, null).then(function(id){ if (id != null) v.id = id; return id; });
}
function delVersion(id){ if (!DB.ok){ DB.vers = DB.vers.filter(function(v){ return v.id !== id; }); return Promise.resolve(); } return req(function(){ return store("versions", "readwrite").delete(id); }, null); }
/* keep the 20 latest versions of a text, plus the ★ best */
function prune(key){
  return versions(key).then(function(vs){ if (vs.length <= 20) return;
    var keep = {}; vs.slice(-20).forEach(function(v){ keep[v.id] = 1; }); vs.forEach(function(v){ if (v.best) keep[v.id] = 1; });
    return Promise.all(vs.filter(function(v){ return !keep[v.id]; }).map(function(v){ return delVersion(v.id); })); });
}

/* ---------- the tools ---------- */
var ICON = {
  draft:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4.6L15.8 4.8a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z"/><path d="M13.6 7l3.4 3.4M4 20h7"/></svg>',
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 11h11M3 16h7"/><path d="M14 18.5c1.2-1 2-1 3.2 0s2 1 3.3 0" class="wv"/></svg>',
  outline:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h3M10 5h10M7 11h3M13 11h7M7 17h3M13 17h7"/><path d="M5.5 5v12h1.5" /></svg>',
  cut:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="17" r="2.6"/><circle cx="6" cy="7" r="2.6"/><path d="M8.2 8.4L20 17M8.2 15.6L20 7"/></svg>',
  free:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 2M10 3h4M18.5 6.5l1.4-1.4"/></svg>',
  aloud:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11"/></svg>',
  compare:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="7.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="7.5" height="16" rx="1.5"/><path d="M5.5 8.5h2.5M5.5 12h2.5M16 8.5h2.5M16 12h1.5M16 15.5h2.5"/></svg>'
};
var TOOLS = {
  draft:{name:"Draft", does:"Write, with live counts, reading time and a word target."},
  check:{name:"Check", does:"Mark long sentences, passive verbs, heavy nouns, filler and repeats."},
  outline:{name:"Outline", does:"See what each paragraph does, and move paragraphs around."},
  cut:{name:"Cut 10%", does:"Make a text one tenth shorter without losing what matters."},
  free:{name:"Freewrite", tab:"Free\u00adwrite", does:"Write without stopping for a few minutes. No fixing yet."},
  aloud:{name:"Read aloud", does:"Hear your text read back, one sentence at a time."},
  compare:{name:"Versions", does:"Save versions and see what changed, word by word."}
};
var ORDER = ["draft", "check", "outline", "cut", "free", "aloud", "compare"];
var SPEECH = (function(){ try { return "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function"; } catch(e){ return false; } })();
function toolList(){ return ORDER.filter(function(k){ return k !== "aloud" || SPEECH; }); }
var KINDS = [
  ["long", "Long sentences", "Long"], ["passive", "Passive verbs (a guess)", "Passive"], ["noun", "Heavy nouns", "Heavy nouns"], ["filler", "Filler and hedges", "Filler"], ["plain", "Plain language (a guess)", "Plain"], ["repeat", "Repeated words", "Repeats"]
];
var KNAME = {}; KINDS.forEach(function(k){ KNAME[k[0]] = k[1]; });
var WHY = {
  long:"Readers hold a sentence in mind until the period. Past about 25 words, many people lose the thread, especially on a phone or in a second language. A long sentence isn’t wrong, but it should earn its length. Plain-language guides suggest an average of 15 to 20 words, with a mix of short and longer ones.",
  passive:"In a passive verb, the one who acts moves to the end or disappears: “The form was sent” (sent by whom?). Active is usually shorter and clearer: “Lee sent the form.” Passive is the right choice when the doer is unknown or doesn’t matter, or when the action is the point (“The bridge was built in 1932”). This check only looks for <i>be</i> or <i>get</i> + a past participle, so it sometimes marks an adjective too: “I am tired” is not passive.",
  noun:"A verb turned into a noun (decide → decision, use → utilization) hides the action and needs extra words around it: “make a decision about” instead of “decide”. Turning it back into a verb usually makes the sentence shorter and easier to follow. Keep the noun when it is the real topic: “The decision is final.”",
  filler:"Some words take up space without adding meaning: “in order to” means “to”, and “due to the fact that” means “because”. Hedges like “maybe” and “I think” make a request sound unsure. Cut them, or keep one where you really mean it.",
  plain:"Idioms (“a piece of cake”), phrasal verbs (“kick off”), short forms (“ASAP”), slashes (“gloves/water”) and dates written only in numbers (“05/08”) are easy for some readers and hard for others. People reading in a second language, and translation apps, often take them word for word, and 05/08 is May 8 in the US but 5 August in many other countries. This check knows only a short list, so it misses many, and it sometimes marks a phrase that is fine for your readers. You know who will read it.",
  repeat:"The same word twice in a short space can sound clumsy. But repeating a key word on purpose is good, especially in instructions: don’t switch from “password” to “passcode” and leave the reader wondering if they are different things.",
  grade:"The Flesch–Kincaid grade counts only two things: how long your sentences are and how many syllables your words have. It can’t tell whether a text is clear, correct, kind or well organized, and short words can still confuse. Use it as a rough signal. Much writing for the public aims for about grade 8 or lower."
};
var RUBRIC = ["The main point is clear in the first few lines", "Each paragraph does one job", "Sentences are mostly short and clear", "Every word earns its place", "It sounds right when read aloud"];

/* ---------- the task, from a lesson link ---------- */
var IDRE = /^[a-z0-9][a-z0-9-]{0,60}$/;
function clean(v, n){ return String(v || "").replace(/[\u0000-\u0009\u000b-\u001f<>]/g, "").trim().slice(0, n); }
function place(v){ v = clean(v, 40).replace(/\s+/g, " "); return /^Unit \d+ · Lesson \d+$/.test(v) ? v : ""; }
function startText(id){ var t = (window.WLAB_TEXTS || []).filter(function(x){ return x.id === id; })[0]; return t || null; }
function hashObj(){ var h = location.hash.replace(/^#/, ""), o = {}; h.split("&").forEach(function(kv){ var i = kv.indexOf("="); if (i < 1) return; try { o[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, " ")); } catch(e){} }); return o; }
function parseHash(){
  var o = hashObj(), tool = TOOLS[o.tool] && (o.tool !== "aloud" || SPEECH) ? o.tool : "", start = o.s && IDRE.test(o.s) && startText(o.s) ? o.s : "", doc = o.d === "fw" ? "fw" : "";
  var w = /^(\d{1,4})\D(\d{1,4})$/.exec(o.w || ""), words = w ? [Math.min(+w[1], +w[2]), Math.max(+w[1], +w[2])] : null, sec = /^\d{1,4}$/.test(o.sec || "") ? clamp(+o.sec, 30, 1800) : 0;
  if (!o.task || !IDRE.test(o.task) || o.task === "free") return {task:null, tool:tool, start:start, doc:doc, words:words, sec:sec, home:!tool && !start && !doc};
  var cmp = o.c && IDRE.test(o.c) ? o.c : /-after$/.test(o.task) ? o.task.replace(/-after$/, "") : "";
  return {task:{id:o.task, prompt:clean(o.p, 1200), rubric:o.r ? o.r.split("\n").map(function(x){ return clean(x, 160); }).filter(Boolean).slice(0, 10) : null, title:clean(o.t, 120), text:clean(o.x, 3000), textLabel:clean(o.xl, 40),
    compare:cmp !== o.task ? cmp : "", where:place(o.ul), ltitle:clean(o.lt, 120).replace(/\s+/g, " "), cwhere:place(o.cw), words:words, sec:sec, start:start}, tool:tool || (start && startText(start).tool) || "draft", start:start, doc:"", words:words, sec:sec};
}
/* a poem: a starting text with "poem" in its id, or a task whose title names a poem. Its line target comes from the brief
   ("6 to 14 lines", "write 5 lines"). Lines: the non-empty lines, not headings (a stanza break is an empty line, so it doesn't count) */
var POEMRE = /\b(?:poems?|poetry|haiku|sonnets?|ghazals?|pantuns?|free verse)\b/i;
function poemInfo(task, start){
  if (!/poem/.test(start || "") && !(task && POEMRE.test(task.title || ""))) return null;
  var src = task ? [task.prompt, task.text].concat(task.rubric || []).join("\n").replace(/\*\*/g, "") : "";
  var m = /\b(\d{1,2})\s*(?:to|–|-)\s*(\d{1,2})\s+lines\b/i.exec(src), one = m ? null : /\b(?:write|of|has)\s+(\d{1,2})\s+lines\b/i.exec(src);
  return m ? {min:Math.min(+m[1], +m[2]), max:Math.max(+m[1], +m[2])} : one ? {min:+one[1], max:+one[1]} : {min:0, max:0};
}
function poemLines(t){ return String(t || "").split("\n").filter(function(l){ return l.trim() && !/^\s*#{1,6}\s/.test(l); }).length; }
function linesText(n, P){ return "Lines: " + n + (P && P.max ? " of " + (P.min === P.max ? P.max : P.min + "–" + P.max) : ""); }
WL.poemInfo = poemInfo; WL.poemLines = poemLines;
function docKey(H){ return H.task ? H.task.id : "free" + (H.start ? "|s:" + H.start : H.doc === "fw" ? "|fw" : ""); }
function docTitle(){ if (TASK) return TASK.title || "Writing task"; if (START) return startText(START).name; return DOCF === "fw" ? "Freewriting" : "My draft"; }

var POEM = null, TASK = null, TOOL = "draft", START = "", DOCF = "", KEY = "", DOC = null, A = null, app = null, bar = null, ED = null, GEN = 0;
var VIEW = {show:{long:1, passive:1, noun:1, filler:1, plain:1, repeat:1}, flash:null, read:null, note:null};

/* =====================================================================
   RENDER: the landing page, or the studio (task header, the sheet and one tool)
   ===================================================================== */
function render(){
  var H = parseHash(), L = lst();
  stopAll();
  if (H.home) return renderHome();
  TASK = H.task; START = H.start; DOCF = H.doc;
  var key = docKey(H);
  var tool = H.tool || (L.lastTool && TOOLS[L.lastTool] && L.lastTool !== "free" ? L.lastTool : "draft");
  if (key === KEY && ED && $("wl-sheet")){ setTool(tool, true); return Promise.resolve(); }
  TOOL = tool; KEY = key; POEM = poemInfo(TASK, START);
  if (TASK) remember(L);
  return mount();
}
function remember(L){
  var tk = L.tasks[TASK.id] = L.tasks[TASK.id] || {}, h = location.hash.replace(/^#/, "");
  tk.t = TASK.title || tk.t || ""; if (TASK.where) tk.ul = TASK.where; if (TASK.ltitle) tk.lt = TASK.ltitle;
  tk.seen = Date.now(); if (h.length <= 6000) tk.h = h; else delete tk.h;
  Object.keys(L.tasks).filter(function(k){ return L.tasks[k] && L.tasks[k].h; }).sort(function(a, b){ return (L.tasks[b].seen || 0) - (L.tasks[a].seen || 0); }).slice(40).forEach(function(k){ delete L.tasks[k].h; });
  ICA.save(true);
}
function lessonOf(id){ var m = String(id).match(/^([a-z]+\d*u\d+-l\d+)/); return m ? m[1] : ""; }
function cmpWhere(c){ var m = String(c).match(/^[a-z]+\d*u(\d+)-l(\d+)/); return m ? "Unit " + m[1] + ", lesson " + m[2] : "an earlier task"; }
function taskWhere(k, tk){ return tk.ul ? tk.ul + (tk.lt && tk.lt !== tk.t ? ": " + tk.lt : "") : cmpWhere(k); }
function taskHref(k, tk){ if (tk.h) return "write.html#" + tk.h; var l = lessonOf(k); return l ? "../quests/index.html#" + l : ""; }

function hero(){
  /* a sentence with an editor's marks: the lab in one line */
  return '<p class="wlh-proof" aria-label="An edited sentence: “In order to save time, it is important to note that the office will be closing at noon” becomes “To save time, the office closes at noon.”">' +
    '<span aria-hidden="true"><del>In order to</del><ins>To</ins> save time, <del>it is important to note that</del> the office <del>will be closing</del><ins>closes</ins> at noon.</span></p>';
}
function renderHome(){
  KEY = ""; ED = null; A = null; DOC = null; GEN++;
  document.title = "Writing Lab · IT CHICK Academy"; bar.querySelector(".title").textContent = "Writing Lab";
  var L = lst(), tasks = Object.keys(L.tasks).filter(function(k){ var t = L.tasks[k]; return t && (t.seen || t.last); }).map(function(k){ var t = L.tasks[k]; return {k:k, t:t, ts:Math.max(t.last || 0, t.seen || 0)}; }).sort(function(a, b){ return b.ts - a.ts; });
  var recent = tasks.filter(function(x){ return x.t.last; }).map(function(x){ return {href:taskHref(x.k, x.t), title:x.t.t || "Writing task", m:taskWhere(x.k, x.t), ts:x.t.last, words:x.t.words}; });
  Object.keys(L.docs).forEach(function(k){ var d = L.docs[k]; if (d && d.last) recent.push({href:"write.html#" + d.h, title:d.t || "My draft", m:"Free writing", ts:d.last, words:d.words}); });
  recent.sort(function(a, b){ return b.ts - a.ts; });
  var cont = recent[0] && recent[0].href ? '<a class="wlh-cont" href="' + esc(recent[0].href) + '"><span class="tx"><span class="k">Continue where you left off</span><b>' + esc(recent[0].title) + '</b><span class="m">' + esc(recent[0].m + " · " + (recent[0].words != null ? plural(recent[0].words, "word") + " · " : "") + ago(recent[0].ts)) + '</span></span><span class="go" aria-hidden="true">›</span></a>' : '';
  var tools = toolList().map(function(k){ return '<a class="wlh-tool" href="#tool=' + k + (k === "free" ? "&d=fw" : "") + '" data-k="' + k + '"><span class="ic">' + ICON[k] + '</span><b>' + esc(TOOLS[k].name) + '</b><span>' + esc(TOOLS[k].does) + '</span></a>'; }).join("");
  var TX = window.WLAB_TEXTS || [], SHOWT = 4;
  var texts = TX.map(function(t, i){ return '<li' + (i >= SHOWT ? ' class="more" hidden' : '') + '><a href="#tool=' + t.tool + '&s=' + t.id + '"><b>' + esc(t.name) + '</b><span>' + esc(t.about) + '</span><span class="tl">' + esc(TOOLS[t.tool].name) + '</span></a></li>'; }).join("");
  var SHOW = 4, rows = tasks.map(function(x, i){ var href = taskHref(x.k, x.t);
    return '<li' + (i >= SHOW ? ' class="more" hidden' : '') + '>' + (href ? '<a href="' + esc(href) + '">' : '<span class="na">') + '<b>' + esc(x.t.t || "Writing task") + '</b><span>' + esc(taskWhere(x.k, x.t)) + '</span><span class="tl">' + esc(ago(x.ts)) + '</span>' + (href ? '</a>' : '</span>') + '</li>'; }).join("");
  app.innerHTML = '<div class="wl wlh">' +
    '<a class="small wl-back" href="index.html">‹ All labs</a>' +
    '<header class="wlh-hero"><h1>Writing Lab</h1><p>A quiet page for drafting, checking and revising. One tool at a time, and your writing stays on this device.</p>' + hero() + '</header>' +
    cont +
    '<section aria-labelledby="wlh-t"><h2 id="wlh-t">Tools</h2><div class="wlh-tools">' + tools + '</div></section>' +
    '<section aria-labelledby="wlh-x"><h2 id="wlh-x">Texts to revise</h2><p class="small muted">Practice on these. Each opens with the tool that suits it, and your changes are saved.</p><ul class="wlh-list" id="wlh-texts">' + texts + '</ul>' +
      (TX.length > SHOWT ? '<button type="button" class="btn small wlh-more" data-more="wlh-texts" aria-expanded="false" data-n="' + TX.length + '">Show all ' + TX.length + ' texts</button>' : '') + '</section>' +
    '<section aria-labelledby="wlh-l"><h2 id="wlh-l">Lesson tasks</h2>' +
      (rows ? '<p class="small muted">Writing tasks you opened from a lesson on this device, newest first.</p><ul class="wlh-list" id="wlh-tasks">' + rows + '</ul>' + (tasks.length > SHOW ? '<button type="button" class="btn small wlh-more" data-more="wlh-tasks" aria-expanded="false" data-n="' + tasks.length + '">Show all ' + tasks.length + ' tasks</button>' : '')
        : '<p class="small muted wlh-none">When a Writing Craft lesson asks you to write something here, its task appears in this list, so you can come back to it any time.</p>') + '</section>' +
    '<p class="small muted wl-priv">Your writing stays on this device. Nothing is uploaded or checked by a person or an AI: every check is a simple rule that runs in this page.</p>' +
  '</div>';
  qa(".wlh-more").forEach(function(b){ b.onclick = function(){ var open = b.getAttribute("aria-expanded") !== "true", n = b.getAttribute("data-n"), what = b.getAttribute("data-more") === "wlh-texts" ? " texts" : " tasks";
    qa("#" + b.getAttribute("data-more") + " li.more").forEach(function(li){ li.hidden = !open; }); b.setAttribute("aria-expanded", String(open)); b.textContent = open ? "Show fewer" : "Show all " + n + what; }; });
  window.scrollTo(0, 0);
  WL.ready = true;
  return Promise.resolve();
}

/* the studio shell: header, task, tool tabs, the sheet, the tool panel */
function tabHref(k){ var o = hashObj(); o.tool = k; if (!TASK){ delete o.task; if (DOCF) o.d = DOCF; } return "#" + Object.keys(o).map(function(x){ return x + "=" + encodeURIComponent(o[x]); }).join("&"); }
function mount(){
  var L = lst();
  document.title = docTitle() + " · Writing Lab · IT CHICK Academy"; bar.querySelector(".title").textContent = "Writing Lab";
  var tabs = toolList().map(function(k){ return '<a class="wl-tab" role="tab" href="' + esc(tabHref(k)) + '" data-tool="' + k + '" id="wl-tab-' + k + '" aria-controls="wl-panel"><span class="ic">' + ICON[k] + '</span><span class="nm">' + esc(TOOLS[k].tab || TOOLS[k].name) + '</span></a>'; }).join("");
  app.innerHTML = '<div class="wl wls">' +
    '<div class="wl-top">' + backLinks() + '<span class="sr-only" id="wl-said" role="status" aria-live="polite"></span></div>' +
    '<header class="wl-head"><h1 id="wl-h1">' + esc(docTitle()) + '</h1>' + (TASK && TASK.where ? '<p class="small muted">' + esc(TASK.where + (TASK.ltitle && TASK.ltitle !== TASK.title ? ": " + TASK.ltitle : "")) + '</p>' : START ? '<p class="small muted">' + esc(startText(START).about) + '</p>' : '') + '</header>' +
    '<div class="wl-grid">' +
      '<div class="wl-main">' + (TASK && TASK.compare ? '<div class="wl-bab" id="wl-bab"><button type="button" class="btn wl-babtn" id="wl-babtn" aria-controls="wl-panel"><span aria-hidden="true">⇄</span> Before and after</button><span class="small muted" id="wl-babm">Your draft from ' + esc(TASK.cwhere || cmpWhere(TASK.compare)) + ' beside this one</span></div>' : '') + (TASK ? taskPanel() : '') +
        '<section class="wl-sheet" id="wl-sheet" aria-label="Your text">' +
          '<div class="wl-sbar" id="wl-sbar"><span class="wl-counts"><span class="wl-count" id="wl-count">0 words</span>' + (POEM ? '<span class="wl-count wl-lcount" id="wl-lcount">' + esc(linesText(0, POEM)) + '</span>' : '') + '</span><span class="wl-mode" id="wl-mode"></span><span class="wl-saves"><span class="wl-status" id="wl-status" title="Your text saves automatically on this device as you type"></span><button type="button" class="wl-vbtn" id="wl-vbtn" title="Keep a named copy you can compare later (Ctrl+S)">☆ Save a version</button></span></div>' +
          '<div class="wl-meter" id="wl-meter" hidden><i id="wl-meteri"></i><b id="wl-meterb" hidden></b></div>' +
          '<div class="wl-cue" id="wl-cue" hidden></div>' +
          '<div class="wl-fill" id="wl-fill" hidden></div>' +
          '<div class="wl-scroll" id="wl-scroll"><div class="wl-page" id="wl-page"><div class="wl-gut" id="wl-gut"></div>' +
            '<div class="wl-text" id="wl-text"><div class="wl-backd" id="wl-back" aria-hidden="true"></div>' +
            '<textarea id="wl-ed" class="wl-ed" spellcheck="true" autocapitalize="sentences" aria-label="Your text" aria-describedby="wl-count' + (POEM ? ' wl-lcount' : '') + '"></textarea></div></div></div>' +
          '<div class="wl-note" id="wl-note" hidden></div>' +
        '</section>' +
      '</div>' +
      '<aside class="wl-side"><nav class="wl-tabs" role="tablist" aria-label="Tools">' + tabs + '</nav><section class="wl-panel" id="wl-panel" role="tabpanel" tabindex="-1"></section></aside>' +
    '</div>' +
    '<p class="small muted wl-priv">Your writing stays on this device: it is saved in this browser, never uploaded. The checks are simple rules that run in this page; they don’t check grammar. ' +
      '<label class="wl-mot"><input type="checkbox" id="wl-motion"' + (L.motion === "off" ? ' checked' : '') + '> Turn off animations in the lab</label></p>' +
  '</div>';
  ED = $("wl-ed");
  bindShell();
  window.scrollTo(0, 0);
  return load();
}
/* the way back: to the lesson that opened this task (history.back when the lesson is the page we came from), and to the lab's home */
var ENTRY_LEN = 0;
function placeOf(id){ var m = String(id || "").match(/^[a-z]+\d*u(\d+)-l(\d+)/); return m ? "Unit " + m[1] + " · Lesson " + m[2] : ""; }
function fromLesson(){ try { var r = document.referrer; if (!r) return false; var a = document.createElement("a"); a.href = r; return a.host === location.host && /\/quests\//.test(a.pathname); } catch(e){ return false; } }
function backInfo(){
  var same = fromLesson(), lid = TASK ? lessonOf(TASK.id) : "", place = TASK ? (TASK.where || placeOf(TASK.id)) : "", from = "";
  if (!lid && !same) return null;
  try { from = sessionStorage.getItem("itchick-lab-from") || ""; } catch(e){}
  var href = lid ? "../quests/index.html#" + lid : from || "../quests/index.html";
  if (from && lid && from.indexOf("#" + lid) > -1) href = from;
  return {label:"← Back to " + (place || "the lesson"), href:href, same:same};
}
function backLinks(){
  var b = backInfo();
  return '<nav class="wl-crumbs" aria-label="Back">' + (b ? '<a class="wl-lesson" id="wl-lesson" href="' + esc(b.href) + '">' + esc(b.label) + '</a>' : '') + '<a class="small wl-back" href="write.html">' + (b ? 'Writing Lab home' : '‹ Writing Lab') + '</a></nav>';
}
/* a task with no starting text whose brief quotes the text to rewrite: the longest “…” passage of 25 words or more */
function briefQuote(){
  if (!TASK || !TASK.text) return ""; var m, best = "", re = /\u201c([\s\S]+?)\u201d(?=\s*(?:\n|$))/g;
  while ((m = re.exec(TASK.text))) if (m[1].length > best.length) best = m[1];
  return countWords(best) >= 25 ? best.replace(/\*\*/g, "").trim() : "";
}
WL.briefQuote = briefQuote;
function taskPanel(){
  var rub = TASK.rubric && TASK.rubric.length ? TASK.rubric : RUBRIC, L = lst(), tk = L.tasks[TASK.id] || {}, open = !tk.fold;
  var pv = String(TASK.prompt || TASK.text || "").replace(/\*\*|`|\[\[[^|\]]*\|?|\]\]/g, "").replace(/\s+/g, " ").trim();
  return '<details class="wl-task" id="wl-task"' + (open ? ' open' : '') + '><summary><span class="t">Your task</span><span class="s" id="wl-tsum">' + (TASK.words ? esc(TASK.words[0] + "–" + TASK.words[1] + " words") : '') + '</span>' + (pv ? '<span class="pv">' + esc(pv) + '</span>' : '') + '</summary><div class="wl-tbody">' +
    (TASK.prompt ? '<div class="wl-prompt">' + paras(TASK.prompt) + '</div>' : '') +
    (TASK.text ? '<div class="wl-brief" role="region" aria-label="' + esc(TASK.textLabel || "Your brief") + '"><h2>' + esc(TASK.textLabel || "Your brief") + '</h2>' + paras(TASK.text) + '</div>' : '') +
    (TASK.words && !/\blength\b|\d+ (?:to|and) \d+ words/i.test(TASK.text + " " + TASK.prompt) ? '<p class="small"><b>Length:</b> ' + TASK.words[0] + " to " + TASK.words[1] + ' words. The bar above your text fills as you write.</p>' : '') +
    '<div class="wl-rubw"><h2>Check it yourself</h2><p class="small muted">Read your text again and mark each point that is true. Your marks are saved.</p><ul class="wl-rub" id="wl-rub">' + rub.map(function(r, i){ return '<li><label><input type="checkbox" data-rub="' + i + '"><span>' + md(r) + '</span></label></li>'; }).join("") + '</ul></div>' +
    '<p class="small muted wl-savenote">Your text is saved automatically as you type. Tap <b>☆ Save a version</b> (above your text) to keep a copy you can compare later.</p>' +
    '<button type="button" class="btn small wl-togo" id="wl-togo">Go to your text ↓</button>' +
  '</div></details>';
}
function bindShell(){
  qa(".wl-tab").forEach(function(a){ a.onclick = function(e){ e.preventDefault(); setTool(a.getAttribute("data-tool")); }; });
  var bb = $("wl-babtn"); if (bb) bb.onclick = function(){ showBA(); };
  $("wl-vbtn").onclick = function(){ askVersion(this); };
  var lk = $("wl-lesson"); if (lk) lk.onclick = function(e){ var b = backInfo(); if (b && b.same && history.length <= ENTRY_LEN){ e.preventDefault(); saveNow(); history.back(); } else saveNow(); };
  try { var tb = bar.querySelector(".labback"); if (tb && lk) tb.parentNode.removeChild(tb); } catch(x){}
  var tg = $("wl-togo"); if (tg) tg.onclick = function(){ var sh = $("wl-sheet"); sh.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"}); try { ED.focus({preventScroll:true}); } catch(x){} };
  var td = $("wl-task"); if (td) td.addEventListener("toggle", function(){ var tk = lst().tasks[TASK.id]; if (tk){ tk.fold = !td.open; ICA.save(true); } });
  $("wl-motion").onchange = function(){ lst().motion = this.checked ? "off" : ""; ICA.save(); document.documentElement.classList.toggle("wl-still", this.checked); };
  document.documentElement.classList.toggle("wl-still", lst().motion === "off");
  if (TASK){
    var L = lst(), tk = L.tasks[TASK.id] = L.tasks[TASK.id] || {}, rub = TASK.rubric && TASK.rubric.length ? TASK.rubric : RUBRIC, k = rub.join("|");
    if (tk.rubKey !== k){ tk.rubKey = k; tk.rubric = []; }
    qa("[data-rub]").forEach(function(c){ var i = +c.getAttribute("data-rub"); c.checked = !!tk.rubric[i]; c.onchange = function(){ tk.rubric[i] = c.checked; ICA.save(); }; });
  }
  ED.addEventListener("input", onInput);
  ED.addEventListener("keydown", onKey);
  ["click", "keyup", "select"].forEach(function(ev){ ED.addEventListener(ev, onCaret); });
  window.addEventListener("resize", resizeSoon);
  try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ if (ED) paint(); }); } catch(e){}
}
var rzT = 0; function resizeSoon(){ clearTimeout(rzT); rzT = setTimeout(function(){ if (ED){ paint(); } }, 120); }

/* ---------- loading and saving the text ---------- */
function load(){
  var g = ++GEN;
  return getDraft(KEY).then(function(d){
    if (g !== GEN) return;
    var st = START ? startText(START) : null;
    DOC = d && typeof d.text === "string" ? d : {key:KEY, task:TASK ? TASK.id : "free", text:st ? st.text : "", sums:{}, ts:0};
    if (!DOC.sums) DOC.sums = {};
    if (st && !DOC.start){ DOC.start = START; DOC.startWords = countWords(st.text); }
    if (DOC.start && TOOL === "cut" && !DOC.base) DOC.base = DOC.startWords || countWords(DOC.text);
    ED.value = DOC.text; READ.caret = 0;
    status(d ? "Saved ✓" : DB.ok ? "Saves automatically" : "Can’t save in this browser: your text lasts until you close the page", d && DB.ok ? "ok" : DB.ok ? "" : "bad");
    fillRow();
    analyzeNow(); setTool(TOOL, true);
    if (TASK && TASK.compare) loadBefore();
    WL.ready = true;
  });
}
var saveT = 0;
function status(t, cls){ var s = $("wl-status"); if (s){ s.textContent = t; s.className = "wl-status" + (cls ? " " + cls : ""); } if (t !== "Saving…" && t !== "Saved ✓") say(t); }
function saveSoon(){ clearTimeout(saveT); var s = $("wl-status"); if (s){ s.textContent = "Saving…"; s.className = "wl-status"; } saveT = setTimeout(saveNow, 600); }
function saveNow(){
  clearTimeout(saveT); saveT = 0; if (!DOC || !ED) return Promise.resolve();
  DOC.text = ED.value; DOC.ts = Date.now();
  return putDraft(JSON.parse(JSON.stringify(DOC))).then(function(ok){
    var s = $("wl-status"); if (s){ s.textContent = !DB.ok ? "Can’t save in this browser: your text lasts until you close the page" : ok ? "Saved ✓" : "Couldn’t save: this device’s storage may be full"; s.className = "wl-status " + (ok && DB.ok ? "ok" : "bad"); }
    var L = lst(), w = A ? A.words : countWords(DOC.text);
    if (TASK){ var tk = L.tasks[TASK.id] = L.tasks[TASK.id] || {}; tk.last = Date.now(); tk.n = (tk.n || 0) + 1; tk.words = w; }
    else { L.docs[KEY] = {t:docTitle(), last:Date.now(), words:w, h:"tool=" + TOOL + (START ? "&s=" + START : DOCF ? "&d=" + DOCF : "")}; L.lastTool = TOOL; }
    ICA.save(true);
  });
}
WL.saveNow = saveNow;
window.addEventListener("pagehide", function(){ if (saveT) saveNow(); });
document.addEventListener("visibilitychange", function(){ if (document.hidden && saveT) saveNow(); });

/* ---------- typing ---------- */
var anaRaf = 0, panelT = 0;
function onInput(){
  if (DOC) DOC.text = ED.value;
  if (READ.on) readStop();
  if (FW.on){ FW.last = Date.now(); FW.nudged = false; }
  VIEW.flash = null;
  fillRow();
  if (!anaRaf) anaRaf = requestAnimationFrame(function(){ anaRaf = 0; analyzeNow(); });
  saveSoon();
}
function onKey(e){
  if ((e.ctrlKey || e.metaKey) && (e.key === "s" || e.key === "S")){ e.preventDefault(); askVersion(ED); return; }
  if (e.key === "Escape" && !$("wl-note").hidden){ hideNote(); return; }
  if (FW.on && (e.key === "Backspace" || e.key === "Delete")) fwBack();
}
function analyzeNow(){
  if (!ED) return;
  A = analyze(ED.value, {long:lst().long || 25});
  paint(); counts();
  clearTimeout(panelT); panelT = setTimeout(function(){ if (PANEL[TOOL] && PANEL[TOOL].update) PANEL[TOOL].update(); }, 220);
}
WL.analyze = function(){ analyzeNow(); return A; };

/* the count line above the sheet, and the meter (word target, cut challenge or freewrite clock) */
function counts(){
  var c = $("wl-count"); if (!c || !A) return;
  var t = plural(A.words, "word"), W = TASK && TASK.words;
  if (W) t += A.words < W[0] ? " · " + (W[0] - A.words) + " to go" : A.words > W[1] ? " · " + (A.words - W[1]) + " over" : " · in range";
  c.textContent = t;
  var lc = $("wl-lcount"); if (lc && POEM){ var n = poemLines(A.text); lc.textContent = linesText(n, POEM); lc.className = "wl-count wl-lcount" + (POEM.max && n >= POEM.min && n <= POEM.max ? " in" : ""); }
  meter();
}
function meter(){
  var m = $("wl-meter"), i = $("wl-meteri"), b = $("wl-meterb"), md2 = $("wl-mode"); if (!m || !A) return;
  var W = TASK && TASK.words, mode = "", pct = -1, cls = "";
  if (FW.on){ var left = Math.max(0, FW.end - Date.now()); pct = 100 - left / (FW.dur * 1000) * 100; mode = fmtClock(left) + " left"; cls = "fw"; }
  else if (TOOL === "cut" && DOC && DOC.base){ var tg = cutTarget(DOC.base), cut = DOC.base - A.words; pct = clamp(cut / Math.max(1, DOC.base - tg) * 100, 0, 100); mode = A.words <= tg ? "✓ Cut by " + Math.round(cut / DOC.base * 100) + "%" : (A.words - tg) + " more to cut"; cls = A.words <= tg ? "done" : "cut"; }
  else if (READ.on){ mode = "Reading aloud…"; }
  else if (W){ pct = clamp(A.words / W[1] * 100, 0, 100); cls = A.words < W[0] ? "under" : A.words > W[1] ? "over" : "done"; b.style.left = (W[0] / W[1] * 100) + "%"; }
  md2.textContent = mode;
  m.hidden = pct < 0; m.className = "wl-meter " + cls; b.hidden = !(W && !FW.on && !(TOOL === "cut" && DOC && DOC.base));
  if (pct >= 0) i.style.width = pct + "%";
  if (W && !FW.on){ m.setAttribute("role", "img"); m.setAttribute("aria-label", "Word target " + W[0] + " to " + W[1] + ": you have " + A.words); } else { m.removeAttribute("role"); m.removeAttribute("aria-label"); }
}
function fmtClock(ms){ var s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }

/* ---------- the sheet: the marks behind the text, the margin, the note under the text ---------- */
function markRanges(){
  var R = [];
  if (TOOL === "check" && A && checkReady(A)) A.issues.forEach(function(x, i){ if (VIEW.show[x.kind]) R.push({s:x.s, e:x.e, c:"m-" + x.kind, i:i}); });
  if (TOOL === "check" && A && checkReady(A)) A.issues.forEach(function(x){ if (x.kind === "repeat" && VIEW.show.repeat) R.push({s:x.prev.s, e:x.prev.e, c:"m-rep0"}); });
  if (VIEW.read) R.push({s:VIEW.read.s, e:VIEW.read.e, c:"m-read", id:"wl-read"});
  if (VIEW.flash) R.push({s:VIEW.flash.s, e:VIEW.flash.e, c:"m-flash", id:"wl-flash"});
  return R;
}
function paint(){
  var back = $("wl-back"); if (!back || !ED) return;
  var t = ED.value, R = markRanges(), cuts = [0, t.length];
  R.forEach(function(r){ r.s = clamp(r.s, 0, t.length); r.e = clamp(r.e, 0, t.length); cuts.push(r.s, r.e); });
  cuts = cuts.filter(function(v, i, a){ return a.indexOf(v) === i; }).sort(function(a, b){ return a - b; });
  var html = "", ids = {};
  for (var k = 0; k < cuts.length - 1; k++){
    var s = cuts[k], e = cuts[k + 1], seg = esc(t.slice(s, e)); if (s === e) continue;
    var on = R.filter(function(r){ return r.s <= s && r.e >= e && r.e > r.s; });
    if (!on.length){ html += seg; continue; }
    var cls = on.map(function(r){ return r.c; }).join(" "), idr = on.filter(function(r){ return r.id && !ids[r.id]; })[0], iss = on.filter(function(r){ return r.i != null && !(r.c === "m-long" && r.s < s); }).map(function(r){ return r.i; });
    if (idr) ids[idr.id] = 1;
    html += '<span class="' + cls + '"' + (idr ? ' id="' + idr.id + '"' : '') + (iss.length ? ' data-i="' + iss.join(" ") + '"' : '') + '>' + seg + '</span>';
  }
  back.innerHTML = html + "​\n​";
  ED.style.height = Math.max(back.offsetHeight, 0) + "px";
  gutter();
}
/* the margin: an editor's mark beside each line with findings (Check), paragraph numbers (Outline), or the line being read */
function gutter(){
  var g = $("wl-gut"), tx = $("wl-text"); if (!g || !tx) return;
  var top0 = tx.getBoundingClientRect().top, out = "";
  if (TOOL === "check" && A){
    var groups = [];
    qa("#wl-back [data-i]").forEach(function(el){
      var r = el.getClientRects()[0]; if (!r) return; var y = r.top - top0, ids = el.getAttribute("data-i").split(" ").map(Number);
      var last = groups[groups.length - 1];
      if (last && y - last.y < 30) ids.forEach(function(i){ if (last.ids.indexOf(i) < 0) last.ids.push(i); }); else groups.push({y:y, ids:ids.slice()});
    });
    out = groups.map(function(gr){ var kinds = {}; gr.ids.forEach(function(i){ kinds[A.issues[i].kind] = 1; });
      return '<button type="button" class="wl-mk" style="top:' + Math.round(gr.y) + 'px" data-ids="' + gr.ids.join(" ") + '" tabindex="-1" aria-hidden="true">' + Object.keys(kinds).map(function(k){ return '<i class="k-' + k + '"></i>'; }).join("") + '</button>'; }).join("");
  } else if (TOOL === "outline" && A){
    var back = $("wl-back"), n = 0;
    A.paras.forEach(function(p){ var y = caretY(p.s); if (y == null) return; out += '<span class="wl-pn" style="top:' + Math.round(y) + 'px" aria-hidden="true">' + (p.h ? "#" : "¶" + (++n)) + '</span>'; });
    void back;
  } else if (VIEW.read){
    var el = $("wl-read"); if (el){ var r = el.getClientRects()[0]; if (r) out = '<span class="wl-pn rd" style="top:' + Math.round(r.top - top0) + 'px" aria-hidden="true">▶</span>'; }
  }
  g.innerHTML = out;
  qa(".wl-mk", g).forEach(function(b){ b.onclick = function(){ showNote(b.getAttribute("data-ids").split(" ").map(Number)); }; });
}
/* the top of the line holding character i, in the text box */
function caretY(i){
  var back = $("wl-back"), tx = $("wl-text"); if (!back) return null;
  var walker = document.createTreeWalker(back, NodeFilter.SHOW_TEXT, null, false), n, pos = 0;
  while ((n = walker.nextNode())){ var len = n.nodeValue.length; if (pos + len > i){ try { var rg = document.createRange(); rg.setStart(n, i - pos); rg.setEnd(n, Math.min(len, i - pos + 1)); var r = rg.getClientRects()[0]; return r ? r.top - tx.getBoundingClientRect().top : null; } catch(e){ return null; } } pos += len; }
  return null;
}
/* the note under the sheet: what a mark means, with a "Why?" */
function issueLine(x){
  var q = A.text.slice(x.s, x.e), qs = q.length > 70 ? q.slice(0, 66) + "…" : q;
  if (x.kind === "long") return {h:"Long sentence: " + x.n + " words", q:qs, fix:"Try splitting it where the idea changes, often at “and”, “but”, “which” or “because”."};
  if (x.kind === "passive") return {h:"Passive — fine when the actor is unknown or unimportant", q:q, fix:"Who does it? If that matters to the reader, try saying it first."};
  if (x.kind === "noun") return {h:"Heavy noun (a guess)", q:q, fix:"Try the verb: " + x.verb + ". Keep the noun if it is the usual name for the thing (“the renewal form”)."};
  if (x.kind === "filler" && /^just$/i.test(q)) return {h:"Filler? (a guess)", q:q, fix:"Cut it if it adds nothing. Keep it when it means “only” or “a moment ago”, or when it makes a request sound easy (“just ask”)."};
  if (x.kind === "filler") return {h:x.swap ? "Wordy" : "Filler? (a guess)", q:q, fix:x.swap ? "Try “" + x.swap + "”." : "Read the sentence without it. Keep it if it changes the meaning."};
  if (x.kind === "plain"){
    if (x.sub === "date") return {h:"Date that can be misread", q:q, fix:"Numbers only can mean two dates (May 8 or 5 August). Write the month as a word: May 8."};
    if (x.sub === "slash") return {h:"Slash", q:q, fix:"A slash can mean “and” or “or”. Say which one."};
    if (x.sub === "time") return {h:"Unclear time", q:q, fix:"Give the exact time, with a.m. or p.m."};
    if (x.sub === "abbr") return {h:"Short form (a guess)", q:q, fix:"Not every reader knows it. Try “" + x.swap + "”."};
    return {h:"Idiom or phrasal verb (a guess)", q:q, fix:"A translation app may read it word for word. Try “" + x.swap + "”, unless your readers know it well."};
  }
  return {h:"Repeated word — fine if it links ideas", q:q, fix:"“" + x.prev.w + "” is also " + x.gap + " words earlier. Keep it if it is the key word; otherwise try another word or a pronoun."};
}
function showNote(ids, keepFocus){
  var n = $("wl-note"); if (!n || !A) return;
  ids = ids.filter(function(i){ return A.issues[i]; }); if (!ids.length){ hideNote(); return; }
  VIEW.note = ids;
  n.innerHTML = ids.slice(0, 4).map(function(i){ var x = A.issues[i], l = issueLine(x);
    return '<div class="wl-ni k-' + x.kind + '"><p><b>' + esc(l.h) + '</b> <q>' + esc(l.q) + '</q></p><p>' + esc(l.fix) + ' <button type="button" class="wl-why" data-why="' + x.kind + '" aria-expanded="false">Why?</button></p><p class="wl-whyt" hidden>' + WHY[x.kind] + '</p></div>'; }).join("") +
    '<button type="button" class="wl-nx" aria-label="Close this note">×</button>';
  n.hidden = false;
  bindWhy(n);
  n.querySelector(".wl-nx").onclick = function(){ hideNote(); try { ED.focus({preventScroll:true}); } catch(e){} };
  say(ids.map(function(i){ var l = issueLine(A.issues[i]); return l.h + ": " + l.q + ". " + l.fix; }).join(" "));
  void keepFocus;
}
function hideNote(){ var n = $("wl-note"); if (n){ n.hidden = true; n.innerHTML = ""; } VIEW.note = null; }
function bindWhy(root){ qa(".wl-why", root).forEach(function(b){ b.onclick = function(){ var t = b.parentNode.nextElementSibling, open = t.hidden; t.hidden = !open; b.setAttribute("aria-expanded", String(open)); }; }); }
function onCaret(){
  READ.caret = ED.selectionStart;
  if (TOOL !== "check" || !A || !checkReady(A)) return;
  var p = ED.selectionStart, hits = []; A.issues.forEach(function(x, i){ if (VIEW.show[x.kind] && p >= x.s && p <= x.e && x.kind !== "long") hits.push(i); });
  if (!hits.length) A.issues.forEach(function(x, i){ if (VIEW.show[x.kind] && x.kind === "long" && p >= x.s && p <= x.e) hits.push(i); });
  if (hits.length){ if (!VIEW.note || VIEW.note.join() !== hits.join()) showNote(hits); } else if (VIEW.note) hideNote();
}
/* jump to a place in the text: scroll the sheet to it and flash it (on a computer, also select it) */
function jumpTo(s, e, sel){
  VIEW.flash = {s:s, e:e}; paint();
  var el = $("wl-flash"), sc = $("wl-scroll"), sh = $("wl-sheet");
  if (el && sc){ var r = el.getBoundingClientRect(), sr = sc.getBoundingClientRect(); if (sc.scrollHeight > sc.clientHeight + 2) sc.scrollTop = clamp(sc.scrollTop + r.top - sr.top - 56, 0, sc.scrollHeight); }
  if (sh){ var b = sh.getBoundingClientRect(); if (b.top < 0 || b.top > window.innerHeight * 0.5) sh.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"}); }
  if (sel !== false && fine()){ try { ED.focus({preventScroll:true}); ED.setSelectionRange(s, e); } catch(x){} }
  clearTimeout(jumpTo.t); jumpTo.t = setTimeout(function(){ VIEW.flash = null; paint(); }, 1800);
}
WL.jumpTo = jumpTo;
WL.caretClientY = function(i){ var y = caretY(i), tx = $("wl-text"); return y == null || !tx ? null : y + tx.getBoundingClientRect().top; };

/* ---------- switching tools ---------- */
function setTool(k, quiet){
  if (!TOOLS[k] || (k === "aloud" && !SPEECH)) k = "draft";
  if (PANEL[TOOL] && PANEL[TOOL].leave) PANEL[TOOL].leave(k);
  TOOL = k; hideNote();
  qa(".wl-tab").forEach(function(a){ var on = a.getAttribute("data-tool") === k; a.setAttribute("aria-selected", String(on)); a.setAttribute("tabindex", on ? "0" : "-1"); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  var h = tabHref(k); try { if (location.hash !== h) history.replaceState(null, "", h); } catch(e){}
  if (!TASK){ var L = lst(); if (k !== "free") L.lastTool = k; ICA.save(true); }
  var sh = $("wl-sheet"); if (sh) sh.setAttribute("data-tool", k);
  var p = $("wl-panel"); p.setAttribute("aria-labelledby", "wl-tab-" + k); p.innerHTML = ""; p.className = "wl-panel p-" + k;
  if (k === "cut" && DOC && DOC.start && !DOC.base){ DOC.base = DOC.startWords || A.words; saveSoon(); }
  cue();
  PANEL[k].mount(p); paint(); counts();
  var tab = $("wl-tab-" + k); if (tab && tab.scrollIntoView && !quiet){ try { tab.scrollIntoView({block:"nearest", inline:"nearest"}); } catch(e){} }
  WL.tool = k;
}
WL.setTool = setTool;
function focusPanel(){ var p = $("wl-panel"); if (!p) return; var b = p.getBoundingClientRect(); if (b.top > window.innerHeight - 80 || b.top < 0) p.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"}); try { p.focus({preventScroll:true}); } catch(e){} }
/* tabs: arrow keys move between tools */
document.addEventListener("keydown", function(e){
  var t = e.target; if (!t || !t.classList || !t.classList.contains("wl-tab")) return;
  var list = qa(".wl-tab"), i = list.indexOf(t), j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : -2;
  if (j === -2) return; e.preventDefault(); j = (j + list.length) % list.length; list[j].focus(); setTool(list[j].getAttribute("data-tool"));
});
/* the line under the sheet bar: the freewriting prompt */
function cue(){ var c = $("wl-cue"); if (!c) return; if (TOOL === "free"){ c.innerHTML = '<span>Prompt</span> ' + esc(fwPrompt()); c.hidden = false; } else { c.hidden = true; c.innerHTML = ""; } }
function stopAll(){ if (FW.on) fwStop(true); if (READ.on) readStop(); }

/* =====================================================================
   THE PANELS
   ===================================================================== */
var PANEL = {};

/* ---------- Draft: counts, word target, export ---------- */
PANEL.draft = {
  mount:function(p){
    p.innerHTML = '<h2 class="wl-ph">Draft</h2><p class="small muted wl-pd">' + esc(TOOLS.draft.does) + ' Start a heading with # to see it in the Outline.</p>' +
      '<dl class="wl-stats" id="wl-stats"></dl>' +
      '<div class="wl-before" id="wl-dbefore" hidden></div>' +
      '<details class="wl-tips wl-lines" id="wl-lines"' + (TASK && /\btitles?\b|headlines?|headings?|subject lines?|alt text/i.test((TASK.title || "") + " " + (TASK.prompt || "")) ? ' open' : '') + '><summary>Characters per line</summary><p class="small muted">For titles, headings and subject lines: each short line with its length. Over 65 characters, a title is often cut off in search results and on phones.</p><ul class="wl-lnl" id="wl-lnl"></ul></details>' +
      '<div class="wl-acts"><button type="button" class="btn small" id="wl-bring">Bring in a draft</button><button type="button" class="btn small" id="wl-copy">Copy all</button><button type="button" class="btn small" id="wl-dl">Download .txt</button></div>' +
      (TASK ? '' : '<details class="wl-tips"><summary>Before you send it</summary><ul class="wl-rub plain">' + RUBRIC.map(function(r){ return '<li>' + esc(r) + '</li>'; }).join("") + '</ul></details>');
    $("wl-bring").onclick = bringPicker; $("wl-copy").onclick = copyAll; $("wl-dl").onclick = download;
    this.update();
  },
  update:function(){
    var s = $("wl-stats"); if (!s || !A) return;
    var rows = [["Words", fmtN(A.words)], ["Characters", fmtN(A.chars)], ["Sentences", A.nsent], ["Paragraphs", A.npara], ["Reading time", readTime(A.words)], ["Average sentence", A.nsent ? Math.round(A.avg) + " words" : "–"]];
    s.innerHTML = rows.map(function(r){ return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join("");
    var ll = $("wl-lnl");
    if (ll){ var lines = A.text.split("\n").map(function(l){ return l.replace(/^#{1,6}\s+/, "").trim(); }).filter(function(l){ return l && l.length <= 120; }).slice(0, 20);
      ll.innerHTML = lines.length ? lines.map(function(l){ var n = l.length; return '<li' + (n > 65 ? ' class="over"' : '') + '><span class="t">' + esc(l) + '</span><b>' + n + (n > 65 ? ' · long for a title' : '') + '</b></li>'; }).join("") : '<li class="small muted">Short lines (120 characters or fewer) appear here, one per line.</li>'; }
    var b = $("wl-dbefore"); if (b && BEFORE.text != null){ b.hidden = false; b.innerHTML = '<p class="small">Your earlier draft had <b>' + plural(countWords(BEFORE.text), "word") + '</b>. Now: <b>' + plural(A.words, "word") + '</b>. <a href="' + esc(tabHref("compare")) + '" id="wl-dbgo">Before and after</a></p>'; $("wl-dbgo").onclick = function(e){ e.preventDefault(); showBA(); }; }
  }
};

/* ---------- Check ---------- */
/* Check runs on any draft with one full sentence or five words. A short draft gets the checks that work on a few words
   (long sentences, passive, heavy nouns, filler, plain language, repeats); the reading level and the sentence mix wait for more text */
var CHECK_MIN = 5, GRADE_MIN = 30, MIX_MIN = 3;
function checkReady(a){ return !!a && (a.words >= CHECK_MIN || /[A-Za-z0-9\u00C0-\u024F]["'\u2019\u201d)]*[.!?]/.test(a.text)); }
function checkShort(a){
  if (!a || !a.words || !checkReady(a)) return "";
  var off = []; if (a.words < GRADE_MIN) off.push("the reading level needs " + GRADE_MIN + " words"); if (a.nsent < MIX_MIN) off.push("the sentence mix needs " + MIX_MIN + " sentences");
  return off.length ? "Some checks need a longer draft, so they\u2019re off for now: " + off.join(", and ") + "." : "";
}
WL.checkReady = checkReady; WL.checkShort = checkShort;
PANEL.check = {
  mount:function(p){
    var L = lst();
    p.innerHTML = '<h2 class="wl-ph">Check</h2><p class="small muted wl-pd">Simple rules mark places to look again. They are guesses, not a grammar check: you decide what to change. Tap a mark in the margin, or put the cursor in a marked word, to see why.</p>' +
      '<p class="small wl-short" id="wl-short" hidden></p>' +
      '<div class="wl-kinds" role="group" aria-label="Show these marks" id="wl-kinds"></div>' +
      '<section class="wl-chart" aria-labelledby="wl-chh"><div class="wl-chhead"><h3 id="wl-chh">Sentence lengths</h3><div class="wl-step" role="group" aria-label="What counts as long"><span class="small">Long at</span><button type="button" class="btn small" id="wl-lm" aria-label="Fewer words">−</button><b id="wl-lv" aria-live="polite">' + (L.long || 25) + '</b><button type="button" class="btn small" id="wl-lp" aria-label="More words">+</button><span class="small">words</span></div></div>' +
        '<div class="wl-bars" id="wl-bars" role="toolbar" aria-label="One bar per sentence. Use the arrow keys, and Enter to jump to a sentence."></div><p class="small wl-var" id="wl-var"></p></section>' +
      '<section class="wl-grade" id="wl-grade"></section>' +
      '<div class="wl-finds" id="wl-finds"></div>';
    function step(d){ var L2 = lst(); L2.long = clamp((L2.long || 25) + d, 10, 60); ICA.save(true); $("wl-lv").textContent = L2.long; analyzeNow(); }
    $("wl-lm").onclick = function(){ step(-1); }; $("wl-lp").onclick = function(){ step(1); };
    this.update();
  },
  update:function(){
    if (!$("wl-kinds") || !A) return;
    var sh = $("wl-short"), why = checkShort(A), ready = checkReady(A); sh.hidden = !why; sh.textContent = why;
    $("wl-kinds").innerHTML = KINDS.map(function(k){ return '<button type="button" class="wl-kind k-' + k[0] + '" data-kind="' + k[0] + '" aria-pressed="' + (VIEW.show[k[0]] ? "true" : "false") + '"><i aria-hidden="true"></i>' + esc(k[2]) + ' <b>' + (ready ? A.count[k[0]] : 0) + '</b></button>'; }).join("");
    qa("[data-kind]").forEach(function(b){ b.onclick = function(){ var k = b.getAttribute("data-kind"); VIEW.show[k] = !VIEW.show[k]; b.setAttribute("aria-pressed", String(!!VIEW.show[k])); paint(); PANEL.check.finds(); }; });
    this.chart(); this.grade(); this.finds();
  },
  chart:function(){
    var box = $("wl-bars"), S = A.sents.filter(function(s){ return !s.head; }), max = Math.max(A.long + 5, A.max), L = A.long;
    if (!S.length){ box.innerHTML = '<p class="small muted">Write a few sentences to see their lengths.</p>'; $("wl-var").textContent = ""; return; }
    box.innerHTML = '<span class="wl-lline" style="bottom:' + (L / max * 100) + '%" aria-hidden="true"></span>' + S.map(function(s, i){ return '<button type="button" class="wl-bar' + (s.n >= L ? " long" : "") + '" tabindex="' + (i ? -1 : 0) + '" data-s="' + s.s + '" data-e="' + s.e + '" aria-label="Sentence ' + (i + 1) + ': ' + s.n + ' words' + (s.n >= L ? ", long" : "") + '" title="Sentence ' + (i + 1) + ': ' + s.n + ' words"><i style="height:' + Math.max(4, s.n / max * 100) + '%"></i></button>'; }).join("");
    var bars = qa(".wl-bar", box);
    bars.forEach(function(b, i){
      b.onclick = function(){ jumpTo(+b.getAttribute("data-s"), +b.getAttribute("data-e")); };
      b.onkeydown = function(e){ var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? bars.length - 1 : -1; if (j < 0 || j >= bars.length) return; e.preventDefault(); b.tabIndex = -1; bars[j].tabIndex = 0; bars[j].focus(); };
    });
    var v = $("wl-var"), avg = Math.round(A.avg), longN = A.count.long;
    var note = S.length < MIX_MIN ? "Average: " + avg + " words." : A.sd < 3.5 ? "Most sentences are about the same length (" + A.min + "–" + A.max + " words). A short sentence now and then gives the reader a rest and makes a point land." : "Your sentences run from " + A.min + " to " + A.max + " words (average " + avg + ")." + (avg <= 20 ? " That mix keeps the reading lively." : "");
    if (avg > 20) note += " The average is above 20 words: try splitting the longest ones.";
    v.textContent = note + (longN ? " " + plural(longN, "sentence is", "sentences are") + " " + L + " words or more." : "");
  },
  grade:function(){
    var g = $("wl-grade"), f = A.fk;
    g.innerHTML = '<h3>Reading level</h3>' + (f && f.words >= 30 ? '<p class="wl-gv"><b>Grade ' + Math.max(0, f.grade).toFixed(1) + '</b> <span class="small muted">Flesch–Kincaid estimate, from ' + f.sents + ' sentences and ' + f.words + ' words</span></p>' : '<p class="small muted">Write at least 30 words for an estimate.</p>') +
      '<p class="small">It counts sentence length and syllables only, so it can’t tell whether your writing is clear. <button type="button" class="wl-why" aria-expanded="false">Why?</button></p><p class="small wl-whyt" hidden>' + WHY.grade + '</p>';
    bindWhy(g);
  },
  finds:function(){
    var box = $("wl-finds"); if (!box) return;
    var html = KINDS.map(function(k){ var list = A.issues.map(function(x, i){ return [x, i]; }).filter(function(p){ return p[0].kind === k[0]; });
      if (!list.length || !VIEW.show[k[0]]) return "";
      return '<section class="wl-fg k-' + k[0] + '"><h3><i aria-hidden="true"></i>' + esc(k[1]) + ' <span class="n">' + list.length + '</span> <button type="button" class="wl-why" aria-expanded="false">Why?</button></h3><p class="small wl-whyt" hidden>' + WHY[k[0]] + '</p><ul>' +
        list.slice(0, 30).map(function(p){ var l = issueLine(p[0]); return '<li><button type="button" class="wl-find" data-i="' + p[1] + '"><q>' + esc(l.q) + '</q><span>' + esc(l.fix) + '</span></button></li>'; }).join("") + (list.length > 30 ? '<li class="small muted">…and ' + (list.length - 30) + ' more.</li>' : '') + '</ul></section>'; }).join("");
    if (A.words && !checkReady(A)) html = '<p class="small muted">Write one full sentence, or five words or more, and the checks start.</p>';
    box.innerHTML = html || (A.words ? '<p class="wl-clean">Nothing marked. Read it aloud once more, and trust your ear.</p>' : '<p class="small muted">Write or paste some text, and the marks appear as you type.</p>');
    bindWhy(box);
    qa(".wl-find", box).forEach(function(b){ b.onclick = function(){ var i = +b.getAttribute("data-i"), x = A.issues[i]; jumpTo(x.s, x.e); showNote([i]); }; });
  },
  leave:function(){ hideNote(); }
};

/* ---------- Outline: a reverse outline, the heading map, and moving paragraphs ---------- */
function fp(t){ return String(t).replace(/\s+/g, " ").trim().toLowerCase().slice(0, 60); }
PANEL.outline = {
  mount:function(p){
    p.innerHTML = '<h2 class="wl-ph">Outline</h2><p class="small muted wl-pd">Each paragraph, with its first sentence. Say in a few words what each one does; if two do the same job, join them. Drag ⠿ or use the arrows to move a paragraph.</p>' +
      '<nav class="wl-hmap" id="wl-hmap" aria-label="Headings" hidden></nav><ol class="wl-out" id="wl-out"></ol>';
    this.update();
  },
  update:function(){
    var ol = $("wl-out"); if (!ol || !A) return;
    if (ol.contains(document.activeElement) && document.activeElement.tagName === "INPUT") return;
    if (ol.querySelector(".drag")) return;
    var heads = A.paras.filter(function(p){ return p.h; }), hm = $("wl-hmap");
    hm.hidden = !heads.length;
    hm.innerHTML = '<h3>Headings</h3><ul>' + heads.map(function(p){ return '<li class="h' + p.h + '"><button type="button" data-s="' + p.s + '" data-e="' + (p.s + p.text.split("\n")[0].length) + '">' + esc(p.text.split("\n")[0].replace(/^#+\s*/, "")) + '</button></li>'; }).join("") + '</ul>';
    qa("button", hm).forEach(function(b){ b.onclick = function(){ jumpTo(+b.getAttribute("data-s"), +b.getAttribute("data-e")); }; });
    if (!A.paras.length){ ol.innerHTML = '<li class="small muted wl-empty">Your paragraphs appear here. Leave an empty line between paragraphs.</li>'; return; }
    var n = 0, N = A.paras.length;
    ol.innerHTML = A.paras.map(function(p, i){
      var first = A.sents.filter(function(s){ return s.s >= p.s && s.e <= p.e; })[0], ft = p.h ? p.text.split("\n")[0].replace(/^#+\s*/, "") : first ? first.text : p.text, w = countWords(p.text), sum = DOC.sums[fp(p.text)] || "";
      if (ft.length > 160) ft = ft.slice(0, 156) + "…";
      return '<li class="wl-op' + (p.h ? " head" : "") + '" data-i="' + i + '"><div class="wl-ophead"><button type="button" class="wl-grip" aria-label="Drag to move ' + (p.h ? "this heading" : "paragraph " + (n + 1)) + '" title="Drag to move">⠿</button><span class="wl-opn">' + (p.h ? "Heading" : "¶" + (++n)) + '</span><span class="wl-opw">' + plural(w, "word") + '</span>' +
        '<button type="button" class="btn small wl-mv" data-mv="-1" aria-label="Move up"' + (i ? '' : ' disabled') + '>↑</button><button type="button" class="btn small wl-mv" data-mv="1" aria-label="Move down"' + (i < N - 1 ? '' : ' disabled') + '>↓</button></div>' +
        '<button type="button" class="wl-opt" data-s="' + p.s + '" data-e="' + p.e + '">' + esc(ft) + '</button>' +
        (p.h ? '' : '<label class="wl-sum"><span class="sr-only">What paragraph ' + n + ' does</span><input type="text" maxlength="90" placeholder="What does this paragraph do?" value="' + esc(sum) + '" data-fp="' + esc(fp(p.text)) + '"></label>') + '</li>';
    }).join("");
    qa(".wl-opt", ol).forEach(function(b){ b.onclick = function(){ jumpTo(+b.getAttribute("data-s"), +b.getAttribute("data-e"), false); }; });
    qa(".wl-mv", ol).forEach(function(b){ b.onclick = function(){ var li = b.closest(".wl-op"), i = +li.getAttribute("data-i"), d = +b.getAttribute("data-mv"); moveParas(i, i + d, b.getAttribute("data-mv")); }; });
    qa(".wl-sum input", ol).forEach(function(inp){ inp.oninput = function(){ var k = inp.getAttribute("data-fp"); if (inp.value.trim()) DOC.sums[k] = inp.value.slice(0, 90); else delete DOC.sums[k]; saveSoon(); }; });
    qa(".wl-grip", ol).forEach(function(g){ dragPara(g, ol); });
  }
};
/* rebuild the text with paragraph i moved to position j (paragraphs joined by one empty line) */
function moveParas(i, j, focusDir){
  var P = A.paras; if (j < 0 || j >= P.length || i === j) return;
  var parts = P.map(function(p){ return p.text; }), lead = A.text.slice(0, P[0].s), tail = A.text.slice(P[P.length - 1].e);
  var x = parts.splice(i, 1)[0]; parts.splice(j, 0, x);
  ED.value = lead + parts.join("\n\n") + tail; onInput(); analyzeNow(); PANEL.outline.update();
  var label = P[i].h ? "Heading" : "Paragraph"; say(label + " moved to position " + (j + 1) + " of " + P.length + ".");
  var li = qa(".wl-op")[j]; if (li){ var b = focusDir ? li.querySelector('[data-mv="' + focusDir + '"]') : li.querySelector(".wl-grip"); if (b && b.disabled) b = li.querySelector(".wl-mv:not([disabled])"); if (b) b.focus(); li.classList.add("moved"); setTimeout(function(){ li.classList.remove("moved"); }, 900); }
}
WL.moveParas = function(i, j){ moveParas(i, j); };
function dragPara(g, ol){
  var st = null;
  g.addEventListener("pointerdown", function(e){
    if (e.button > 0) return; e.preventDefault();
    var li = g.closest(".wl-op"), items = qa(".wl-op", ol), r = li.getBoundingClientRect();
    st = {li:li, i:+li.getAttribute("data-i"), y0:e.clientY, mids:items.map(function(x){ var b = x.getBoundingClientRect(); return b.top + b.height / 2; }), h:r.height, to:+li.getAttribute("data-i")};
    try { g.setPointerCapture(e.pointerId); } catch(x){} li.classList.add("drag");
  });
  g.addEventListener("pointermove", function(e){
    if (!st) return; var dy = e.clientY - st.y0; st.li.style.transform = "translateY(" + dy + "px)";
    var y = st.mids[st.i] + dy, to = 0; st.mids.forEach(function(m, k){ if (k !== st.i && y > m) to = k + (k < st.i ? 1 : 0); }); if (y > st.mids[st.i] && to < st.i) to = st.i;
    var t2 = st.i; st.mids.forEach(function(m, k){ if (k < st.i && y < m && t2 === st.i) t2 = k; if (k > st.i && y > m) t2 = k; }); st.to = t2;
    qa(".wl-op", ol).forEach(function(x, k){ x.classList.toggle("gap-b", k === st.to && st.to > st.i); x.classList.toggle("gap-a", k === st.to && st.to < st.i); });
    void to;
  });
  function end(){ if (!st) return; var s = st; st = null; s.li.style.transform = ""; s.li.classList.remove("drag"); qa(".wl-op", ol).forEach(function(x){ x.classList.remove("gap-a", "gap-b"); }); if (s.to !== s.i) moveParas(s.i, s.to); }
  g.addEventListener("pointerup", end); g.addEventListener("pointercancel", end);
}

/* ---------- Cut 10% ---------- */
function cutTarget(base){ return base - Math.ceil(base * 0.1); }
PANEL.cut = {
  mount:function(p){
    p.innerHTML = '<h2 class="wl-ph">Cut 10%</h2><p class="small muted wl-pd">Make the text one tenth shorter and keep everything the reader needs. Most first drafts can lose that much and get better.</p><div id="wl-cutb"></div>';
    this.done = DOC && DOC.base && A.words <= cutTarget(DOC.base);
    this.update();
  },
  update:function(){
    var b = $("wl-cutb"); if (!b || !A) return;
    if (!DOC.base){
      b.innerHTML = '<p>Your text has <b>' + plural(A.words, "word") + '</b>. The challenge counts from here: the target will be <b>' + cutTarget(A.words) + ' words or fewer</b>.</p><div class="wl-acts"><button type="button" class="btn primary" id="wl-cstart"' + (A.words < 20 ? ' disabled' : '') + '>Start the challenge</button></div>' + (A.words < 20 ? '<p class="small muted">Write or paste at least 20 words first.</p>' : '');
      var s = $("wl-cstart"); if (s) s.onclick = function(){ DOC.base = A.words; saveSoon(); PANEL.cut.done = false; PANEL.cut.update(); counts(); say("Challenge started: from " + DOC.base + " words to " + cutTarget(DOC.base) + "."); };
      return;
    }
    var base = DOC.base, tg = cutTarget(base), cut = base - A.words, left = A.words - tg, ok = left <= 0, pct = Math.round(cut / base * 100);
    var look = [["filler", "filler and wordy phrases"], ["noun", "heavy nouns"], ["passive", "passive verbs"], ["long", "long sentences"]].filter(function(k){ return A.count[k[0]]; });
    b.innerHTML = '<div class="wl-cutnum" aria-live="polite"><div><span>Start</span><b>' + base + '</b></div><div><span>Now</span><b>' + A.words + '</b></div><div><span>Target</span><b>' + tg + '</b></div></div>' +
      '<div class="wl-cutbar' + (ok ? " ok" : "") + '" role="progressbar" aria-label="Words cut" aria-valuemin="0" aria-valuemax="' + (base - tg) + '" aria-valuenow="' + clamp(cut, 0, base - tg) + '"><i style="width:' + clamp(cut / Math.max(1, base - tg) * 100, 0, 100) + '%"></i></div>' +
      (ok ? '<div class="wl-stamp" id="wl-stamp"><b>Cut by ' + pct + '%</b><span>' + plural(cut, "word") + ' gone, and the point is still there. Read it once more: does every sentence still make sense?</span></div>'
          : '<p>' + (cut > 0 ? plural(cut, "word") + " cut so far. " : "") + '<b>' + plural(left, "more word") + '</b> to go.</p>') +
      (look.length && !ok ? '<p class="small">Good places to look: ' + look.map(function(k){ return A.count[k[0]] + " " + k[1]; }).join(", ") + '. <button type="button" class="wl-link" id="wl-cmark">Mark them</button></p>' : '') +
      (cut !== 0 ? '<div class="wl-acts"><button type="button" class="btn small" id="wl-creset">Start again from ' + A.words + ' words</button></div>' : '');
    var mk = $("wl-cmark"); if (mk) mk.onclick = function(){ setTool("check"); focusPanel(); };
    if ($("wl-creset")) $("wl-creset").onclick = function(){ DOC.base = A.words; PANEL.cut.done = false; saveSoon(); PANEL.cut.update(); counts(); say("Challenge restarted from " + A.words + " words."); };
    if (ok && !this.done){ this.done = true; say("Target reached: you cut " + cut + " words, " + pct + " percent."); var st = $("wl-stamp"); if (st && !reduced()) st.classList.add("pop"); }
    if (!ok) this.done = false;
  }
};

/* ---------- Freewrite ---------- */
var FW = {on:false, end:0, dur:300, t:0, last:0, backs:0, told:false, w0:0, nudged:false, n:0};
var NUDGE = ["Keep going: write the next thing you notice.", "Stuck? Write “what I mean is…” and carry on.", "Don’t stop to fix anything. Just keep the words coming.", "Describe one small detail.", "Write the question you are trying to answer."];
function fwPrompt(){ if (TASK && TASK.prompt) return TASK.prompt.replace(/\*\*/g, ""); var P = window.WLAB_PROMPTS || ["Write about anything you see right now."], L = lst(); if (L.pi == null || L.pi >= P.length) L.pi = Math.floor(Math.random() * P.length); return P[L.pi]; }
PANEL.free = {
  mount:function(p){
    var L = lst(), mins = [1, 3, 5, 10], cur = (TASK && TASK.sec) || L.fwSec || 300;
    var opts = mins.map(function(m){ return m * 60; }); if (opts.indexOf(cur) < 0) opts.push(cur); opts.sort(function(a, b){ return a - b; });
    p.innerHTML = '<h2 class="wl-ph">Freewrite</h2><p class="small muted wl-pd">Set a timer and write without stopping. Don’t fix spelling, don’t go back, don’t judge. You can use Backspace, but try not to: rough is the point.</p>' +
      (TASK && TASK.prompt ? '' : '<div class="wl-fwp"><p class="small">Your prompt is at the top of the page. Start anywhere: it is only a way in.</p><button type="button" class="btn small" id="wl-fwnext">Another prompt</button></div>') +
      '<div class="wl-seg" role="group" aria-label="How long" id="wl-fwlen">' + opts.map(function(s){ return '<button type="button" data-sec="' + s + '" aria-pressed="' + (s === cur ? "true" : "false") + '">' + (s % 60 ? Math.round(s / 6) / 10 : s / 60) + ' min</button>'; }).join("") + '</div>' +
      '<div class="wl-acts"><button type="button" class="btn primary" id="wl-fwgo">' + (FW.on ? "Stop" : "Start writing") + '</button></div><div id="wl-fwres" aria-live="polite"></div>';
    var nx = $("wl-fwnext"); if (nx) nx.onclick = function(){ var P = window.WLAB_PROMPTS || [], L2 = lst(); L2.pi = ((L2.pi || 0) + 1 + Math.floor(Math.random() * (P.length - 1))) % P.length; ICA.save(true); cue(); };
    qa("#wl-fwlen button").forEach(function(b){ b.onclick = function(){ if (FW.on) return; L.fwSec = +b.getAttribute("data-sec"); ICA.save(true); qa("#wl-fwlen button").forEach(function(x){ x.setAttribute("aria-pressed", String(x === b)); }); }; });
    $("wl-fwgo").onclick = function(){ if (FW.on) fwStop(); else fwStart(+(document.querySelector('#wl-fwlen [aria-pressed="true"]') || {getAttribute:function(){ return 300; }}).getAttribute("data-sec")); };
    ED.placeholder = "Start here, and keep going until the time is up.";
  },
  leave:function(k){ ED.placeholder = ""; if (FW.on && k !== "free") fwStop(); }
};
function fwStart(sec){
  FW.on = true; FW.dur = sec; fillRow(); FW.end = Date.now() + sec * 1000; FW.last = Date.now(); FW.backs = 0; FW.told = false; FW.w0 = A ? A.words : 0; FW.nudged = false;
  var g = $("wl-fwgo"); if (g){ g.textContent = "Stop"; g.classList.remove("primary"); }
  var r = $("wl-fwres"); if (r) r.innerHTML = "";
  $("wl-sheet").classList.add("fwon");
  if (ED.value && !/\n\s*$/.test(ED.value)) { ED.value += "\n\n"; onInput(); }
  try { ED.focus({preventScroll:true}); var n = ED.value.length; ED.setSelectionRange(n, n); } catch(e){}
  $("wl-sheet").scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"});
  say("Timer started: " + Math.round(sec / 60) + " minutes. Write without stopping.");
  clearInterval(FW.t); FW.t = setInterval(fwTick, 250); fwTick();
}
function fwTick(){
  if (!FW.on) return;
  var left = FW.end - Date.now();
  if (left <= 0){ fwStop(); return; }
  meter();
  if (Date.now() - FW.last > 10000 && !FW.nudged){ FW.nudged = true; var m = $("wl-mode"); fwCue(NUDGE[FW.n++ % NUDGE.length]); void m; }
}
function fwCue(t){ var c = $("wl-cue"); if (!c) return; c.innerHTML = '<span>Keep going</span> ' + esc(t); c.hidden = false; c.classList.add("nudge"); setTimeout(function(){ if (c.classList.contains("nudge")){ c.classList.remove("nudge"); cue(); } }, 6000); }
function fwBack(){ FW.backs++; if (FW.backs >= 4 && !FW.told){ FW.told = true; fwCue("Try not to fix things yet. Leave the mistake and keep moving; you can edit later."); } }
function fwStop(silent){
  if (!FW.on) return; FW.on = false; clearInterval(FW.t);
  var sh = $("wl-sheet"); if (sh) sh.classList.remove("fwon");
  var done = FW.end - Date.now() <= 300, secs = Math.max(1, Math.round((FW.dur * 1000 - Math.max(0, FW.end - Date.now())) / 1000)), took = secs < 60 ? plural(secs, "second") : "about " + plural(Math.round(secs / 60), "minute"), wrote = Math.max(0, (A ? countWords(ED.value) : 0) - FW.w0);
  meter(); cue();
  if (silent) return;
  var g = $("wl-fwgo"); if (g){ g.textContent = "Start again"; g.classList.add("primary"); }
  var r = $("wl-fwres"), msg = (done ? "Time’s up. " : "Stopped. ") + "You wrote " + plural(wrote, "word") + " in " + took + ".";
  if (r) r.innerHTML = '<div class="wl-fwdone"><b>' + esc(msg) + '</b><p class="small">Saved as a version. Next, read it through and mark one idea worth keeping with [*]. Then try Check or Outline on it.</p></div>';
  say(msg);
  if (wrote > 0) saveVersion(null, "Freewrite, " + plural(Math.round(FW.dur / 60) || 1, "minute"));
}
WL.fw = FW; WL.fwStart = fwStart; WL.fwStop = fwStop;

/* ---------- Read aloud ---------- */
var READ = {on:false, i:0, list:null, paused:false};
function voices(){ try { var v = speechSynthesis.getVoices() || []; return v.filter(function(x){ return /^en/i.test(x.lang); }).concat(v.filter(function(x){ return !/^en/i.test(x.lang); })); } catch(e){ return []; } }
PANEL.aloud = {
  mount:function(p){
    var L = lst();
    p.innerHTML = '<h2 class="wl-ph">Read aloud</h2><p class="small muted wl-pd">Your ear catches what your eye skips: missing words, clumsy rhythm, sentences that run out of breath. Listen and follow the highlight.</p>' +
      '<div class="wl-acts"><button type="button" class="btn primary" id="wl-rplay">▶ Play</button><button type="button" class="btn small" id="wl-rstop" disabled>■ Stop</button></div>' +
      '<label class="wl-fld"><span>Speed <b id="wl-rrv">' + (L.rate || 1).toFixed(1) + '×</b></span><input type="range" id="wl-rrate" min="0.6" max="1.4" step="0.1" value="' + (L.rate || 1) + '"></label>' +
      '<label class="wl-fld"><span>Voice</span><select id="wl-rvoice"><option value="">Your device’s default voice</option></select></label>' +
      '<p class="small muted">It starts at the cursor if you put it in the text, or at the top. Typing stops the reading. Voices come from your device, so they sound different on each one.</p>';
    function fill(){ var s = $("wl-rvoice"); if (!s) return; var v = voices(), cur = lst().voice || ""; s.innerHTML = '<option value="">Your device’s default voice</option>' + v.map(function(x){ return '<option value="' + esc(x.voiceURI) + '"' + (x.voiceURI === cur ? " selected" : "") + '>' + esc(x.name + " (" + x.lang + ")") + '</option>'; }).join(""); }
    fill(); try { speechSynthesis.onvoiceschanged = fill; } catch(e){}
    $("wl-rvoice").onchange = function(){ lst().voice = this.value; ICA.save(true); };
    $("wl-rrate").oninput = function(){ lst().rate = +this.value; $("wl-rrv").textContent = (+this.value).toFixed(1) + "×"; ICA.save(true); };
    $("wl-rplay").onclick = function(){ if (READ.on && !READ.paused) readPause(); else readPlay(); };
    $("wl-rstop").onclick = readStop;
    this.btns();
  },
  btns:function(){ var p = $("wl-rplay"), s = $("wl-rstop"); if (!p) return; p.textContent = READ.on && !READ.paused ? "❚❚ Pause" : READ.paused ? "▶ Resume" : "▶ Play"; s.disabled = !READ.on && !READ.paused; },
  leave:function(){ readStop(); }
};
function readPlay(){
  try {
    if (READ.paused && READ.list){ READ.paused = false; READ.on = true; speakOne(); PANEL.aloud.btns(); return; }
    A = analyze(ED.value, {long:lst().long || 25});
    READ.list = A.sents.slice(); if (!READ.list.length){ toast("Write something first, then press Play."); return; }
    var c = document.activeElement === ED ? ED.selectionStart : READ.caret || 0, i = 0;
    READ.list.forEach(function(s, k){ if (c > 0 && s.s <= c) i = k; });
    READ.i = i; READ.on = true; READ.paused = false; speakOne(); PANEL.aloud.btns(); meter();
  } catch(e){ readStop(); toast("Your browser couldn’t read the text aloud."); }
}
function speakOne(){
  try {
    speechSynthesis.cancel();
    if (!READ.on || READ.i >= READ.list.length){ readStop(); say("Finished reading."); return; }
    var s = READ.list[READ.i], u = new SpeechSynthesisUtterance(s.text.replace(/^#+\s*/, "")), L = lst(), vs = voices(), v = vs.filter(function(x){ return x.voiceURI === L.voice; })[0];
    if (v){ u.voice = v; u.lang = v.lang; } else u.lang = "en-US";
    u.rate = L.rate || 1;
    var me = READ.gen = (READ.gen || 0) + 1;
    u.onend = function(){ if (READ.gen !== me || !READ.on || READ.paused) return; READ.i++; speakOne(); };
    u.onerror = function(){ if (READ.gen !== me) return; if (READ.on && !READ.paused){ READ.i++; speakOne(); } };
    VIEW.read = {s:s.s, e:s.e}; paint();
    var el = $("wl-read"), sc = $("wl-scroll"); if (el && sc){ var r = el.getBoundingClientRect(), sr = sc.getBoundingClientRect(); if (r.top < sr.top + 8 || r.bottom > sr.bottom - 8) sc.scrollTop = clamp(sc.scrollTop + r.top - sr.top - 60, 0, sc.scrollHeight); }
    speechSynthesis.speak(u);
  } catch(e){ readStop(); }
}
function readPause(){ READ.paused = true; READ.gen++; try { speechSynthesis.cancel(); } catch(e){} PANEL.aloud.btns(); }
function readStop(){ READ.on = false; READ.paused = false; READ.list = null; READ.gen = (READ.gen || 0) + 1; try { if (SPEECH) speechSynthesis.cancel(); } catch(e){} VIEW.read = null; if (ED) paint(); if (PANEL.aloud.btns) PANEL.aloud.btns(); meter(); }
WL.read = READ;

/* ---------- Versions and compare ---------- */
var BEFORE = {text:null, ts:0, kind:"", tried:false};
/* the starting task's latest text: its working draft (always the newest), or its newest saved version */
function loadBefore(){
  BEFORE = {text:null, ts:0, kind:"", tried:false};
  if (!TASK || !TASK.compare) return Promise.resolve();
  var c = TASK.compare;
  return getDraft(c).then(function(d){
    if (d && typeof d.text === "string" && d.text.trim()){ BEFORE = {text:d.text, ts:d.ts, kind:"draft", tried:true}; return; }
    return versions(c).then(function(vs){ var v = vs[vs.length - 1]; BEFORE = v ? {text:v.text, ts:v.ts, kind:"version", tried:true} : {text:null, tried:true}; });
  }).then(function(){ babMeta(); if (PANEL[TOOL] && PANEL[TOOL].update) PANEL[TOOL].update(); });
}
WL.loadBefore = loadBefore;
var VERS = [], CMP = {a:"", b:"now", view:"inline", auto:true, key:""};
/* a version's name: the learner's own, or "Version 3 · Dec 12" (older versions saved without a name or number get one from their place in the list) */
function vday(ts){ try { return new Date(ts).toLocaleDateString("en-US", {month:"short", day:"numeric"}); } catch(e){ return ""; } }
function vdefault(n, ts){ var d = vday(ts); return "Version " + n + (d ? " · " + d : ""); }
function vname(v){ var nm = v.name && String(v.name).trim(); if (nm) return nm; var i = VERS.indexOf(v); return vdefault(v.n || (i > -1 ? i + 1 : VERS.length + 1), v.ts); }
function vnext(vs){ return vs.reduce(function(m, x){ return Math.max(m, x.n || 0); }, vs.length) + 1; }
function vclean(nm){ return String(nm || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 40); }
/* ☆ Save a version: a small form under the button, with the name ready to keep or change. Enter saves; Escape closes it. */
function askVersion(opener){
  if (!ED) return;
  var old = $("wl-vform"); if (old){ old.parentNode.removeChild(old); }
  var host = opener && opener.id === "wl-vsave" ? opener.parentNode : $("wl-sbar"), back = opener && opener.id !== "wl-ed" ? opener : ED;
  if (!host) return saveVersion();
  versions(KEY).then(function(vs){
    var f = document.createElement("form"); f.className = "wl-vform"; f.id = "wl-vform"; f.setAttribute("aria-label", "Save a version");
    f.innerHTML = '<label for="wl-vfn">Name this version</label><div class="wl-vfr"><input type="text" id="wl-vfn" maxlength="40" autocomplete="off" value="' + esc(vdefault(vnext(vs), Date.now())) + '"><button type="submit" class="btn small primary">Save</button><button type="button" class="btn small" id="wl-vfx">Cancel</button></div>';
    host.parentNode.insertBefore(f, host.nextSibling);
    var inp = $("wl-vfn");
    function close(){ if (f.parentNode) f.parentNode.removeChild(f); try { back.focus({preventScroll:true}); } catch(e){} }
    f.onsubmit = function(e){ e.preventDefault(); var nm = vclean(inp.value); close(); saveVersion(null, nm); };
    $("wl-vfx").onclick = function(){ close(); say("Not saved."); };
    f.addEventListener("keydown", function(e){ if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); close(); say("Not saved."); } });
    try { inp.focus({preventScroll:true}); inp.select(); } catch(e){}
    try { f.scrollIntoView({block:"nearest"}); } catch(e){}
  });
}
WL.askVersion = askVersion;
function saveVersion(e, name){
  if (!ED) return Promise.resolve();
  var v = {key:KEY, task:TASK ? TASK.id : "free", title:docTitle(), ts:Date.now(), text:ED.value, words:countWords(ED.value), best:false};
  if (TASK && TASK.where){ v.where = TASK.where; if (TASK.ltitle) v.ltitle = TASK.ltitle; }
  saveNow();
  return versions(KEY).then(function(vs){
    var last = vs[vs.length - 1]; if (last && v.ts < last.ts + 1000) v.ts = last.ts + 1000;
    v.n = vnext(vs);
    v.name = vclean(name) || vdefault(v.n, v.ts);
    return putVersion(v);
  }).then(function(id){
    if (id == null){ toast("This version couldn’t be saved. The device’s storage may be full: download a .txt to keep a copy."); return; }
    return prune(KEY).then(function(){ toast("Saved “" + v.name + "”. Find it under Versions."); say("Saved " + v.name + "."); if (TOOL === "compare") PANEL.compare.update(); });
  });
}
WL.saveVersion = saveVersion;
function textOf(id){ if (id === "now") return ED.value; if (id === "before") return BEFORE.text || ""; var v = VERS.filter(function(x){ return String(x.id) === String(id); })[0]; return v ? v.text : ""; }
function labelOf(id){ if (id === "now") return "Now"; if (id === "before") return "Earlier draft"; var v = VERS.filter(function(x){ return String(x.id) === String(id); })[0]; return v ? vname(v) : "?"; }
PANEL.compare = {
  mount:function(p){
    p.innerHTML = '<h2 class="wl-ph">Versions</h2><p class="small muted wl-pd">Your text saves automatically. Tap ☆ Save a version before a big change to keep a copy, then compare any two to see every word you added or cut. The last 20 are kept, plus your ★ best.</p>' +
      '<div class="wl-acts"><button type="button" class="btn small primary" id="wl-vsave">☆ Save a version</button><button type="button" class="btn small" id="wl-bring2">Bring in a draft</button><button type="button" class="btn small" id="wl-copy2">Copy all</button><button type="button" class="btn small" id="wl-dl2">Download .txt</button></div>' +
      '<section class="wl-ba" id="wl-ba" hidden tabindex="-1" aria-labelledby="wl-bah"></section>' +
      '<section id="wl-vlist" aria-label="Saved versions"><p class="small muted">Loading…</p></section>' +
      '<section class="wl-cmp" id="wl-cmp" hidden></section>';
    $("wl-vsave").onclick = function(){ askVersion(this); }; $("wl-bring2").onclick = bringPicker; $("wl-copy2").onclick = copyAll; $("wl-dl2").onclick = download;
    if (CMP.key !== KEY){ CMP.key = KEY; CMP.a = ""; CMP.b = "now"; CMP.auto = true; }
    if (TASK && TASK.compare && !CMP.a){ CMP.a = "before"; CMP.auto = false; }
    this.update();
  },
  update:function(){
    var self = this;
    versions(KEY).then(function(vs){ VERS = vs; if (TOOL !== "compare" || !$("wl-vlist")) return; self.before(); self.list(); self.cmp(); });
  },
  before:function(){
    var b = $("wl-ba"); if (!b) return;
    if (!TASK || !TASK.compare){ b.hidden = true; return; }
    b.hidden = false;
    var where = TASK.cwhere || cmpWhere(TASK.compare);
    if (BEFORE.text == null){ b.innerHTML = '<h3 id="wl-bah">Before and after</h3><p class="small">' + (BEFORE.tried ? 'Your earlier draft from ' + esc(where) + ' isn’t on this device. Drafts are saved in the browser where you wrote them. You can still write this one; it will compare once both are on the same device.' : 'Looking for your earlier draft…') + '</p>'; return; }
    var bw = countWords(BEFORE.text), nw = countWords(ED.value), view = CMP.ba || "both", D, add = 0, del = 0;
    var head = '<h3 id="wl-bah">Before and after</h3><p class="small muted">Before: your ' + (BEFORE.kind === "draft" ? "latest draft" : "latest saved version") + ' from ' + esc(where) + ' (' + esc(when(BEFORE.ts)) + '). After: your text now.</p>' +
      '<div class="wl-seg" role="group" aria-label="How to show them"><button type="button" data-baview="both" aria-pressed="' + (view === "both") + '">Both texts</button><button type="button" data-baview="marked" aria-pressed="' + (view === "marked") + '">Changes marked</button></div>';
    var body;
    if (view === "marked"){ D = diff(BEFORE.text, ED.value); D.forEach(function(d){ if (d[0] === "+") add += countWords(d[1]); if (d[0] === "-") del += countWords(d[1]); });
      body = '<p class="small wl-csum"><span class="a">' + plural(add, "word") + ' added</span><span class="c">' + plural(del, "word") + ' cut</span></p><div class="wl-diff" id="wl-badiff">' + D.map(dspan).join("") + '</div>'; }
    else body = '<div class="wl-ba2"><div><h4>Before <span>' + plural(bw, "word") + '</span></h4><div class="wl-diff wl-plain" id="wl-bab4">' + esc(BEFORE.text) + '</div></div><div><h4>After (now) <span>' + plural(nw, "word") + '</span></h4><div class="wl-diff wl-plain" id="wl-baaf">' + (ED.value.trim() ? esc(ED.value) : '<span class="muted">Nothing written yet.</span>') + '</div></div></div>';
    b.innerHTML = head + body + '<h4 class="wl-bah4">The numbers</h4>' + statTable(BEFORE.text, ED.value, "Before", "After");
    qa("[data-baview]", b).forEach(function(x){ x.onclick = function(){ CMP.ba = x.getAttribute("data-baview"); PANEL.compare.before(); }; });
  },
  list:function(){
    var box = $("wl-vlist"), vs = VERS.slice().reverse();
    if (!vs.length){ box.innerHTML = '<p class="small muted">No saved versions yet. Tap ☆ Save a version (or press Ctrl+S) when you reach a good point.</p>'; return; }
    box.innerHTML = '<h3>Saved versions <span class="n">' + vs.length + '</span></h3><ul class="wl-vers">' + vs.map(function(v){
      return '<li data-v="' + v.id + '"><div class="wl-vrow"><button type="button" class="wl-star" aria-pressed="' + (v.best ? "true" : "false") + '" aria-label="' + (v.best ? "Your best version" : "Mark as your best version") + '" title="Best version">' + (v.best ? "★" : "☆") + '</button>' +
        '<label class="wl-vname"><span class="sr-only">Name of this version (type to rename)</span><input type="text" value="' + esc(vname(v)) + '" maxlength="40" autocomplete="off"></label><button type="button" class="wl-vren" data-act="ren" aria-label="Rename ' + esc(vname(v)) + '" title="Rename">✎</button></div>' +
        '<div class="wl-vmeta small muted">' + esc(when(v.ts)) + ' · ' + plural(v.words || countWords(v.text), "word") + '</div>' +
        '<div class="wl-vbtns"><button type="button" class="btn small" data-act="cmp">Compare with now</button><button type="button" class="btn small" data-act="open">Open</button><button type="button" class="btn small ghost" data-act="del" aria-label="Delete ' + esc(vname(v)) + '">Delete</button></div></li>'; }).join("") + '</ul>';
    qa("li[data-v]", box).forEach(function(li){
      var id = +li.getAttribute("data-v"), v = VERS.filter(function(x){ return x.id === id; })[0];
      li.querySelector(".wl-star").onclick = function(){ var on = !v.best; Promise.all(VERS.filter(function(x){ return x.best && x.id !== id; }).map(function(x){ x.best = false; return putVersion(x); })).then(function(){ v.best = on; return putVersion(v); }).then(function(){ PANEL.compare.list(); say(on ? vname(v) + " is your best version." : "Best mark removed."); }); };
      var inp = li.querySelector(".wl-vname input"), was = inp.value;
      inp.onchange = function(){ var nm = vclean(inp.value); v.name = nm || vdefault(v.n || VERS.indexOf(v) + 1, v.ts); inp.value = v.name; was = v.name;
        li.querySelector('[data-act="ren"]').setAttribute("aria-label", "Rename " + v.name); li.querySelector('[data-act="del"]').setAttribute("aria-label", "Delete " + v.name);
        putVersion(v).then(function(){ PANEL.compare.cmp(); say("Renamed: " + v.name + "."); }); };
      inp.onkeydown = function(e){ if (e.key === "Enter"){ e.preventDefault(); inp.blur(); } else if (e.key === "Escape"){ e.preventDefault(); inp.value = was; inp.blur(); } };
      li.querySelector('[data-act="ren"]').onclick = function(){ try { inp.focus(); inp.select(); } catch(e){} };
      li.querySelector('[data-act="cmp"]').onclick = function(){ CMP.a = String(id); CMP.b = "now"; CMP.auto = false; PANEL.compare.cmp(true); };
      li.querySelector('[data-act="open"]').onclick = function(){ openVersion(v); };
      var del = li.querySelector('[data-act="del"]');
      del.onclick = function(){ if (del.getAttribute("data-sure")){ var nm = vname(v); delVersion(id).then(function(){ PANEL.compare.update(); say("Deleted " + nm + "."); setTimeout(function(){ var h = $("wl-vsave"); if (h) try { h.focus({preventScroll:true}); } catch(e){} }, 150); }); return; } del.setAttribute("data-sure", "1"); del.textContent = "Delete? Tap again"; setTimeout(function(){ if (del.isConnected){ del.removeAttribute("data-sure"); del.textContent = "Delete"; } }, 4000); };
    });
  },
  cmp:function(scroll){
    var box = $("wl-cmp"); if (!box) return;
    var ids = ["now"].concat(BEFORE.text != null ? ["before"] : []).concat(VERS.slice().reverse().map(function(v){ return String(v.id); }));
    if (ids.length < 2){ box.hidden = true; return; }
    if (CMP.auto || ids.indexOf(CMP.a) < 0){ CMP.a = ids[ids.length - 1]; CMP.auto = true; } if (ids.indexOf(CMP.b) < 0) CMP.b = "now"; if (CMP.a === CMP.b) CMP.a = ids.filter(function(x){ return x !== CMP.b; })[0];
    function opts(sel){ return ids.map(function(i){ return '<option value="' + i + '"' + (i === sel ? " selected" : "") + '>' + esc(labelOf(i)) + '</option>'; }).join(""); }
    var a = textOf(CMP.a), b = textOf(CMP.b), D = diff(a, b), add = 0, del = 0;
    D.forEach(function(d){ if (d[0] === "+") add += countWords(d[1]); if (d[0] === "-") del += countWords(d[1]); });
    box.hidden = false;
    box.innerHTML = '<h3>Compare</h3><div class="wl-cpick"><label><span>From</span><select id="wl-ca">' + opts(CMP.a) + '</select></label><label><span>To</span><select id="wl-cb">' + opts(CMP.b) + '</select></label></div>' +
      '<div class="wl-seg" role="group" aria-label="How to show the changes"><button type="button" data-view="inline" aria-pressed="' + (CMP.view === "inline") + '">In one text</button><button type="button" data-view="side" aria-pressed="' + (CMP.view === "side") + '">Side by side</button></div>' +
      '<p class="small wl-csum" id="wl-csum"><span class="a">' + plural(add, "word") + ' added</span><span class="c">' + plural(del, "word") + ' cut</span></p>' +
      (CMP.view === "side" ? '<div class="wl-side2"><div><h4>' + esc(labelOf(CMP.a)) + '</h4><div class="wl-diff">' + D.filter(function(d){ return d[0] !== "+"; }).map(dspan).join("") + '</div></div><div><h4>' + esc(labelOf(CMP.b)) + '</h4><div class="wl-diff">' + D.filter(function(d){ return d[0] !== "-"; }).map(dspan).join("") + '</div></div></div>'
        : '<div class="wl-diff" id="wl-diff">' + (D.length ? D.map(dspan).join("") : '<span class="muted">Both are empty.</span>') + '</div>') +
      '<details class="wl-cstat"><summary>Numbers side by side</summary>' + statTable(a, b, labelOf(CMP.a), labelOf(CMP.b)) + '</details>';
    $("wl-ca").onchange = function(){ CMP.a = this.value; CMP.auto = false; PANEL.compare.cmp(); };
    $("wl-cb").onchange = function(){ CMP.b = this.value; PANEL.compare.cmp(); };
    qa("[data-view]", box).forEach(function(x){ x.onclick = function(){ CMP.view = x.getAttribute("data-view"); PANEL.compare.cmp(); }; });
    if (scroll) box.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"});
  }
};
function dspan(d){ var t = esc(d[1]); return d[0] === "+" ? '<ins>' + t + '</ins>' : d[0] === "-" ? '<del>' + t + '</del>' : '<span>' + t + '</span>'; }
function statTable(a, b, la, lb){
  var L = lst().long || 25, X = analyze(a, {long:L}), Y = analyze(b, {long:L});
  function g(Z){ return Z.fk && Z.fk.words >= 30 ? Math.max(0, Z.fk.grade).toFixed(1) : "–"; }
  var rows = [["Words", X.words, Y.words], ["Sentences", X.nsent, Y.nsent], ["Average sentence", Math.round(X.avg), Math.round(Y.avg)], ["Long sentences", X.count.long, Y.count.long], ["Passive (a guess)", X.count.passive, Y.count.passive], ["Heavy nouns", X.count.noun, Y.count.noun], ["Filler and hedges", X.count.filler, Y.count.filler], ["Plain language (a guess)", X.count.plain, Y.count.plain], ["Repeated words", X.count.repeat, Y.count.repeat], ["Grade (estimate)", g(X), g(Y)]];
  return '<table class="wl-st"><thead><tr><th scope="col"></th><th scope="col">' + esc(la) + '</th><th scope="col">' + esc(lb) + '</th></tr></thead><tbody>' + rows.map(function(r){ var d = typeof r[1] === "number" && typeof r[2] === "number" ? r[2] - r[1] : 0; return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td><td>' + r[2] + (d ? ' <span class="d">(' + (d > 0 ? "+" : "−") + Math.abs(d) + ')</span>' : '') + '</td></tr>'; }).join("") + '</tbody></table>';
}
/* the Before and after button: open Versions with the two texts at the top, and bring them into view */
function showBA(){
  setTool("compare");
  var go = function(){ var b = $("wl-ba"); if (!b || b.hidden) return; b.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"}); try { b.focus({preventScroll:true}); } catch(e){} };
  setTimeout(go, 120);
  say("Before and after: your earlier draft and your text now.");
}
WL.showBA = showBA;
function babMeta(){
  var m = $("wl-babm"); if (!m || !TASK || !TASK.compare) return; var where = TASK.cwhere || cmpWhere(TASK.compare);
  m.textContent = BEFORE.text != null ? "Your " + where + " draft (" + plural(countWords(BEFORE.text), "word") + ") beside this one" : BEFORE.tried ? "Your " + where + " draft isn’t on this device" : "Your draft from " + where + " beside this one";
}
/* an empty sheet offers a way in: the text quoted in the brief, or a draft from another task on this device */
function fillRow(){
  var f = $("wl-fill"); if (!f || !ED) return;
  var empty = !ED.value.trim(), q = briefQuote();
  if (!empty || FW.on){ if (!f.hidden){ f.hidden = true; f.innerHTML = ""; } return; }
  if (!f.hidden) return;
  f.innerHTML = '<span class="small muted">' + (q ? 'The text to rewrite is in the brief.' : 'Start typing, or') + '</span>' + (q ? '<button type="button" class="btn small" id="wl-fillq">Copy the text from the brief</button>' : '') + '<button type="button" class="btn small" id="wl-fillb">Bring in a draft</button>';
  f.hidden = false;
  var fq = $("wl-fillq"); if (fq) fq.onclick = function(){ ED.value = briefQuote(); onInput(); analyzeNow(); say("The text from the brief is in your sheet. Now rewrite it."); try { ED.focus({preventScroll:true}); ED.setSelectionRange(0, 0); } catch(e){} };
  $("wl-fillb").onclick = bringPicker;
}
WL.fillRow = fillRow;
/* bring in a draft: the working text of another task (or free draft) saved on this device */
function bringPicker(){
  var L = lst(), list = [];
  Object.keys(L.tasks).forEach(function(k){ var t = L.tasks[k]; if (t && t.last && k !== KEY) list.push({k:k, title:t.t || "Writing task", m:taskWhere(k, t), ts:t.last, words:t.words}); });
  Object.keys(L.docs).forEach(function(k){ var d = L.docs[k]; if (d && d.last && k !== KEY) list.push({k:k, title:d.t || "My draft", m:"Free writing", ts:d.last, words:d.words}); });
  list.sort(function(a, b){ return b.ts - a.ts; });
  var n = $("wl-note"); if (!n) return;
  n.innerHTML = '<div class="wl-ni wl-bring"><p><b>Bring in a draft</b> from another task on this device. ' + (ED.value.trim() ? 'It goes at the end of your text.' : 'It fills your empty sheet.') + '</p>' +
    (list.length ? '<ul class="wl-blist">' + list.slice(0, 30).map(function(x, i){ return '<li><button type="button" data-bk="' + i + '"><b>' + esc(x.title) + '</b><span>' + esc(x.m + (x.words != null ? " · " + plural(x.words, "word") : "") + " · " + ago(x.ts)) + '</span></button></li>'; }).join("") + '</ul>'
      : '<p class="small muted">No other drafts are saved in this browser yet. Drafts stay in the browser where you wrote them.</p>') + '</div>' +
    '<button type="button" class="wl-nx" aria-label="Close">×</button>';
  n.hidden = false; VIEW.note = null;
  n.querySelector(".wl-nx").onclick = hideNote;
  qa("[data-bk]", n).forEach(function(b){ b.onclick = function(){ var x = list[+b.getAttribute("data-bk")];
    getDraft(x.k).then(function(d){ var t = d && d.text ? d.text : ""; if (!t.trim()){ toast("That draft is empty."); return; }
      UNDO = ED.value; ED.value = ED.value.trim() ? ED.value.replace(/\s+$/, "") + "\n\n" + t : t; onInput(); analyzeNow();
      n.innerHTML = '<div class="wl-ni"><p><b>“' + esc(x.title) + '” is in your sheet.</b></p><p><button type="button" class="btn small" id="wl-undo">Put back what I had</button></p></div><button type="button" class="wl-nx" aria-label="Close this note">×</button>';
      $("wl-undo").onclick = function(){ if (UNDO == null) return; ED.value = UNDO; UNDO = null; onInput(); analyzeNow(); hideNote(); say("Your text is back."); };
      n.querySelector(".wl-nx").onclick = hideNote; say(x.title + " brought in.");
      $("wl-sheet").scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"}); }); }; });
  try { n.scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"nearest"}); } catch(e){}
  var first = n.querySelector("[data-bk]") || n.querySelector(".wl-nx"); if (first) try { first.focus({preventScroll:true}); } catch(e){}
}
WL.bringPicker = bringPicker;
var UNDO = null;
function openVersion(v){
  UNDO = ED.value; ED.value = v.text; onInput(); analyzeNow();
  var n = $("wl-note"); n.innerHTML = '<div class="wl-ni"><p><b>' + esc(vname(v)) + ' is open.</b> What you had before is kept until you leave.</p><p><button type="button" class="btn small" id="wl-undo">Put back what I had</button></p></div><button type="button" class="wl-nx" aria-label="Close this note">×</button>'; n.hidden = false;
  $("wl-undo").onclick = function(){ if (UNDO == null) return; ED.value = UNDO; UNDO = null; onInput(); analyzeNow(); hideNote(); say("Your text is back."); };
  n.querySelector(".wl-nx").onclick = hideNote;
  say(vname(v) + " opened.");
  $("wl-sheet").scrollIntoView({behavior:reduced() ? "auto" : "smooth", block:"start"});
}

/* ---------- export: copy all, download a .txt ---------- */
function exportBlob(){ return new Blob([ED ? ED.value : ""], {type:"text/plain;charset=utf-8"}); }
WL.exportBlob = exportBlob;
function fileName(){ var b = (TASK ? TASK.id + " " + (TASK.title || "") : docTitle()).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "writing"; return b + ".txt"; }
function download(){
  try { var url = URL.createObjectURL(exportBlob()), a = document.createElement("a"); a.href = url; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(url); }, 4000); say("Downloaded " + fileName() + "."); }
  catch(e){ toast("Couldn’t download here. Use Copy all instead."); }
}
function copyAll(){
  var t = ED.value; if (!t.trim()){ toast("There is nothing to copy yet."); return; }
  function ok(){ toast("Copied " + plural(countWords(t), "word") + "."); }
  function old(){ try { ED.focus({preventScroll:true}); ED.select(); var done = document.execCommand("copy"); if (done) ok(); else toast("Your text is selected: copy it with your device’s Copy command."); } catch(e){ toast("Your text is selected: copy it with your device’s Copy command."); } }
  try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, old); else old(); } catch(e){ old(); }
}

WL.start = function(){
  ICA.base = "../"; document.documentElement.classList.add("wl-body");
  bar = ICA.topbar("Writing Lab"); app = document.getElementById("app"); ENTRY_LEN = history.length;
  window.addEventListener("hashchange", function(){ render(); });
  return dbOpen().then(render);
};
})();

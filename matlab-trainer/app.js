'use strict';
const D = window.MT;
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const RX = Object.fromEntries(D.recipes.map(r => [r.id, r]));
const QX = Object.fromEntries(D.quiz.map(q => [q.id, q]));
const CX = Object.fromEntries(D.calc.map(c => [c.id, c]));
const LX = Object.fromEntries(D.lex.map(l => [l.id, l]));
const WX = Object.fromEntries(D.worlds.map(w => [w.id, w]));
const LEXNAMES = new Set(D.lex.map(l => l.n).concat(['sym','syms','clear','sympref','figure','clf','hold','grid','xline','yline','fplot','plot','stem','quiver','quiver3','plot3','subplot','table','double','solve','subs','limit','diff','int','assume','isAlways','eig','inv','det','rank','null','norm','dot','cross','abs','angle','real','imag','conj','cumsum','symsum','polynomialReduce','polynomialDegree','expand','simplify','collect','sort','eye','zeros','ones','size','length','round','ceil','acosd','asind','acos','asin','atan','atand','cart2pol','nchoosek','factorial','exp','log','sqrt','mod','prod','sum','diag','pinv','jordan','stairs','area','fill','num2str','min','max','nthroot','power','sign','tan','sin','cos','Newton','pqFormel','linspace']));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const now = () => Date.now();
const today = () => new Date().toISOString().slice(0, 10);


/* ================= Spielstand ================= */
const KEY = 'mt-matlab-v1';
const def = () => ({ xp: 0, cards: {}, medals: {}, streak: 0, lastDay: '', todayXP: 0, best: { blitz: 0, combo: 0 }, exams: {}, set: { cos: false, sound: true, unlock: false, daily: 45 }, ach: {}, stats: { lines: 0, quiz: 0, calc: 0, boss: 0 }, q: null, pos: null, visited: {}, qboss: {} });
let S = load();
function load() {
  try {
    const d = def(), s = Object.assign(def(), JSON.parse(localStorage.getItem(KEY) || '{}'));
    s.set = Object.assign(d.set, s.set); s.best = Object.assign(d.best, s.best); s.stats = Object.assign(d.stats, s.stats); s.ach = s.ach || {}; s.visited = s.visited || {}; s.qboss = s.qboss || {};
    return s;
  } catch (e) { return def(); }
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const INT = [60e3, 10 * 60e3, 864e5, 3 * 864e5, 7 * 864e5, 16 * 864e5];
const card = id => S.cards[id] || (S.cards[id] = { s: 0, b: 0, d: 0, n: 0, w: 0 });
const known = id => S.cards[id] && S.cards[id].s >= 3;
function grade(id, ok) {
  const c = card(id); c.n++;
  if (ok) { c.s++; c.b = Math.min(5, c.b + 1); } else { c.s = 0; c.w++; c.b = 0; }
  c.d = now() + INT[c.b]; save();
}
const yday = () => new Date(Date.now() - 864e5).toISOString().slice(0, 10);
function touchDay() {
  const t = today(); if (S.lastDay === t) return;
  S.streak = S.lastDay === yday() ? S.streak + 1 : 1; S.lastDay = t; S.todayXP = 0;
}
const shownStreak = () => (S.lastDay === today() || S.lastDay === yday()) ? S.streak : 0;
const GOAL = 150;
const TITLES = ['Workspace-Neuling','clear-Kommandant','syms-Lehrling','cumsum-Kenner','Plot-Handwerker','Funktions-Detektiv','Polarform-Pilot','Polynom-Bändiger','Kreuzprodukt-Profi','Rang-Prüfer','Leontief-Lenker','Eigenwert-Elite','Newton-Navigator','MATLAB-Meister'];
function level(xp) { let L = 1; while (xp >= 120 * L * (L + 1)) L++; const lo = 120 * (L - 1) * L, hi = 120 * L * (L + 1); return { L, title: TITLES[Math.min(TITLES.length - 1, L - 1)], p: (xp - lo) / (hi - lo), cur: xp - lo, need: hi - lo }; }
let levelUpTo = 0;
function addXP(n) {
  const before = level(S.xp).L; touchDay(); S.xp += n; S.todayXP += n; save();
  const after = level(S.xp).L; if (after > before) { levelUpTo = after; if (!SES || SES.finished) toast(`LEVEL UP · ${after}`); }
  checkAch();
}

/* ================= Tagesquests ================= */
const QUESTS = {
  lines: { t: n => `Tippe ${n} Zeilen richtig`, n: [25, 40] },
  boss: { t: () => 'Besiege einen Boss', n: [1] },
  combo: { t: n => `Schaffe eine Kombo von ${n}`, n: [8, 12] },
  stars3: { t: () => 'Hol 3 Sterne in einem Level', n: [1] },
  quiz: { t: n => `Beantworte ${n} Quiz- oder Befehlsfragen richtig`, n: [12, 20] },
  calc: { t: n => `Löse ${n} Rechenaufgaben richtig`, n: [4, 6] },
  review: { t: () => 'Schließe eine Wiederholen-Runde ab', n: [1] },
  blitz: { t: n => `Hol ${n} Punkte in der Blitzrunde`, n: [40, 60] },
};
function seeded(seed) { let h = 2166136261; for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
function quests() {
  const t = today();
  if (!S.q || S.q.day !== t) {
    const rnd = seeded(t); const keys = Object.keys(QUESTS).sort(() => rnd() - .5).slice(0, 3);
    if (!keys.includes('lines')) keys[0] = 'lines';
    S.q = { day: t, chest: false, list: keys.map(k => { const ns = QUESTS[k].n; return { k, goal: ns[Math.floor(rnd() * ns.length)], have: 0 }; }) }; save();
  }
  return S.q;
}
function qEvent(k, amount = 1, max = false) {
  const Q = quests(); let changed = false;
  Q.list.forEach(q => {
    if (q.k !== k || q.have >= q.goal) return;
    q.have = max ? Math.max(q.have, amount) : q.have + amount; changed = true;
    if (q.have >= q.goal) { q.have = q.goal; addXP(30); setTimeout(() => { toast('Quest erfüllt · +30 XP'); snd('win'); }, 300); }
  });
  if (!Q.chest && Q.list.every(q => q.have >= q.goal)) { Q.chest = true; addXP(60); setTimeout(() => { toast('Truhe geöffnet · +60 XP'); confetti(); }, 900); }
  if (changed) save();
}

/* ================= Trophäen ================= */
const EXIDS = ['k2501', 'k2502', 'k2507', 'k2602'];
const ACH = [
  ['first', 'Erste Zeile', 'Eine Zeile richtig getippt', () => S.stats.lines >= 1],
  ['l100', 'Tipp-Maschine', '100 Zeilen richtig', () => S.stats.lines >= 100],
  ['l500', 'Code im Blut', '500 Zeilen richtig', () => S.stats.lines >= 500],
  ['l1500', 'Live-Script-Legende', '1500 Zeilen richtig', () => S.stats.lines >= 1500],
  ['c10', 'Kombo 10', '10 richtig am Stück', () => S.best.combo >= 10],
  ['c25', 'Kombo 25', '25 richtig am Stück', () => S.best.combo >= 25],
  ['s3', 'Fehlerfrei', 'Ein Level mit 3 Sternen', () => Object.values(S.medals).includes('gold')],
  ['boss1', 'Bossjäger', 'Den ersten Boss besiegt', () => S.stats.boss >= 1],
  ['boss6', 'Alle sechs Bosse', 'Jeden Klausur-Aufgabentyp einmal besiegt', () => [1, 2, 3, 4, 5, 6].every(n => EXIDS.some(e => S.medals[e + '_A' + n]))],
  ['boss24', 'Boss-Rush', 'Alle 24 Klausuraufgaben besiegt', () => EXIDS.every(e => [1, 2, 3, 4, 5, 6].every(n => S.medals[e + '_A' + n]))],
  ['exam50', 'Bestanden', '50 % in der Klausur-Arena', () => Object.values(S.exams).some(v => v >= 50)],
  ['exam90', 'Klausur-Profi', '90 % in der Klausur-Arena', () => Object.values(S.exams).some(v => v >= 90)],
  ['st3', 'Dranbleiben', '3 Tage Serie', () => S.streak >= 3],
  ['st7', 'Wochenserie', '7 Tage Serie', () => S.streak >= 7],
  ['lv5', 'Level 5', 'Level 5 erreicht', () => level(S.xp).L >= 5],
  ['lv10', 'Level 10', 'Level 10 erreicht', () => level(S.xp).L >= 10],
  ['blitz', 'Blitzmerker', '60 Punkte in der Blitzrunde', () => S.best.blitz >= 60],
  ['world', 'Welt gemeistert', 'Eine Welt zu 100 %', () => D.worlds.some(w => mastery(worldCards(w.id)) >= .999)],
  ['all', 'MATLAB-Meister', 'Alle Level mit Sternen', () => D.recipes.every(r => S.medals[r.id])],
];
function checkAch() {
  for (const [id, t, , f] of ACH) if (!S.ach[id] && f()) { S.ach[id] = today(); save(); setTimeout(() => { toast('Trophäe · ' + t); snd('lvl'); }, 1200); }
}

/* ================= Sound & Konfetti ================= */
let AC = null;
function snd(type) {
  if (!S.set.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const seq = { ok: [[660, .06], [990, .1]], bad: [[196, .12], [147, .2]], win: [[523, .09], [659, .09], [784, .09], [1047, .22]], lvl: [[392, .08], [523, .08], [659, .08], [784, .08], [1047, .3]], hit: [[220, .05], [330, .05], [660, .08]], tap: [[880, .03]] }[type];
    let t = AC.currentTime;
    seq.forEach(([f, d]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = type === 'bad' ? 'sawtooth' : 'square'; o.frequency.value = f; g.gain.setValueAtTime(.045, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02); t += d * .9; });
  } catch (e) {}
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = $('#fx'), cx2 = cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#ffcc33', '#33e1ff', '#ff4fa3', '#46ec8c', '#8b6cff'];
  const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 4, r: Math.random() * 6 + 4, c: cols[Math.floor(Math.random() * 5)], a: Math.random() * 6 }));
  const t0 = performance.now();
  (function f(t) {
    cx2.clearRect(0, 0, cv.width, cv.height);
    P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.vx *= .99; p.a += .2; cx2.save(); cx2.translate(p.x, p.y); cx2.rotate(p.a); cx2.fillStyle = p.c; cx2.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); cx2.restore(); });
    if (t - t0 < 1800) requestAnimationFrame(f); else cx2.clearRect(0, 0, cv.width, cv.height);
  })(t0);
}
/* ================= Inhalte & Karten ================= */
const asked = (r, s) => s.k === 'code' || s.k === 'scaf' || ((S.set.cos || r.cos) && (s.k === 'cos' || s.k === 'out'));
const stepId = (r, i) => r.id + '#' + i;
const askedIdx = r => r.steps.map((s, i) => asked(r, s) ? i : -1).filter(i => i >= 0);
const recipesOf = w => D.recipes.filter(r => r.w === w);
function worldCards(w) {
  const ids = [];
  recipesOf(w).forEach(r => askedIdx(r).forEach(i => ids.push(stepId(r, i))));
  D.quiz.forEach(q => q.w === w && ids.push(q.id));
  D.calc.forEach(c => c.w === w && ids.push(c.id));
  D.lex.forEach(l => l.w === w && ids.push(l.id));
  return ids;
}
const mastery = ids => ids.length ? ids.filter(known).length / ids.length : 0;
const recMastery = r => mastery(askedIdx(r).map(i => stepId(r, i)));
const MED = { gold: 3, silber: 2, bronze: 1 };
// Punkte je Schritt (Klausur): Punkte eines Kommentarblocks gleichmäßig auf die abgefragten Zeilen verteilen
function stepPoints(r) {
  const pts = new Array(r.steps.length).fill(0); let g = null;
  const flush = () => { if (g && g.pts) { const a = g.idx.filter(i => r.steps[i].k === 'code' || r.steps[i].k === 'scaf'); a.forEach(i => pts[i] = g.pts / a.length); } };
  r.steps.forEach((s, i) => { if (!s.c) { flush(); g = { pts: s.pts || 0, idx: [] }; } else if (s.pts) g.pts += s.pts; g.idx.push(i); });
  flush(); return pts;
}

/* ================= Code-Vergleich ================= */
function splitComment(line) {
  let instr = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "'") {
      if (instr) instr = false;
      else { let j = i - 1; while (j >= 0 && line[j] === ' ') j--; const pc = j >= 0 ? line[j] : ''; if (pc === '' || '(,=[;{'.includes(pc) || (j < i - 1 && !")]}'.".includes(pc))) instr = true; }
    } else if (ch === '%' && !instr) return [line.slice(0, i), line.slice(i + 1)];
  }
  return [line, ''];
}
function normLine(l, cos) {
  l = splitComment(l)[0].replace(/"/g, "'").replace(/\.\.\./g, ' ');
  // Kommas direkt in [] wie Leerzeichen behandeln
  let out = '', br = [];
  for (const ch of l) { if (ch === '[' || ch === '(') br.push(ch); else if (ch === ']' || ch === ')') br.pop(); out += (ch === ',' && br[br.length - 1] === '[') ? ' ' : ch; }
  l = out.replace(/\s+/g, ' ').trim();
  l = l.replace(/\s*([()\[\],;=+\-*\/^':<>~&|\\.{}])\s*/g, '$1');
  l = l.replace(/;+$/, '').trim();
  l = l.replace(/(^|[^\w.])\.(\d)/g, '$10.$2');
  l = l.replace(/:1:/g, ':');
  l = l.replace(/\bdiff\((.*),(\w+),1\)/, 'diff($1,$2)');
  l = l.replace(/==0(?=,)/g, '');
  l = l.replace(/\bnorm\(([^,()]+),2\)/g, 'norm($1)');
  l = l.replace(/([=<>~])sym\(0\)/g, '$10');
  if (cos) l = l.replace(/'[^']*'/g, "''");
  return l;
}
const isCos = a => /^(xlabel|ylabel|zlabel|title|legend|disp|fprintf)\(/.test(a.trim());
function sameCode(user, ans, kind) {
  const cos = isCos(ans);
  const U = user.split('\n').map(x => normLine(x, cos)).filter(Boolean);
  const A = ans.split('\n').map(x => normLine(x, cos)).filter(Boolean);
  if (kind === 'scaf') return U.length === A.length && U.slice().sort().join('\n') === A.slice().sort().join('\n');
  return U.join(' ') === A.join(' ');
}
// Markiert den ersten abweichenden Bereich
function diffMark(user, ans) {
  let a = 0; while (a < user.length && a < ans.length && user[a] === ans[a]) a++;
  let b = 0; while (b < user.length - a && b < ans.length - a && user[user.length - 1 - b] === ans[ans.length - 1 - b]) b++;
  const mid = ans.slice(a, ans.length - b);
  return esc(ans.slice(0, a)) + (mid ? '<span class="diff">' + esc(mid) + '</span>' : (user.length > ans.length ? '<span class="diff">&nbsp;</span>' : '')) + esc(ans.slice(ans.length - b));
}
// Syntax-Hervorhebung
const KW = /\b(if|elseif|else|end|for|while|switch|case|function|otherwise|break|return)\b/g;
function hl(line) {
  const [code, com] = splitComment(line);
  let out = '', i = 0, instr = false, buf = '';
  const flush = () => { out += esc(buf).replace(KW, '<span class="hl-k">$1</span>').replace(/(^|[^\w.])(\d+\.?\d*(e-?\d+)?)(?![\w])/g, '$1<span class="hl-n">$2</span>'); buf = ''; };
  for (; i < code.length; i++) {
    const ch = code[i];
    if (ch === "'" && !instr) {
      let j = i - 1; while (j >= 0 && code[j] === ' ') j--; const pc = j >= 0 ? code[j] : '';
      if (pc === '' || '(,=[;{'.includes(pc) || (j < i - 1 && !")]}'.".includes(pc))) { flush(); instr = true; out += '<span class="hl-s">' + "'"; continue; }
      buf += ch; continue;
    }
    if (ch === "'" && instr) { out += "'</span>"; instr = false; continue; }
    if (instr) out += esc(ch); else buf += ch;
  }
  flush(); if (instr) out += '</span>';
  if (com || /%/.test(line.slice(code.length, code.length + 1))) out += '<span class="hl-c">%' + esc(com) + '</span>';
  return out;
}
// Lückentext: eine Funktion bzw. die rechte Seite ausblenden
function makeGap(r, i) {
  const a = r.steps[i].a;
  if (a.includes('\n')) return null;
  const cands = []; const re = /\b([A-Za-z_]\w*)\s*\(/g; let m;
  const code = splitComment(a)[0];
  while ((m = re.exec(code))) if (LEXNAMES.has(m[1])) cands.push({ s: m.index, e: m.index + m[1].length, t: m[1] });
  const w0 = code.match(/^(syms|clear|hold|grid|axis|end|else|for|while|if|switch|case)\b/);
  if (w0 && !cands.length) cands.push({ s: 0, e: w0[1].length, t: w0[1] });
  let h = 0; for (const ch of r.id + i) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  if (cands.length) { const c = cands[h % cands.length]; return { pre: code.slice(0, c.s), post: code.slice(c.e), ans: c.t }; }
  const eq = code.search(/(?<![=<>~])=(?!=)/);
  if (eq > 0) return { pre: code.slice(0, eq + 1) + ' ', post: '', ans: code.slice(eq + 1).trim() };
  return null;
}

/* ================= Zahlen-Parser für Rechenaufgaben (komplex) ================= */
const cx = (re, im = 0) => ({ re, im });
const cadd = (a, b) => cx(a.re + b.re, a.im + b.im), csub = (a, b) => cx(a.re - b.re, a.im - b.im);
const cmul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const cdiv = (a, b) => { const d = b.re * b.re + b.im * b.im; return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
const cabs = a => Math.hypot(a.re, a.im);
function cpow(a, b) {
  if (!a.im && !b.im && (a.re >= 0 || Number.isInteger(b.re))) return cx(Math.pow(a.re, b.re));
  const r = cabs(a), t = Math.atan2(a.im, a.re); if (!r) return cx(0);
  const lr = Math.log(r), nr = Math.exp(b.re * lr - b.im * t), nt = b.im * lr + b.re * t;
  return cx(nr * Math.cos(nt), nr * Math.sin(nt));
}
const FN = { sqrt: a => cpow(a, cx(.5)), exp: a => cx(Math.exp(a.re) * Math.cos(a.im), Math.exp(a.re) * Math.sin(a.im)), abs: a => cx(cabs(a)), sin: a => cx(Math.sin(a.re)), cos: a => cx(Math.cos(a.re)), tan: a => cx(Math.tan(a.re)), log: a => cx(Math.log(cabs(a)), Math.atan2(a.im, a.re)), sind: a => cx(Math.sin(a.re * Math.PI / 180)), cosd: a => cx(Math.cos(a.re * Math.PI / 180)) };
function evalExpr(src) {
  const toks = src.replace(/\*\*/g, '^').match(/\d+\.?\d*(e[+-]?\d+)?|\.\d+|[A-Za-z_]+|[()+\-*\/^]/gi);
  if (!toks || toks.join('') !== src.replace(/\s+/g, '').replace(/\*\*/g, '^')) throw 0;
  let p = 0;
  const peek = () => toks[p], next = () => toks[p++];
  const atomStart = t => t && (/^[\d.]/.test(t) || /^[A-Za-z_]/.test(t) || t === '(');
  function atom() {
    const t = next();
    if (t === undefined) throw 0;
    if (/^[\d.]/.test(t)) { let v = cx(parseFloat(t)); if (peek() === 'i' || peek() === 'j') { next(); v = cx(0, v.re); } return v; }
    if (t === '(') { const v = expr(); if (next() !== ')') throw 0; return v; }
    const n = t.toLowerCase();
    if (n === 'i' || n === 'j') return cx(0, 1);
    if (n === 'pi') return cx(Math.PI);
    if (FN[n]) { if (next() !== '(') throw 0; const v = expr(); if (next() !== ')') throw 0; return FN[n](v); }
    throw 0;
  }
  function power() { let b = atom(); if (peek() === '^') { next(); b = cpow(b, unary()); } return b; }
  function unary() { if (peek() === '-') { next(); return cmul(cx(-1), unary()); } if (peek() === '+') { next(); return unary(); } return power(); }
  function term() {
    let v = unary();
    for (;;) { const t = peek(); if (t === '*') { next(); v = cmul(v, unary()); } else if (t === '/') { next(); v = cdiv(v, unary()); } else if (atomStart(t)) v = cmul(v, power()); else return v; }
  }
  function expr() { let v = term(); for (;;) { const t = peek(); if (t === '+') { next(); v = cadd(v, term()); } else if (t === '-') { next(); v = csub(v, term()); } else return v; } }
  const v = expr(); if (p !== toks.length) throw 0; return v;
}
function parseAnswer(str, kind) {
  let s = str.trim().replace(/[−]/g, '-').replace(/√/g, 'sqrt').replace(/π/g, 'pi');
  if (kind === 'num') { if (/^-?\d+,\d+$/.test(s)) s = s.replace(',', '.'); return [[evalExpr(s)]]; }
  s = s.replace(/^\[|\]'?$/g, '').trim();
  s = s.replace(/\s*([+\-*\/^])\s+/g, '$1').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')');
  return s.split(/;|\n/).map(r => r.trim()).filter(Boolean).map(r => r.split(/[\s,]+/).filter(Boolean).map(evalExpr));
}
const toC = v => Array.isArray(v) ? cx(v[0], v[1]) : cx(v);
function expected(c) {
  if (c.k === 'num') return [toC(c.a)];
  if (c.k === 'vec') return c.a.map(toC);
  return c.a.map(row => row.map(toC));
}
function close(u, e, tol) { const d = cabs(csub(u, e)); return d <= Math.max(tol || 6e-4, 6e-4 * cabs(e)); }
function checkCalc(c, str) {
  let rows; try { rows = parseAnswer(str, c.k); } catch (e) { return null; }
  const exp = expected(c);
  if (c.k === 'num') return rows.length === 1 && rows[0].length === 1 && close(rows[0][0], exp[0], c.tol);
  if (c.k === 'vec') {
    const u = rows.length === 1 ? rows[0] : rows.map(r => r.length === 1 ? r[0] : null);
    if (u.some(x => x === null) || u.length !== exp.length) return false;
    if (!c.set) return u.every((x, i) => close(x, exp[i], c.tol));
    const left = exp.slice();
    return u.every(x => { const j = left.findIndex(e => close(x, e, c.tol)); if (j < 0) return false; left.splice(j, 1); return true; });
  }
  if (rows.length !== exp.length) return false;
  return rows.every((r, i) => r.length === exp[i].length && r.every((x, j) => close(x, exp[i][j], c.tol)));
}
function fmtC(z) {
  const f = v => { const r = Math.round(v * 1e4) / 1e4; return String(r); };
  if (Math.abs(z.im) < 1e-10) return f(z.re);
  if (Math.abs(z.re) < 1e-10) return f(z.im) + 'i';
  return f(z.re) + (z.im < 0 ? ' − ' : ' + ') + f(Math.abs(z.im)) + 'i';
}
function fmtExpected(c) {
  const e = expected(c);
  if (c.k === 'num') return fmtC(e[0]);
  if (c.k === 'vec') return '[' + e.map(fmtC).join('; ') + ']';
  return '[' + e.map(r => r.map(fmtC).join(' ')).join('; ') + ']';
}


/* ================= Icons & Grafik ================= */
const IC = {
  star: (on, s = '') => `<svg viewBox="0 0 24 24" ${s}><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z" fill="${on ? '#ffcc33' : '#3b3086'}" stroke="${on ? '#c9900a' : '#2a2066'}" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  heart: lost => `<svg viewBox="0 0 24 24" class="${lost || ''}"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.2 0 3.8 1.3 5.3 3.1 1.5-1.8 3.1-3.1 5.3-3.1 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" fill="#ff5d5d" stroke="#b8282e" stroke-width="1.5"/><path d="M7 7.5c-1.2.3-2 1.4-2 2.6" stroke="#ffb3b3" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
  flame: c => `<svg viewBox="0 0 24 24"><path d="M12 2c1 4 5 5.5 5 11a5 5 0 01-10 0c0-2.5 1.3-4 2.5-5 .2 1.8 1 2.8 2 3.3C11 8.5 11.3 5 12 2z" fill="${c || '#ff8a3d'}"/><path d="M12 13c.5 1.6 2.2 2 2.2 4a2.2 2.2 0 01-4.4 0c0-1.3.9-2 2.2-4z" fill="#ffcc33"/></svg>`,
  lock: () => `<svg viewBox="0 0 24 24" class="lk"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="#4a4290"/><path d="M8 10.5V8a4 4 0 018 0v2.5" stroke="#4a4290" stroke-width="2.6" fill="none"/></svg>`,
  chest: open => `<svg viewBox="0 0 48 48"><rect x="6" y="20" width="36" height="20" rx="3" fill="#a0602a"/><path d="M6 ${open ? '14' : '20'}c0-6 4-10 18-10s18 4 18 10v${open ? 0 : 0}" fill="#c47a35" ${open ? 'transform="rotate(-18 6 20)"' : ''}/><rect x="6" y="20" width="36" height="4" fill="#ffcc33"/><rect x="21" y="22" width="6" height="8" rx="1.5" fill="#ffcc33"/>${open ? '<circle cx="24" cy="16" r="5" fill="#ffe58a" opacity=".9"/>' : ''}</svg>`,
  trophy: on => `<svg viewBox="0 0 48 48"><path d="M14 6h20v10a10 10 0 01-20 0z" fill="${on ? '#ffcc33' : '#4a4290'}"/><path d="M14 9H7c0 6 3 9 8 9M34 9h7c0 6-3 9-8 9" stroke="${on ? '#ffcc33' : '#4a4290'}" stroke-width="3" fill="none"/><rect x="21" y="25" width="6" height="8" fill="${on ? '#c9900a' : '#3b3086'}"/><rect x="14" y="33" width="20" height="6" rx="2" fill="${on ? '#c9900a' : '#3b3086'}"/></svg>`,
  menu: () => `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>`,
  gear: () => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>`,
  book: () => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h6a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6a3 3 0 00-3 3v13a2 2 0 012-2h7z"/></svg>`,
  cup: () => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 4h10v6a5 5 0 01-10 0zM7 6H4c0 3 1.5 4.5 3.5 4.5M17 6h3c0 3-1.5 4.5-3.5 4.5M12 15v4M8 21h8"/></svg>`,
  sound: on => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>${on ? '<path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`,
  sword: () => `<svg viewBox="0 0 48 48"><path d="M38 4l6 0 0 6-20 20-6-6z" fill="#e8ecff"/><path d="M14 26l8 8-4 4-8-8z" fill="#ffcc33"/><path d="M8 34l6 6-4 4-6-6z" fill="#a0602a"/></svg>`,
  skull: () => `<svg viewBox="0 0 48 48"><path d="M24 4C13 4 6 11 6 21c0 6 3 10 7 12v7h22v-7c4-2 7-6 7-12C42 11 35 4 24 4z" fill="#fff"/><circle cx="17" cy="22" r="5" fill="#a1158c"/><circle cx="31" cy="22" r="5" fill="#a1158c"/><path d="M21 31l3-5 3 5z" fill="#a1158c"/></svg>`,
  bolt: () => `<svg viewBox="0 0 48 48"><path d="M28 2L8 28h14l-4 18 22-28H26z" fill="#fff4b8"/></svg>`,
  map: () => `<svg viewBox="0 0 48 48"><path d="M4 10l13-5 14 5 13-5v33l-13 5-14-5-13 5z" fill="#d9fff8"/><path d="M17 5v33M31 10v33" stroke="#10b6a8" stroke-width="2"/><circle cx="36" cy="20" r="4" fill="#ff4fa3"/></svg>`,
  shield: () => `<svg viewBox="0 0 42 46"><path d="M21 2l18 7v13c0 11-8 19-18 22C11 41 3 33 3 22V9z" fill="#ffcc33" stroke="#c9900a" stroke-width="2.5"/><path d="M21 7l13 5v10c0 8-6 14-13 16" fill="#ffe58a" opacity=".55"/></svg>`,
};
const starsHTML = (n, cls = 'stars') => `<span class="${cls}">${[1, 2, 3].map(i => IC.star(i <= n)).join('')}</span>`;
const STARS = { gold: 3, silber: 2, bronze: 1 };
const starsOf = rid => STARS[S.medals[rid]] || 0;
const BOSS = {
  1: { n: 'Summen-Golem', c: '#ff8a3d', d: '#b4501a', sym: 'Σ' },
  2: { n: 'Funktions-Hydra', c: '#8b6cff', d: '#4f33c4', sym: 'f(x)' },
  3: { n: 'Polynom-Krake', c: '#2ec4b6', d: '#167d74', sym: 'p(z)' },
  4: { n: 'Vektor-Drache', c: '#ff4f6d', d: '#a8233b', sym: 'a×b' },
  5: { n: 'Leontief-Titan', c: '#3d8bff', d: '#1c4fa8', sym: 'I−A' },
  6: { n: 'Eigen-Phantom', c: '#d35cff', d: '#7d24a8', sym: 'λ' },
};
const EXB = n => ['k2501', 'k2502', 'k2507', 'k2602'].map(e => e + '_A' + n);
const REGBOSS = {
  w1: { n: 'Workspace-Wächter', c: '#7a8cff', d: '#3e4ab8', sym: '>>', shape: 5, phases: ['w1_grund'] },
  w2: Object.assign({ shape: 1, phases: EXB(1) }, BOSS[1]),
  w3: { n: 'Zinseszins-Zyklop', c: '#ffb020', d: '#a66a00', sym: 'qⁿ', shape: 1, phases: ['u_a1d_1', 'u_a1d_2'] },
  w4: { n: 'Betrags-Basilisk', c: '#62d26f', d: '#2a7d35', sym: '|x|', shape: 4, phases: ['u_a2a', 'u_a3b'] },
  w5: Object.assign({ shape: 2, phases: EXB(2) }, BOSS[2]),
  w6: { n: 'Imaginär-Irrlicht', c: '#5ee7ff', d: '#1d8aa3', sym: 'i', shape: 6, phases: ['u_a8'] },
  w7: Object.assign({ shape: 3, phases: EXB(3) }, BOSS[3]),
  w8: Object.assign({ shape: 4, phases: EXB(4) }, BOSS[4]),
  w9: { n: 'Rang-Riese', c: '#c9a27a', d: '#7a5a3a', sym: 'rank', shape: 5, phases: ['u_a14', 'u_a13'] },
  w10: Object.assign({ shape: 5, phases: EXB(5) }, BOSS[5]),
  w11: Object.assign({ shape: 6, phases: EXB(6) }, BOSS[6]),
  w12: { n: 'Newton-Nekromant', c: '#ff6a3d', d: '#a3300f', sym: "f'", shape: 2, phases: ['u_a18_1', 'u_a18_2', 'u_a18_3'] },
  w13: { n: 'Elastizitäts-Echse', c: '#9be15d', d: '#4f8a22', sym: 'ε', shape: 4, phases: ['u_a20'] },
  w14: { n: 'Simplex-Sphinx', c: '#e8c46a', d: '#9a7a2a', sym: 'max', shape: 1, phases: [], quiz: true },
};
const PHASEOF = {};
for (const w in REGBOSS) REGBOSS[w].phases.forEach((rid, k) => { if (RX[rid]) PHASEOF[rid] = { w, k }; });
function monster(key, cls = 'monster') {
  const b = typeof key === 'number' ? Object.assign({ shape: key }, BOSS[key]) : REGBOSS[key];
  const nr = b.shape;
  const extra = {
    1: `<rect x="22" y="22" width="76" height="70" rx="14" fill="${b.c}"/>`,
    2: `<path d="M30 40c-10-14-8-30 0-34 6 6 4 20 6 26M90 40c10-14 8-30 0-34-6 6-4 20-6 26" stroke="${b.c}" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="58" rx="40" ry="36" fill="${b.c}"/>`,
    3: `<path d="M26 80c-6 14-14 16-18 12M44 88c0 12-6 18-12 18M76 88c0 12 6 18 12 18M94 80c6 14 14 16 18 12" stroke="${b.c}" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="52" rx="40" ry="40" fill="${b.c}"/>`,
    4: `<path d="M20 50L2 26l26 10zM100 50l18-24-26 10z" fill="${b.d}"/><ellipse cx="60" cy="56" rx="40" ry="38" fill="${b.c}"/><path d="M40 18l6 12-12-2zM80 18l-6 12 12-2z" fill="${b.d}"/>`,
    5: `<rect x="16" y="20" width="88" height="74" rx="8" fill="${b.c}"/><rect x="10" y="40" width="10" height="34" rx="4" fill="${b.d}"/><rect x="100" y="40" width="10" height="34" rx="4" fill="${b.d}"/>`,
    6: `<path d="M20 60c0-30 18-48 40-48s40 18 40 48v34l-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 8z" fill="${b.c}"/>`,
  }[nr];
  return `<svg class="${cls}" viewBox="0 0 120 110" aria-hidden="true"><g class="body">${nr === 1 || nr === 5 ? '' : `<path d="M38 22l-8-16 18 10zM82 22l8-16-18 10z" fill="${b.d}"/>`}${extra}
    <ellipse cx="60" cy="74" rx="22" ry="13" fill="rgba(255,255,255,.22)"/><text x="60" y="80" text-anchor="middle" font-family="JetBrains Mono,monospace" font-weight="700" font-size="${b.sym.length > 2 ? 13 : 18}" fill="#fff">${b.sym}</text>
    <circle cx="44" cy="46" r="11" fill="#fff"/><circle cx="76" cy="46" r="11" fill="#fff"/><circle cx="46" cy="48" r="5" fill="#140f33"/><circle cx="74" cy="48" r="5" fill="#140f33"/>
    <path d="M36 33l14 6M84 33l-14 6" stroke="#140f33" stroke-width="4" stroke-linecap="round"/>
    <path d="M46 60h28l-4 6-5-5-5 5-5-5-5 5z" fill="#fff"/></g></svg>`;
}
function ring(p, size = 104, col = '#ffcc33') {
  const r = size / 2 - 5, C = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="#2a2066" stroke-width="7" fill="none"/>${p > 0 ? `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="${C * p} ${C}"/>` : ''}</svg>`;
}

/* ================= Hilfen ================= */
let toastT;
function toast(html) { const t = $('#toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1600); }
function renderMath(el) { if (window.renderMathInElement) { try { renderMathInElement(el, { delimiters: [{ left: '$', right: '$', display: false }], throwOnError: false, strict: false }); } catch (e) {} } }
window.__katexReady = () => document.querySelectorAll('.tx').forEach(renderMath);
const inlineCode = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
function paraHTML(p) { if (p.startsWith('|')) return '<table>' + p.split('\n').map(l => '<tr>' + l.replace(/^\||\|$/g, '').split('|').map(c => `<td>${esc(c.trim())}</td>`).join('') + '</tr>').join('') + '</table>'; return p.includes('[BILD]') ? '' : `<p>${esc(p)}</p>`; }
function briefHTML(r) {
  const th = r.theory && r.theory.length ? `<details><summary>Lösungsweg von Hand</summary><div class="tx">${r.theory.map(paraHTML).join('')}</div></details>` : '';
  return `<details class="brief" open><summary><b>${esc(r.t)}</b><span class="tag">${PHASEOF[r.id] ? 'ENDBOSS' : 'MISSION'}</span></summary><div class="tx">${(r.task || []).map(paraHTML).join('')}${r.img ? `<img src="img/${r.img}" alt="Abbildung zur Aufgabe" loading="lazy">` : ''}${r.note ? `<div class="note">${esc(r.note)}</div>` : ''}${th}</div></details>`;
}
const fmtTime = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const fmtP = p => (Math.round(p * 10) / 10).toString().replace('.', ',');
const fmtH = sec => sec < 3600 ? Math.max(1, Math.round(sec / 60)) + ' Min.' : (Math.round(sec / 360) / 10).toString().replace('.', ',') + ' Std.';

/* ================= Lernzeit ================= */
function tsec(id) {
  if (id.includes('#')) { const [r, i] = id.split('#'); return RX[r].steps[+i].k === 'scaf' ? 25 : 18; }
  return QX[id] ? 10 : CX[id] ? 35 : 8;
}
function remaining(ids) { let s = 0; for (const id of ids) { const c = S.cards[id], need = 3 - Math.min(3, c ? c.s : 0); if (need > 0) s += need * tsec(id) * 1.3; } return s; }
const allIds = () => D.worlds.flatMap(w => worldCards(w.id));
const examIds = () => D.recipes.filter(r => r.exam).flatMap(r => askedIdx(r).map(i => stepId(r, i)));

/* ================= HUD ================= */
function hud() {
  const lv = level(S.xp), sk = shownStreak();
  return `<header class="hud"><div class="wrap">
    <button class="logo" data-go="home">MATLAB QUEST<small>Mathe 1 · WiMa</small></button>
    <button class="shield" data-go="home" title="Level ${lv.L} · zurück in die Welt" aria-label="Level ${lv.L}, zurück in die Welt">${IC.shield()}<b>${lv.L}</b></button>
    <div class="xp"><small>${esc(lv.title)} · ${lv.cur}/${lv.need} XP</small><div class="xpbar"><i style="width:${Math.round(lv.p * 100)}%"></i></div></div>
    <span class="sp"></span>
    <span class="pill" title="Tage in Folge gelernt">${IC.flame(sk ? '#ff8a3d' : '#4a4290')}${sk}</span>
    <button class="icon" data-go="menu" aria-label="Menü">${IC.menu()}</button>
    <button class="icon" data-go="trophies" aria-label="Trophäen">${IC.cup()}</button>
    <button class="icon" data-go="lex" aria-label="Befehle">${IC.book()}</button>
    <button class="icon" data-go="settings" aria-label="Einstellungen">${IC.gear()}</button>
  </div></header>`;
}

/* ================= Start ================= */
function dueIds() { const t = now(); return Object.keys(S.cards).filter(id => S.cards[id].d <= t && validId(id)); }
function validId(id) { if (id.includes('#')) { const [r, i] = id.split('#'); return RX[r] && RX[r].steps[+i] && asked(RX[r], RX[r].steps[+i]); } return QX[id] || CX[id] || LX[id]; }
const WIDX = Object.fromEntries(D.worlds.map((w, i) => [w.id, i]));
const spotsOf = w => recipesOf(w).filter(r => !PHASEOF[r.id]);
function bossBeaten(w) { const b = REGBOSS[w]; return b.quiz ? !!S.qboss[w] : b.phases.some(p => S.medals[p]); }
function bossDone(w) { const b = REGBOSS[w]; return b.quiz ? !!S.qboss[w] : b.phases.every(p => S.medals[p]); }
function bossReady(w) { return S.set.unlock || spotsOf(w).every(r => S.medals[r.id]); }
function regionOpen(w) { const k = WIDX[w]; return k === 0 || S.set.unlock || bossBeaten(D.worlds[k - 1].id); }
function unlocked(r) {
  if (S.set.unlock || S.medals[r.id]) return true;
  if (!regionOpen(r.w)) return false;
  return PHASEOF[r.id] ? bossReady(r.w) : true;
}
function nextRecipe() { for (const w of D.worlds) { if (!regionOpen(w.id)) break; for (const r of spotsOf(w.id).concat(REGBOSS[w.id].phases.map(p => RX[p]))) if (r && !S.medals[r.id] && unlocked(r)) return r; } return null; }
function mapHTML(nodes) {
  const X = [50, 76, 50, 24], STEP = 178, TOP = 70;
  const pts = nodes.map((n, i) => [X[i % 4], TOP + i * STEP]);
  const H = TOP + (nodes.length - 1) * STEP + 130;
  let d = `M${pts[0][0]} ${pts[0][1]}`, dDone = '';
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const seg = ` C${x0} ${y0 + STEP / 2} ${x1} ${y1 - STEP / 2} ${x1} ${y1}`;
    d += seg; if (nodes[i - 1].done) dDone += `M${x0} ${y0}` + seg;
  }
  return `<div class="map" style="height:${H}px"><svg class="road" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">
      <path d="${d}" stroke="#0c0826" stroke-width="26" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round"/>
      <path d="${d}" stroke="#2a2066" stroke-width="18" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round"/>
      ${dDone ? `<path d="${dDone}" stroke="#ffcc33" stroke-width="8" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round" opacity=".85"/>` : ''}
    </svg>${nodes.map((n, i) => `<div class="node" style="left:${pts[i][0]}%;top:${pts[i][1]}px">${n.html}</div>`).join('')}</div>`;
}
function home() {
  const due = dueIds().length, nr = nextRecipe(), Q = quests();
  const rem = remaining(allIds()), remE = remaining(examIds()), daily = S.set.daily;
  const cur = nr ? nr.w : null;
  const nodes = D.worlds.map((w, i) => {
    const m = mastery(worldCards(w.id)), full = m >= .999;
    return { done: m >= .5, html: `<button class="orb ${full ? 'full' : w.id === cur ? 'cur' : ''}" data-world="${w.id}" aria-label="Welt ${i + 1}: ${esc(w.t)}">${ring(m)}${i + 1}</button><span class="lbl">${esc(w.t)}<small>${Math.round(m * 100)} % gemeistert</small></span>` };
  });
  app.innerHTML = hud() + `<div class="wrap home">
    <button class="btn go" data-go="home" style="justify-self:start">← Zurück in die Welt</button>
    <section class="panel quests" aria-label="Tagesquests">
      <div class="qhead"><h2 class="h2">TAGESQUESTS</h2><span class="mut" style="font-size:13px">Heute ${S.lastDay === today() ? S.todayXP : 0} XP</span></div>
      ${Q.list.map(q => `<div class="qrow ${q.have >= q.goal ? 'done' : ''}"><span class="ck">${q.have >= q.goal ? '✓' : ''}</span><div><span class="qt">${esc(QUESTS[q.k].t(q.goal))}</span><div class="qb"><i style="width:${q.have / q.goal * 100}%"></i></div></div><span class="rw">+30 XP</span></div>`).join('')}
      <div class="chest">${IC.chest(Q.chest)}<span>${Q.chest ? 'Truhe für heute geöffnet. Morgen gibt es neue Quests.' : 'Schaff alle drei Quests und öffne die Truhe: +60 XP.'}</span></div>
    </section>
    <section class="modes">
      <button class="mode m1" data-go="review">${IC.sword()}<span class="badge">${due ? due + ' FÄLLIG' : 'MIX'}</span><b>WIEDERHOLEN</b><span>${due ? 'Fällige Karten aus allen Welten' : '15 Karten aus deinen Welten'}</span></button>
      ${nr ? `<button class="mode m4" data-run="${nr.id}">${IC.map()}<span class="badge">NEU</span><b>WEITER</b><span>${esc(nr.t)}</span></button>` : ''}
      <button class="mode m2" data-go="arena">${IC.skull()}<b>BOSS-ARENA</b><span>Echte Klausuren, 90 Min., echte Punkte</span></button>
      <button class="mode m3" data-go="blitz">${IC.bolt()}<span class="badge">REKORD ${S.best.blitz}</span><b>BLITZ</b><span>60 Sekunden, so viele wie möglich</span></button>
    </section>
    <section class="panel timep" aria-label="Lernzeit">
      <div><h2 class="h2">BIS ALLES SITZT</h2><span class="n">${rem ? 'ca. ' + fmtH(rem) : 'Geschafft'}</span><span>${rem ? `bei <select id="daily" aria-label="Minuten pro Tag">${[20, 30, 45, 60, 90, 120].map(m => `<option value="${m}" ${m === daily ? 'selected' : ''}>${m} Min.</option>`).join('')}</select> pro Tag rund ${Math.max(2, Math.ceil(rem / 60 / daily))} Tage` : 'Jede Karte sitzt. Halte sie mit Wiederholen frisch.'}</span></div>
      <div><h2 class="h2">KLAUSURFIT</h2><span class="n">${remE ? 'ca. ' + fmtH(remE) : 'Bereit'}</span><span>${remE ? `nur die 24 Klausuraufgaben (Bosse), rund ${Math.max(2, Math.ceil(remE / 60 / daily))} Tage` : 'Alle Klausurzeilen sitzen.'}</span></div>
    </section>
    <h2 class="h2" style="margin-top:8px">LEVELLISTE</h2><p class="mut" style="margin:-8px 0 0;font-size:14px">Alle Gebiete als Liste, falls du nicht laufen willst.</p>
    ${mapHTML(nodes)}
    <p class="mut" style="font-size:13px;text-align:center">Dein Spielstand liegt nur in diesem Browser. Sichern und auf andere Geräte übertragen: Einstellungen. · <a href="../" style="color:inherit">Zum Dashboard</a></p>
  </div>`;
  const sel = $('#daily'); if (sel) sel.onchange = e => { S.set.daily = +e.target.value; save(); home(); };
}

/* ================= Welt ================= */
function world(wid) {
  const w = WX[wid], rs = recipesOf(wid), idx = D.worlds.indexOf(w);
  const q = D.quiz.filter(x => x.w === wid).length, c = D.calc.filter(x => x.w === wid).length, l = D.lex.filter(x => x.w === wid).length;
  const m = mastery(worldCards(wid)), nr = rs.find(r => !S.medals[r.id] && unlocked(r));
  const nodes = rs.map((r, k) => {
    const un = unlocked(r), st = starsOf(r.id), boss = !!PHASEOF[r.id];
    const label = boss ? `${REGBOSS[r.w].n}<small>${r.exam ? esc(r.exam.name) : 'Phase ' + (PHASEOF[r.id].k + 1)}</small>` : `${esc(r.t.replace(/ · Teil (\d+)\/(\d+)/, ' ($1/$2)'))}`;
    return { done: !!S.medals[r.id], html: `<button class="orb ${boss ? 'bossorb' : ''} ${!un ? 'lock' : r === nr ? 'cur' : st === 3 ? 'full' : ''}" data-level="${r.id}" ${un ? '' : 'aria-disabled="true"'} aria-label="${esc(r.t)}">${un ? '' : ''}${!un ? IC.lock() : boss ? monster(r.w, 'face') : (k + 1)}</button>${starsHTML(st)}<span class="lbl ${boss ? 'boss' : ''}">${label}</span>` };
  });
  app.innerHTML = hud() + `<div class="wrap">
    <div class="whead"><span class="big">${idx + 1}</span><div><button class="back" data-go="menu">← Menü</button><h1>${esc(w.t)}</h1><span class="mut">${Math.round(m * 100)} % gemeistert · ${rs.length} Level</span></div></div>
    <div class="stations">
      <button class="st" data-mode="quiz" data-w="${wid}"><b>QUIZ</b><span>${q} Fragen</span></button>
      <button class="st" data-mode="lexq" data-w="${wid}"><b>BEFEHLE</b><span>${l} Befehle</span></button>
      ${c ? `<button class="st" data-mode="calc" data-w="${wid}"><b>RECHNEN</b><span>${c} Ergebnisse</span></button>` : ''}
      ${rs.length ? `<button class="st" data-mode="mixw" data-w="${wid}"><b>TRAINING</b><span>schwache Zeilen</span></button>` : ''}
      ${REGBOSS[wid].quiz ? `<button class="st" data-boss="${wid}"><b style="color:var(--pink)">ENDBOSS</b><span>${esc(REGBOSS[wid].n)}</span></button>` : ''}
    </div>
    ${rs.length ? mapHTML(nodes) : '<p class="mut" style="margin:30px 0">In dieser Welt gibt es keine Code-Level, nur Theorie. Spiel Quiz und Befehle.</p>'}
    <div style="height:40px"></div></div>`;
}
function openSheet(html) {
  closeSheet();
  const el = document.createElement('div');
  el.innerHTML = `<div class="dim" data-closesheet></div><div class="sheet" role="dialog">${html}</div>`;
  el.id = 'sheet'; document.body.appendChild(el);
  el.addEventListener('click', onClick);
}
function bossSheet(w) {
  const b = REGBOSS[w], ready = bossReady(w), sp = spotsOf(w), done = sp.filter(r => S.medals[r.id]).length;
  snd(ready ? 'hit' : 'tap');
  const phases = b.quiz ? `<button class="btn boss" data-qboss="${w}" ${ready ? '' : 'disabled'}>Kampf starten<small style="display:block;font-weight:600;font-size:12px">Quiz mit 3 Herzen</small></button>`
    : b.phases.map((p, k) => { const r = RX[p]; return `<button class="btn ${S.medals[p] ? '' : 'boss'}" data-run="${p}" ${unlocked(r) ? '' : 'disabled'} style="justify-content:space-between"><span>Phase ${k + 1}${r.exam ? ' · ' + esc(r.exam.name) : ''}</span>${starsHTML(starsOf(p))}</button>`; }).join('');
  openSheet(`<div class="row" style="flex-wrap:nowrap">${monster(w)}<div><span class="src">ENDBOSS · ${esc(WX[w].t.toUpperCase())}</span><h3>${esc(b.n)}</h3>
    <span class="mut">${bossDone(w) ? 'Vollständig besiegt.' : bossBeaten(w) ? 'Das Tor ist offen. Besiege die restlichen Phasen für die Krone.' : ready ? 'Besiege eine Phase, dann öffnet sich das Tor.' : `Erst alle Übungsplätze dieses Gebiets schaffen: ${done}/${sp.length}.`}</span></div></div>
    <div style="display:grid;gap:10px">${phases}</div>
    <span class="mut" style="font-size:13px">${b.quiz ? 'Jede falsche Antwort kostet ein Herz.' : '5 Herzen pro Phase. Jede richtige Zeile ist ein Treffer.'}</span>`);
}
function levelSheet(rid) {
  const r = RX[rid];
  if (PHASEOF[rid]) return bossSheet(r.w);
  if (!unlocked(r)) { snd('bad'); return toast(regionOpen(r.w) ? 'Erst das Level davor schaffen' : 'Dieses Gebiet ist noch hinter einem Tor'); }
  snd('tap');
  const boss = r.exam ? BOSS[r.exam.nr] : null, n = askedIdx(r).length;
  closeSheet();
  const el = document.createElement('div');
  el.innerHTML = `<div class="dim" data-closesheet></div><div class="sheet" role="dialog" aria-label="${esc(r.t)}">
    <div class="row" style="justify-content:space-between;flex-wrap:nowrap">${boss ? monster(r.exam.nr) : ''}<div style="flex:1"><span class="src">${boss ? 'BOSS · ' + esc(boss.n.toUpperCase()) : esc(r.src)}</span><h3>${esc(r.t)}</h3><span class="mut">${n} Zeilen · ${Math.round(recMastery(r) * 100)} % sitzen</span></div>${starsHTML(starsOf(rid))}</div>
    <div class="modes3">
      <button class="btn ${boss ? 'boss' : 'go'}" data-run="${rid}">Kämpfen<small>ganze Zeilen</small></button>
      <button class="btn" data-run="${rid}" data-gap="1">Lücke<small>nur Befehle</small></button>
      <button class="btn" data-puzzle="${rid}">Puzzle<small>Reihenfolge</small></button>
    </div>
    <span class="mut" style="font-size:13px">5 Herzen. Jede falsche Zeile kostet eins. 3 Sterne gibt es ohne Fehler, 2 Sterne mit höchstens 2 Fehlern.</span>
  </div>`;
  el.id = 'sheet'; document.body.appendChild(el);
  el.addEventListener('click', onClick);
}
function closeSheet() { const s = $('#sheet'); if (s) s.remove(); }

/* ================= Sessions ================= */
let SES = null, TIMER = null;
function start(items, o = {}) {
  closeSheet(); clearInterval(TIMER); if (window.stopWorld) stopWorld(); if (window.closeTravel) closeTravel();
  if (!items.length) { toast('Hier gibt es gerade nichts zu üben'); return; }
  SES = { items, i: 0, o, ok: 0, bad: 0, combo: 0, best: 0, xp: 0, wrong: [], done: {}, state: null, pts: 0, byTask: {}, t0: now(), hearts: o.hearts || null, open: {} };
  if (o.timer) { SES.end = now() + o.timer * 1000; TIMER = setInterval(tick, 1000); }
  window.scrollTo(0, 0); render();
}
function tick() {
  if (!SES || !SES.end || SES.finished) return clearInterval(TIMER);
  const left = SES.end - now(); const el = $('#clock'); if (el) el.textContent = fmtTime(left);
  if (left <= 0) { clearInterval(TIMER); finish(); }
}
function shud() {
  const n = SES.items.length, it = SES.items[SES.i];
  return `<div class="shud"><div class="wrap"><button class="x" data-quit aria-label="Beenden">×</button>
    ${SES.hearts !== null ? `<span class="hearts" aria-label="${SES.hearts} Herzen">${Array.from({ length: SES.o.hearts || 5 }, (_, j) => j + 1).map(k => IC.heart(k > SES.hearts ? 'lost' + (k === SES.hearts + 1 && SES.lostNow ? ' now' : '') : '')).join('')}</span>` : ''}
    <div class="sprog" aria-label="Fortschritt"><i style="width:${SES.i / n * 100}%"></i></div>
    ${SES.end ? `<span class="clock" id="clock">${fmtTime(SES.end - now())}</span>` : ''}
    ${SES.o.exam ? `<span class="combo">${fmtP(SES.pts)} P</span>` : `<span class="combo">${SES.combo >= 2 ? IC.flame() + SES.combo : ''}</span>`}
    <button class="icon" data-sound aria-label="Ton an oder aus">${IC.sound(S.set.sound)}</button>
  </div></div>`;
}
function render() {
  if (SES.i >= SES.items.length) return finish();
  const it = SES.items[SES.i];
  let body = it.t === 'step' ? stepView(it) : it.t === 'calc' ? calcView(it) : it.t === 'puzzle' ? puzzleView(it) : mcView(it);
  if (SES.o.quizBoss) { const w = SES.o.quizBoss, n = SES.items.length; body = `<div class="bosspanel ${SES.hit ? 'hit' : ''}">${monster(w)}<div><span class="name">${esc(REGBOSS[w].n.toUpperCase())}</span><div class="hp"><i style="width:${(1 - SES.ok / n) * 100}%"></i></div><small>${n - SES.ok} von ${n} HP</small></div></div>` + body; }
  app.innerHTML = shud() + `<div class="wrap sbody">${body}</div>${SES.over === 'gameover' ? gameOverHTML() : ''}`;
  SES.lostNow = false; SES.hit = false;
  app.querySelectorAll('.tx').forEach(renderMath);
  const br = $('details.brief');
  if (br && it.r) { if (SES.open[it.r] !== undefined) br.open = SES.open[it.r]; br.querySelector('summary').addEventListener('click', () => { SES.open[it.r] = !br.open; }); }
  const inp = $('#inp'); if (inp && !SES.over) { inp.focus({ preventScroll: true }); autosize(inp); }
  const ctx = $('.ctx'); if (ctx) ctx.scrollTop = ctx.scrollHeight;
}
function autosize(t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; }
function award(ok, base) {
  if (ok) {
    SES.ok++; SES.combo++; SES.best = Math.max(SES.best, SES.combo);
    if (SES.combo > S.best.combo) S.best.combo = SES.combo;
    if (SES.combo >= 2) qEvent('combo', SES.combo, true);
    const mult = 1 + Math.min(2, Math.floor(SES.combo / 5) * .5), x = Math.round(base * mult);
    SES.xp += x; addXP(x); snd('ok'); return x;
  }
  SES.bad++; SES.combo = 0; snd('bad'); return 0;
}
function loseHeart() {
  if (SES.hearts === null) return;
  SES.hearts--; SES.lostNow = true;
  document.body.classList.remove('flashbad'); void document.body.offsetWidth; document.body.classList.add('flashbad');
  if (SES.hearts <= 0) SES.over = 'gameover';
}
function gameOverHTML() {
  return `<div class="over"><div class="card"><div class="title red">GAME OVER</div><div class="gohe">${IC.heart('')}</div>
    <p class="sub">Keine Herzen mehr. Alles, was du getippt hast, zählt trotzdem für deine Wiederholungen.</p>
    <div class="row"><button class="btn go" data-retry>Neu starten</button><button class="btn" data-continue>Ohne Sterne weiterspielen</button></div>
    <button class="back" data-go="${SES.o.back || 'home'}">Zur Karte</button></div></div>`;
}
function next() { SES.i++; SES.state = null; render(); }

/* ---------- Code-Zeile */
function contextLines(r, i, full) {
  const from = full ? 0 : Math.max(0, i - 6);
  let html = '', ln = 0;
  for (let j = 0; j < i; j++) {
    const s = r.steps[j], lines = s.a.split('\n');
    ln += (s.p && !s.c ? 1 : 0) + lines.length;
    if (j < from) continue;
    const st = SES.done[r.id + '#' + j];
    const cls = (!asked(r, s) ? 'given' : st === 'ok' ? 'ok' : st === 'bad' ? 'bad' : '') + (SES.just === r.id + '#' + j ? ' just' : '');
    if (s.p && !s.c) html += `<div class="ln cm"><span class="g">${ln - lines.length}</span><span class="c">% ${esc(s.p)}${s.pts ? ` [${s.pts} ${s.pts === 1 ? 'Punkt' : 'Punkte'}]` : ''}</span></div>`;
    lines.forEach((l, k) => html += `<div class="ln ${cls}"><span class="g">${ln - lines.length + k + 1}</span><span class="c">${hl(l)}</span></div>`);
  }
  return { html, ln };
}
function bossPanel(r) {
  const ph = PHASEOF[r.id]; if (!ph) return '';
  const b = REGBOSS[ph.w], all = askedIdx(r), hit = all.filter(i => SES.done[stepId(r, i)] === 'ok').length;
  return `<div class="bosspanel ${SES.hit ? 'hit' : ''}">${monster(ph.w)}<div><span class="name">${esc(b.n.toUpperCase())}</span><div class="hp"><i style="width:${(1 - hit / all.length) * 100}%"></i></div><small>${all.length - hit} von ${all.length} HP · jede richtige Zeile ist ein Treffer</small></div></div>`;
}
function stepView(it) {
  const r = RX[it.r], s = r.steps[it.i], full = !!(SES.o.full || SES.o.exam);
  const { html, ln } = contextLines(r, it.i, full);
  const gap = it.mode === 'gap' ? makeGap(r, it.i) : null;
  const st = SES.state || {};
  let mission;
  if (s.p && !s.c) mission = `% ${s.p}${s.pts ? ` [${s.pts} ${s.pts === 1 ? 'Punkt' : 'Punkte'}]` : ''}`;
  else if (s.p) mission = full ? '% nächste Zeile zum selben Kommentar' : `% ${s.p} (Fortsetzung)`;
  else mission = '% nächste Zeile';
  const nr = ln + (s.p && !s.c ? 2 : 1);
  const multi = s.k === 'scaf' || s.a.includes('\n'), fix = st.phase === 'fix';
  let fb = '';
  if (fix || st.phase === 'shown') {
    const ans = gap ? gap.ans : s.a;
    fb = `<div class="fb bad"><span class="lab">${st.phase === 'shown' ? 'LÖSUNG' : 'DANEBEN'}</span>${st.user ? `<pre>Du: ${esc(st.user)}</pre>` : ''}<pre>Richtig: ${st.user && !multi ? diffMark(st.user, ans) : esc(ans)}</pre>${s.n ? `<div class="mut" style="margin-top:6px">Kommentar im Original: ${esc(s.n)}</div>` : ''}${SES.o.exam ? '' : '<div style="margin-top:6px">Tipp die richtige Zeile einmal ab, dann geht es weiter.</div>'}</div>`;
  }
  if (st.phase === 'hint') {
    const fns = [...new Set((s.a.match(/\b[A-Za-z_]\w*(?=\s*\()/g) || []).filter(f => LEXNAMES.has(f)))];
    fb = `<div class="fb tip"><span class="lab">TIPP</span>${fns.length ? 'Du brauchst ' + fns.map(f => `<code>${esc(f)}</code>`).join(', ') + '.' : 'Die Zeile beginnt mit <code>' + esc(s.a.slice(0, Math.max(3, Math.ceil(s.a.length / 4)))) + '</code>.'} ${multi ? 'Mehrere Zeilen, Reihenfolge egal.' : ''} Mit Tipp gibt es keinen Treffer für die Kombo.</div>`;
  }
  return `${bossPanel(r)}${briefHTML(r)}
  <div class="script"><div class="bar3"><i></i><i></i><i></i><span>${esc(r.id)}.mlx</span></div>
    <div class="ctx">${html}</div>
    <div class="ln mission"><span class="g">${s.p && !s.c ? nr - 1 : ''}</span><span class="c">${esc(mission)}</span></div>
    <div class="ln cur"><span class="g">${nr}</span><span class="c">${gap ? `<div class="gaptpl">${esc(gap.pre)}<span class="blank">____</span>${esc(gap.post)}</div>` : ''}<textarea id="inp" class="inp ${fix ? 'wrong' : ''}" rows="${multi ? 3 : 1}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" placeholder="${fix ? 'richtige Zeile abtippen' : gap ? 'fehlenden Teil eintippen' : multi ? 'mehrere Zeilen, Umschalt+Enter für neue Zeile' : 'Zeile tippen, Enter feuert'}" aria-label="Deine MATLAB-Zeile"></textarea></span></div>
  </div>
  <div class="syms">${['(', ')', '[', ']', "'", ';', '=', '.', '*', '^', ':', ',', '/', '_', '\\', '~', '&', '|'].map(c => `<button data-sym="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  ${fb}
  <div class="ctrl">
    <button class="btn ${PHASEOF[r.id] ? 'boss' : 'go'}" data-check>${fix ? 'Prüfen' : PHASEOF[r.id] ? 'Angreifen' : 'Prüfen'}</button>
    ${fix && !SES.o.exam ? '<button class="btn" data-override>War doch richtig</button><button class="btn ghost" data-skip>Weiter ohne Abtippen</button>' : ''}
    ${!fix && !SES.o.exam && st.phase !== 'shown' ? '<button class="btn" data-hint>Tipp</button><button class="btn ghost" data-show>Lösung zeigen</button>' : ''}
    ${SES.o.exam && !fix ? '<button class="btn ghost" data-show>Weiß ich nicht</button>' : ''}
    ${SES.o.exam && fix ? '<button class="btn" data-skip>Weiter</button>' : ''}
  </div>`;
}
function checkStep(user) {
  const it = SES.items[SES.i], r = RX[it.r], s = r.steps[it.i];
  const gap = it.mode === 'gap' ? makeGap(r, it.i) : null;
  const ok = gap ? normLine(user) === normLine(gap.ans) : sameCode(user, s.a, s.k);
  const st = SES.state || {}, id = stepId(r, it.i);
  if (st.phase === 'fix' || st.phase === 'shown') { if (ok) { snd('tap'); next(); } else { $('#inp').classList.add('wrong'); toast('Noch nicht identisch'); } return; }
  if (!user.trim()) return;
  if (ok) {
    const first = !st.hinted;
    grade(id, first); SES.done[id] = first ? 'ok' : 'bad'; SES.just = id;
    if (SES.o.exam) { const p = SES.o.pts[id] || 0; SES.pts += p; addTask(it.r, p); }
    if (first) { S.stats.lines++; qEvent('lines'); if (PHASEOF[r.id]) { SES.hit = true; snd('hit'); } }
    const x = award(first, gap ? 5 : 10);
    if (!first) SES.wrong.push(it);
    toast(first ? `<span class="xpf">+${x} XP</span>${SES.combo >= 5 && SES.combo % 5 === 0 ? ' · KOMBO ' + SES.combo : ''}` : 'Richtig, mit Tipp');
    next();
  } else {
    grade(id, false); SES.done[id] = 'bad'; award(false); SES.wrong.push(it); loseHeart();
    if (SES.o.exam) addTask(it.r, 0);
    SES.state = { phase: 'fix', user }; render();
  }
}
function addTask(rid, p) { const t = SES.byTask[rid] || (SES.byTask[rid] = { p: 0 }); t.p += p; }

/* ---------- Multiple Choice */
function mcData(it) {
  if (it.t === 'quiz') { const q = QX[it.id]; return { q: q.q, opts: q.o, right: 0, e: q.e, src: q.src, mono: q.o.every(o => o.length < 60 && /[()=;\\]/.test(o)) }; }
  const l = LX[it.id];
  if (!it.dis) { const pool = D.lex.filter(x => x.id !== l.id && x.n !== l.n); it.dis = shuffle(pool.filter(x => x.w === l.w)).concat(shuffle(pool.filter(x => x.w !== l.w))).slice(0, 3).map(x => x.id); }
  const dis = it.dis.map(id => LX[id]);
  if (it.dir === 'name') return { q: `Welcher Befehl passt? ${l.d}`, opts: [l.n].concat(dis.map(x => x.n)), right: 0, e: 'So sieht er im Skript aus:', mono: true, code: l.s };
  return { q: `Was macht <code>${esc(l.s.split('\n')[0])}</code>?`, html: true, opts: [l.d].concat(dis.map(x => x.d)), right: 0, e: '' };
}
function mcView(it) {
  const d = mcData(it);
  if (!SES.state) SES.state = { order: shuffle(d.opts.map((_, i) => i)) };
  const st = SES.state, answered = st.picked !== undefined;
  const top = SES.o.blitz ? `<div class="blitzbig"><span class="src">BLITZ</span><b>${SES.xp} P</b></div>` : (d.src ? `<span class="src">${esc(d.src.toUpperCase())}</span>` : `<span class="src">${it.t === 'lex' ? 'BEFEHL' : 'QUIZ'}</span>`);
  return `${top}<p class="q">${d.html ? d.q : inlineCode(d.q)}</p>
  <div class="opts">${st.order.map((oi, k) => `<button class="opt ${d.mono ? 'mono-o' : ''} ${answered ? (oi === d.right ? 'right' : oi === st.picked ? 'wrong' : '') : ''}" data-opt="${oi}" ${answered ? 'disabled' : ''}><kbd>${k + 1}</kbd><span>${esc(d.opts[oi])}</span></button>`).join('')}</div>
  ${answered && !SES.o.blitz ? `<div class="fb ${st.picked === d.right ? 'ok' : 'bad'}"><span class="lab">${st.picked === d.right ? 'TREFFER' : 'DANEBEN'}</span>${inlineCode(d.e || '')}${d.code ? `<pre>${esc(d.code)}</pre>` : ''}</div><div class="ctrl"><button class="btn go" data-next>Weiter</button></div>` : ''}`;
}
function pickOpt(oi) {
  const it = SES.items[SES.i], d = mcData(it);
  if (!SES.state || SES.state.picked !== undefined) return;
  SES.state.picked = oi; const ok = oi === d.right;
  grade(it.id, ok); const x = award(ok, SES.o.blitz ? 4 : 6);
  if (ok) { S.stats.quiz++; qEvent('quiz'); if (SES.o.quizBoss) { SES.hit = true; snd('hit'); } } else { SES.wrong.push(it); loseHeart(); }
  if (SES.o.blitz) { render(); setTimeout(() => { if (SES && !SES.finished && SES.items[SES.i] === it) next(); }, ok ? 260 : 900); return; }
  if (ok) toast(`<span class="xpf">+${x} XP</span>`);
  render();
}

/* ---------- Rechnen */
function calcView(it) {
  const c = CX[it.id], st = SES.state || {};
  const hint = c.k === 'num' ? 'Zahl, Bruch oder sqrt(2)/2, -1+2i' : c.k === 'vec' ? 'Vektor wie [1; -2; 0.5]' + (c.set ? ', Reihenfolge egal' : '') : 'Matrix wie [0.5 0; 0.25 1]';
  return `<span class="src">${esc(c.src.toUpperCase())} · ERGEBNIS VORHERSAGEN</span><p class="q">${esc(c.q)}</p>
  ${c.img ? `<img class="cimg" src="img/${c.img}" alt="Abbildung">` : ''}
  <textarea id="inp" class="inp" rows="${c.k === 'mat' ? 3 : 1}" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="${hint}" aria-label="Deine Antwort" ${st.res !== undefined ? 'disabled' : ''}>${st.user ? esc(st.user) : ''}</textarea>
  <div class="syms">${['[', ']', ';', '-', '/', '.', 'sqrt(', 'i', '^', '(', ')'].map(x => `<button data-sym="${x}">${x}</button>`).join('')}</div>
  ${st.err ? `<div class="fb bad">${esc(st.err)}</div>` : ''}
  ${st.res !== undefined ? `<div class="fb ${st.res ? 'ok' : 'bad'}"><span class="lab">${st.res ? 'TREFFER' : 'DANEBEN'}</span>Erwartet: <code>${esc(fmtExpected(c))}</code><div style="margin-top:4px">${esc(c.e)}</div></div><div class="ctrl"><button class="btn go" data-next>Weiter</button>${!st.res ? '<button class="btn" data-calcoverride>War doch richtig</button>' : ''}</div>` : '<div class="ctrl"><button class="btn go" data-check>Prüfen</button><button class="btn ghost" data-calcshow>Weiß ich nicht</button></div>'}`;
}
function checkCalcIt(user, giveUp) {
  const it = SES.items[SES.i], c = CX[it.id];
  if (giveUp) { SES.state = { res: false, user: '' }; grade(c.id, false); award(false); SES.wrong.push(it); return render(); }
  if (!user.trim()) return;
  const r = checkCalc(c, user);
  if (r === null) { SES.state = { err: 'Das kann ich nicht lesen. Nimm den Punkt als Dezimaltrenner und Schreibweisen wie sqrt(3)/2, 1/4, -1+2i oder [1; 2].' }; render(); $('#inp').value = user; return; }
  SES.state = { res: r, user }; grade(c.id, r); const x = award(r, 8);
  if (!r) { SES.wrong.push(it); loseHeart(); } else { if (SES.o.quizBoss) SES.hit = true; S.stats.calc++; qEvent('calc'); toast(`<span class="xpf">+${x} XP</span>`); }
  render();
}

/* ---------- Puzzle */
function puzzleItems(r) {
  const idx = askedIdx(r).filter(i => r.steps[i].k === 'code' && !r.steps[i].a.includes('\n') && !/^(clear|end|else)$/.test(r.steps[i].a));
  const out = [];
  for (let k = 0; k + 4 <= idx.length; k += 6) out.push({ t: 'puzzle', r: r.id, idx: idx.slice(k, k + 6) });
  return out.filter(p => new Set(p.idx.map(i => normLine(r.steps[i].a))).size === p.idx.length);
}
function puzzleView(it) {
  const r = RX[it.r];
  if (!SES.state) SES.state = { pool: shuffle(it.idx), seq: [] };
  const st = SES.state, done = st.res !== undefined;
  const line = i => esc(r.steps[i].a);
  return `<span class="src">PUZZLE · ${esc(r.t.toUpperCase())}</span><p class="q">Bau das Skript: Tippe die Zeilen in der richtigen Reihenfolge an.</p>
  <div class="pz"><div class="pzarea" aria-label="Deine Reihenfolge">${st.seq.map((i, k) => `<button class="pzl ${done ? (normLine(r.steps[i].a) === normLine(r.steps[it.idx[k]].a) ? 'right' : 'wrong') : ''}" data-unpz="${k}" ${done ? 'disabled' : ''}>${line(i)}</button>`).join('') || '<span class="mut" style="padding:8px">Hier entsteht dein Skript</span>'}</div>
  ${st.pool.filter(i => !st.seq.includes(i)).map(i => `<button class="pzl" data-pz="${i}" ${done ? 'disabled' : ''}>${line(i)}</button>`).join('')}</div>
  ${done ? `<div class="fb ${st.res ? 'ok' : 'bad'}"><span class="lab">${st.res ? 'PERFEKT' : 'SO IST ES RICHTIG'}</span>${st.res ? '' : `<pre>${it.idx.map((i, k) => `${k + 1}. ` + esc(r.steps[i].a)).join('\n')}</pre>`}</div><div class="ctrl"><button class="btn go" data-next>Weiter</button>${st.res ? '' : '<button class="btn" data-pzoverride>War auch richtig</button>'}</div>`
    : `<div class="ctrl"><button class="btn go" data-pzcheck ${st.seq.length < it.idx.length ? 'disabled' : ''}>Prüfen</button><button class="btn ghost" data-pzreset>Zurücksetzen</button></div>`}`;
}
function checkPuzzle() {
  const it = SES.items[SES.i], r = RX[it.r], st = SES.state;
  const ok = st.seq.every((i, k) => normLine(r.steps[i].a) === normLine(r.steps[it.idx[k]].a));
  st.res = ok; const x = award(ok, 15); if (!ok) SES.wrong.push(it); else toast(`<span class="xpf">+${x} XP</span>`);
  render();
}

/* ---------- Ende */
function finish() {
  clearInterval(TIMER);
  const s = SES; if (!s || s.finished) return;
  s.finished = true; const o = s.o;
  let stars = 0, bossDown = false, gate = '';
  const rec = o.recipe ? RX[o.recipe] : null;
  const bw = rec && PHASEOF[rec.id] ? PHASEOF[rec.id].w : o.quizBoss || null, wasBeaten = bw ? bossBeaten(bw) : true;
  if (o.quizBoss && s.i >= s.items.length && !s.noStars) {
    const errs = s.bad; stars = errs === 0 ? 3 : errs <= 1 ? 2 : 1;
    S.qboss[o.quizBoss] = Math.max(S.qboss[o.quizBoss] || 0, stars); bossDown = true; S.stats.boss++; qEvent('boss'); addXP(stars * 15);
  }
  if (rec) {
    const complete = s.i >= s.items.length;
    const errs = new Set(s.wrong.filter(w => w.t === 'step').map(w => w.i)).size;
    if (complete && !s.noStars) {
      stars = errs === 0 ? 3 : errs <= 2 ? 2 : 1;
      const medal = ['', 'bronze', 'silber', 'gold'][stars];
      const prev = S.medals[o.recipe]; if (!prev || STARS[medal] > STARS[prev]) S.medals[o.recipe] = medal;
      addXP(stars * 10); if (stars === 3) qEvent('stars3');
      if (PHASEOF[rec.id]) { bossDown = true; S.stats.boss++; qEvent('boss'); }
    }
  }
  if (o.blitz) { if (s.xp > S.best.blitz) S.best.blitz = s.xp; qEvent('blitz', s.xp, true); }
  if (o.review && s.i >= s.items.length) qEvent('review');
  let pct = 0;
  if (o.exam) {
    pct = o.max ? Math.round(s.pts / o.max * 100) : 0;
    const pr = S.exams[o.examId]; if (pr === undefined || pct > pr) S.exams[o.examId] = pct;
    o.tasks.forEach(rid => { if ((s.byTask[rid] || { p: 0 }).p >= .6 * o.taskMax[rid]) { S.stats.boss++; qEvent('boss'); } });
  }
  if (bw && !wasBeaten && bossBeaten(bw)) { const nw = D.worlds[WIDX[bw] + 1]; gate = nw ? nw.t : ''; S.gateNew = nw ? nw.id : null; }
  save(); checkAch();
  const lv = levelUpTo; levelUpTo = 0;
  const sib = rec ? recipesOf(rec.w) : [], nx = rec ? (sib[sib.indexOf(rec) + 1] || nextRecipe()) : null;
  const total = s.ok + s.bad;
  let head, body = '';
  if (o.exam) {
    head = `<div class="title pink">ARENA BEENDET</div><div class="score">${fmtP(s.pts)} / ${fmtP(o.max)}</div><p class="sub">${pct} % · Zeit ${fmtTime(now() - s.t0)} · nur Zeilen mit Punkten zählen</p>`;
    body = `<table class="sumt">${o.tasks.map(rid => `<tr><td>${esc(BOSS[RX[rid].exam.nr].n)}<br><span class="mut" style="font-size:12px">${esc(RX[rid].exam.name)}</span></td><td class="n">${fmtP((s.byTask[rid] || { p: 0 }).p)} / ${fmtP(o.taskMax[rid])}</td></tr>`).join('')}</table>`;
  } else if (o.blitz) {
    head = `<div class="title">ZEIT UM</div><div class="score">${s.xp} P</div><p class="sub">${s.ok} Treffer · ${s.bad} daneben · Rekord ${S.best.blitz}</p>`;
  } else if (stars) {
    head = `${bossDown ? monster(bw) : ''}<div class="title ${bossDown ? 'pink' : ''}">${bossDown ? 'BOSS BESIEGT' : 'LEVEL GESCHAFFT'}</div><span class="bigstars">${[1, 2, 3].map(i => IC.star(i <= stars, i <= stars ? 'class="on"' : '')).join('')}</span><p class="sub">${esc(rec ? rec.t : REGBOSS[bw].n)}</p>${gate ? `<div class="note" style="width:100%;border:2px solid var(--green)"><span class="pix" style="color:var(--green);font-size:11px">TOR GEÖFFNET</span><br>Weiter nach: ${esc(gate)}</div>` : ''}`;
  } else if (rec) {
    head = `<div class="title">ABGEBROCHEN</div><p class="sub">${s.noStars ? 'Ohne Sterne zu Ende gespielt. ' : ''}Deine Antworten zählen für die Wiederholung.</p>`;
  } else {
    head = `<div class="title">RUNDE GESCHAFFT</div><p class="sub">${o.title || ''}</p>`;
  }
  const kv = o.exam ? '' : `<div class="kv"><div><b>+${s.xp + stars * (o.quizBoss ? 15 : 10)}</b><span>XP</span></div><div><b>${s.ok}/${total}</b><span>beim 1. Versuch</span></div><div><b>${s.best}</b><span>beste Kombo</span></div></div>`;
  app.innerHTML = hud() + `<div class="over" style="position:relative;inset:auto;background:none;min-height:80vh"><div class="card">
    ${head}${lv ? `<div class="note" style="width:100%"><span class="pix" style="color:var(--gold);font-size:12px">LEVEL UP · ${lv}</span><br>${esc(level(S.xp).title)}</div>` : ''}${kv}${body}
    <div class="row">
      <button class="btn go" data-go="home">Zurück in die Welt</button>
      ${s.wrong.length ? `<button class="btn ${stars || o.exam || o.blitz ? '' : 'go'}" data-again>Fehler üben (${s.wrong.length})</button>` : ''}
      ${rec ? `<button class="btn" data-run="${o.recipe}" ${o.gap ? 'data-gap="1"' : ''}>Nochmal</button>` : ''}
      ${o.blitz ? '<button class="btn go" data-go="blitz">Nochmal</button>' : ''}
      ${o.exam ? '<button class="btn" data-go="arena">Arena</button>' : ''}
    </div>
    <button class="back" data-go="menu">Menü</button>
  </div></div>`;
  window.scrollTo(0, 0);
  if (stars || bossDown || (o.exam && pct >= 50) || lv) { confetti(); snd(lv ? 'lvl' : 'win'); }
}

/* ================= Starter ================= */
function runRecipe(rid, gap, free) {
  const r = RX[rid];
  if (!free && !unlocked(r)) return toast('Erst das Level davor schaffen');
  start(askedIdx(r).map(i => ({ t: 'step', r: rid, i, mode: gap ? 'gap' : 'line' })), { full: true, recipe: rid, gap, hearts: 5, back: 'home', title: r.t });
}
function runQuizBoss(w) {
  if (!bossReady(w) || !regionOpen(w)) return toast('Erst alle Übungsplätze schaffen');
  const items = shuffle(D.quiz.filter(q => q.w === w).map(q => ({ t: 'quiz', id: q.id }))).concat(D.calc.filter(c => c.w === w).map(c => ({ t: 'calc', id: c.id })));
  start(items, { quizBoss: w, hearts: 3, back: 'home', title: REGBOSS[w].n });
  SES.hearts = 3;
}
function runPuzzle(rid) {
  const ps = puzzleItems(RX[rid]);
  if (!ps.length) return toast('Zu wenige Zeilen für ein Puzzle');
  start(ps, { back: 'w:' + RX[rid].w, title: 'Puzzle' });
}
function byWeak(ids) { return ids.map(id => ({ id, c: S.cards[id], r: Math.random() })).sort((a, b) => ((a.c ? a.c.s - (a.c.w ? 1 : 0) : -.5) - (b.c ? b.c.s - (b.c.w ? 1 : 0) : -.5)) || a.r - b.r).map(x => x.id); }
function itemFor(id) {
  if (id.includes('#')) { const [r, i] = id.split('#'); return { t: 'step', r, i: +i, mode: 'line' }; }
  if (QX[id]) return { t: 'quiz', id }; if (CX[id]) return { t: 'calc', id };
  return { t: 'lex', id, dir: Math.random() < .5 ? 'name' : 'desc' };
}
function runMode(mode, wid) {
  const o = { back: 'w:' + wid };
  if (mode === 'quiz') return start(byWeak(D.quiz.filter(q => q.w === wid).map(q => q.id)).slice(0, 10).map(id => ({ t: 'quiz', id })), Object.assign(o, { title: 'Quiz' }));
  if (mode === 'lexq') return start(byWeak(D.lex.filter(q => q.w === wid).map(q => q.id)).slice(0, 10).map(itemFor), Object.assign(o, { title: 'Befehle' }));
  if (mode === 'calc') return start(byWeak(D.calc.filter(q => q.w === wid).map(q => q.id)).slice(0, 8).map(id => ({ t: 'calc', id })), Object.assign(o, { title: 'Rechnen' }));
  if (mode === 'mixw') {
    const steps = worldCards(wid).filter(id => id.includes('#'));
    const weak = steps.filter(id => S.cards[id] && !known(id));
    return start(shuffle(weak.length ? byWeak(weak).slice(0, 15) : byWeak(steps).slice(0, 12)).map(itemFor), Object.assign(o, { title: 'Training' }));
  }
}
function runReview() {
  const t = now();
  let ids = dueIds().sort((a, b) => S.cards[a].d - S.cards[b].d).slice(0, 20);
  if (ids.length < 15) {
    const seenW = new Set(D.worlds.filter(w => worldCards(w.id).some(id => S.cards[id])).map(w => w.id));
    if (!seenW.size) { seenW.add('w1'); seenW.add('w2'); }
    const fresh = D.quiz.concat(D.lex).concat(D.calc).filter(x => seenW.has(x.w) && !ids.includes(x.id) && !(S.cards[x.id] && S.cards[x.id].d > t)).map(x => x.id);
    ids = ids.concat(byWeak(fresh).slice(0, 15 - ids.length));
  }
  start(shuffle(ids).map(itemFor), { title: 'Wiederholen', review: true });
}
function runBlitz() {
  const ids = shuffle(D.quiz.filter(q => q.o.every(o => o.length < 90)).map(q => q.id).concat(D.lex.map(l => l.id))).slice(0, 90);
  start(ids.map(itemFor), { blitz: true, timer: 60, title: 'Blitz' });
}
const EXAMS = [['k2501', 'Probeklausur WiSe 24/25'], ['k2502', 'Klausur WiSe 24/25'], ['k2507', 'Klausur SoSe 25'], ['k2602', 'Klausur WiSe 25/26']];
function runExam(eid) {
  const tasks = [1, 2, 3, 4, 5, 6].map(n => (eid === 'mix' ? pick(EXAMS, 1)[0][0] : eid) + '_A' + n);
  const pts = {}, taskMax = {}, items = []; let max = 0;
  tasks.forEach(rid => { const r = RX[rid], p = stepPoints(r); let m = 0; askedIdx(r).forEach(i => { pts[stepId(r, i)] = p[i]; m += p[i]; items.push({ t: 'step', r: rid, i, mode: 'line' }); }); taskMax[rid] = m; max += m; });
  const name = eid === 'mix' ? 'Gemischte Klausur' : EXAMS.find(e => e[0] === eid)[1];
  start(items, { exam: true, examId: eid, pts, max, taskMax, tasks, timer: 90 * 60, title: name, back: 'arena' });
}
function arena() {
  app.innerHTML = hud() + `<div class="wrap">
    <div class="whead"><span class="big" style="color:var(--pink)">${IC.skull()}</span><div><button class="back" data-go="home">← Zurück in die Welt</button><h1>Boss-Arena</h1><span class="mut">6 Bosse hintereinander, 90 Minuten, keine Tipps. Punkte wie in der Musterlösung.</span></div></div>
    <div class="modes">${EXAMS.concat([['mix', 'Gemischte Klausur']]).map(([id, n], k) => `<button class="mode ${['m2', 'm1', 'm4', 'm3', 'm2'][k]}" data-exam="${id}">${IC.skull()}${S.exams[id] !== undefined ? `<span class="badge">BEST ${S.exams[id]} %</span>` : ''}<b>${esc(n.toUpperCase())}</b><span>${id === 'mix' ? 'Jeder Boss aus einer zufälligen Klausur' : 'Summe · Funktion · Polynom · Vektor · Leontief · Eigenwerte'}</span></button>`).join('')}</div>
    <h2 class="h2" style="margin:26px 0 10px">EINZELNE BOSSE ÜBEN</h2><p class="mut" style="margin:-4px 0 12px;font-size:14px">Hier ist jeder Klausur-Boss sofort spielbar, auch wenn du sein Gebiet noch nicht erreicht hast.</p>
    <div class="stations">${D.recipes.filter(r => r.exam).map(r => `<button class="st" data-run="${r.id}" data-free="1" style="grid-template-columns:54px 1fr;align-items:center;column-gap:10px">${monster(r.exam.nr, 'monster" style="width:54px;height:50px')}<span><b style="color:var(--pink)">${esc(BOSS[r.exam.nr].n.toUpperCase())}</b><br><span>${esc(r.exam.name)}</span><br>${starsHTML(starsOf(r.id))}</span></button>`).join('')}</div>
    <div style="height:60px"></div></div>`;
}
function lexView(q = '') {
  const t = q.trim().toLowerCase();
  const list = D.lex.filter(l => !t || (l.n + ' ' + l.s + ' ' + l.d).toLowerCase().includes(t));
  const nm = l => l.n === 'mldivide' ? 'A\\b (Backslash)' : l.n === 'elementwise' ? '.*  ./  .^' : l.n === 'colon' ? 'Start:Schritt:Ende' : l.n === 'transpose' ? "' (Transponieren)" : l.n === 'logic' ? '==  ~=  &&  ||  &  |' : l.n;
  app.innerHTML = hud() + `<div class="wrap"><div class="whead"><span class="big">${IC.book()}</span><div><button class="back" data-go="home">← Zurück in die Welt</button><h1>Befehle</h1><span class="mut">${D.lex.length} Befehle aus Übung, Klausuren und Formelsammlung</span></div></div>
    <input class="lexs" id="lexs" type="search" placeholder="Suchen, z. B. Winkel, Kern, Summe" value="${esc(q)}" aria-label="Befehle durchsuchen">
    <div>${list.map(l => `<div class="lex"><b>${esc(nm(l))}</b><span>${esc(l.d)}</span><pre>${hl(l.s)}</pre><span class="mut" style="font-size:13px">${esc(WX[l.w].t)}</span></div>`).join('') || '<p class="mut">Kein Befehl gefunden. Versuch es mit einem anderen Wort.</p>'}</div><div style="height:60px"></div></div>`;
  const s = $('#lexs'); s.focus(); s.setSelectionRange(s.value.length, s.value.length);
  s.addEventListener('input', () => { clearTimeout(s._t); s._t = setTimeout(() => lexView(s.value), 150); });
}
function trophies() {
  const n = ACH.filter(a => S.ach[a[0]]).length;
  app.innerHTML = hud() + `<div class="wrap"><div class="whead"><span class="big">${IC.cup()}</span><div><button class="back" data-go="home">← Zurück in die Welt</button><h1>Trophäen</h1><span class="mut">${n} von ${ACH.length} freigeschaltet · ${S.stats.lines} Zeilen richtig · ${S.stats.boss} Bosse besiegt · beste Kombo ${S.best.combo}</span></div></div>
    <div class="troph">${ACH.map(([id, t, d]) => `<div class="tr ${S.ach[id] ? '' : 'off'}">${IC.trophy(!!S.ach[id])}<b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div></div>`;
}
function settings() {
  const d = $('#dlg');
  d.innerHTML = `<form method="dialog" class="set"><h2 class="h2">EINSTELLUNGEN</h2>
    <label><input type="checkbox" id="s_sound" ${S.set.sound ? 'checked' : ''}><span><b>Soundeffekte</b></span></label>
    <label><input type="checkbox" id="s_unlock" ${S.set.unlock ? 'checked' : ''}><span><b>Alle Level freischalten</b><br><span class="mut">Für die Zeit kurz vor der Klausur, wenn du direkt zu den Bossen willst.</span></span></label>
    <label><input type="checkbox" id="s_cos" ${S.set.cos ? 'checked' : ''}><span><b>Beschriftungen und Ausgaben selbst tippen</b><br><span class="mut">xlabel, title, legend, axis, disp, fprintf. Texte in Anführungszeichen dürfen beliebig sein. Standard: aus, wie in der Klausurvorlage.</span></span></label>
    <div><b>Spielstand sichern</b><p class="mut" style="margin:4px 0 8px">Als Datei speichern und auf einem anderen Gerät wieder laden.</p>
      <div class="row"><button type="button" class="btn sm" id="exp">Datei speichern</button><label class="btn sm" style="cursor:pointer">Datei laden<input type="file" id="imp" accept="application/json" hidden></label></div></div>
    <div><button type="button" class="btn sm ghost" id="rst" style="color:var(--red)">Spielstand löschen</button></div>
    <div class="row" style="justify-content:flex-end"><button class="btn go">Fertig</button></div></form>`;
  d.showModal();
  $('#s_sound').onchange = e => { S.set.sound = e.target.checked; save(); snd('tap'); };
  $('#s_unlock').onchange = e => { S.set.unlock = e.target.checked; save(); };
  $('#s_cos').onchange = e => { S.set.cos = e.target.checked; save(); };
  $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'matlab-quest-spielstand.json'; a.click(); };
  $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { localStorage.setItem(KEY, t); S = load(); d.close(); toast('Spielstand geladen'); } catch (er) { toast('Datei nicht lesbar'); } }); };
  $('#rst').onclick = () => { if (confirm('Gesamten Spielstand (XP, Sterne, Karten, Trophäen) löschen? Das lässt sich nicht rückgängig machen.')) { S = def(); save(); d.close(); } };
  d.addEventListener('close', () => { if (!SES || SES.finished) route(); }, { once: true });
}

/* ================= Navigation ================= */
function go(where) {
  closeSheet();
  if (where === 'settings') return settings();
  if (where === 'review') return runReview();
  if (where === 'blitz') return runBlitz();
  SES = null; clearInterval(TIMER);
  if (where.startsWith('w:')) where = 'world/' + where.slice(2);
  const h = '#/' + (where === 'home' ? '' : where);
  if (location.hash === h || (h === '#/' && !location.hash)) route(); else location.hash = h;
}
function route() {
  closeSheet(); SES = null; clearInterval(TIMER); if (window.stopWorld) stopWorld();
  const h = location.hash.replace(/^#\/?/, '');
  if (h.startsWith('world/') && WX[h.slice(6)]) world(h.slice(6));
  else if (h === 'menu') home();
  else if (h === 'arena') arena();
  else if (h === 'lex') lexView();
  else if (h === 'trophies') trophies();
  else gameWorld();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
function onClick(e) {
  const b = e.target.closest('button,[data-closesheet]'); if (!b) return;
  const ds = b.dataset;
  if (b.hasAttribute('data-closesheet')) return closeSheet();
  if (ds.go) return go(ds.go);
  if (ds.world) { snd('tap'); return go('world/' + ds.world); }
  if (ds.level) return levelSheet(ds.level);
  if (ds.run) return runRecipe(ds.run, !!ds.gap, !!ds.free);
  if (ds.puzzle) return runPuzzle(ds.puzzle);
  if (ds.mode) return runMode(ds.mode, ds.w);
  if (ds.exam) return runExam(ds.exam);
  if (b.hasAttribute('data-sound')) { S.set.sound = !S.set.sound; save(); b.innerHTML = IC.sound(S.set.sound); return; }
  if (b.hasAttribute('data-quit')) { if (SES && SES.o.exam && !confirm('Arena abbrechen? Die bisherigen Punkte werden ausgewertet.')) return; return finish(); }
  if (b.hasAttribute('data-again')) { const w = SES.wrong.filter((x, i, a) => a.findIndex(y => y.t === x.t && y.r === x.r && y.i === x.i && y.id === x.id) === i); return start(shuffle(w).map(x => x.t === 'step' ? Object.assign({}, x, { mode: 'line' }) : Object.assign({}, x)), { title: 'Fehler üben', back: SES.o.back }); }
  if (b.hasAttribute('data-retry')) return SES.o.quizBoss ? runQuizBoss(SES.o.quizBoss) : runRecipe(SES.o.recipe, SES.o.gap);
  if (ds.qboss) return runQuizBoss(ds.qboss);
  if (ds.boss) return bossSheet(ds.boss);
  if (b.hasAttribute('data-continue')) { SES.hearts = null; SES.noStars = true; SES.over = null; return render(); }
  if (!SES || SES.finished) return;
  if (ds.sym !== undefined) { const t = $('#inp'); if (!t || t.disabled) return; const p = t.selectionStart; t.value = t.value.slice(0, p) + ds.sym + t.value.slice(t.selectionEnd); t.focus(); t.setSelectionRange(p + ds.sym.length, p + ds.sym.length); autosize(t); return; }
  if (b.hasAttribute('data-check')) { const it = SES.items[SES.i]; const v = $('#inp') ? $('#inp').value : ''; return it.t === 'calc' ? checkCalcIt(v) : checkStep(v); }
  if (b.hasAttribute('data-hint')) { const v = $('#inp').value; SES.state = { phase: 'hint', hinted: true }; render(); $('#inp').value = v; return; }
  if (b.hasAttribute('data-show')) { const it = SES.items[SES.i], r = RX[it.r], id = stepId(r, it.i); grade(id, false); SES.done[id] = 'bad'; award(false); SES.wrong.push(it); loseHeart(); if (SES.o.exam) addTask(it.r, 0); SES.state = { phase: SES.o.exam ? 'fix' : 'shown' }; return render(); }
  if (b.hasAttribute('data-skip')) return next();
  if (b.hasAttribute('data-override')) { const it = SES.items[SES.i], r = RX[it.r], id = stepId(r, it.i); const c = card(id); c.s = Math.max(1, c.s); c.w = Math.max(0, c.w - 1); c.b = 1; c.d = now() + INT[1]; save(); SES.done[id] = 'ok'; SES.bad--; SES.wrong.pop(); if (SES.hearts !== null && SES.hearts < (SES.o.hearts || 5)) SES.hearts++; S.stats.lines++; award(true, 10); return next(); }
  if (ds.opt !== undefined) return pickOpt(+ds.opt);
  if (b.hasAttribute('data-next')) return next();
  if (b.hasAttribute('data-calcshow')) return checkCalcIt('', true);
  if (b.hasAttribute('data-calcoverride')) { const it = SES.items[SES.i]; grade(it.id, true); SES.bad--; SES.wrong.pop(); award(true, 8); return next(); }
  if (ds.pz !== undefined) { snd('tap'); SES.state.seq.push(+ds.pz); return render(); }
  if (ds.unpz !== undefined) { SES.state.seq.splice(+ds.unpz, 1); return render(); }
  if (b.hasAttribute('data-pzreset')) { SES.state.seq = []; return render(); }
  if (b.hasAttribute('data-pzcheck')) return checkPuzzle();
  if (b.hasAttribute('data-pzoverride')) { SES.bad--; SES.wrong.pop(); award(true, 15); return next(); }
}
app.addEventListener('click', onClick);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSheet();
  if (!SES || SES.finished || SES.over || $('#dlg').open) return;
  const it = SES.items[SES.i]; if (!it) return;
  const inp = $('#inp');
  if (e.target === inp && e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (it.t === 'calc') { if (SES.state && SES.state.res !== undefined) return next(); return checkCalcIt(inp.value); }
    if (SES.o.exam && SES.state && SES.state.phase === 'fix') return next();
    return checkStep(inp.value);
  }
  if (e.target === inp) return;
  if ((it.t === 'quiz' || it.t === 'lex') && SES.state) {
    if (SES.state.picked === undefined && /^[1-4]$/.test(e.key)) pickOpt(SES.state.order[+e.key - 1]);
    else if (SES.state.picked !== undefined && e.key === 'Enter') { e.preventDefault(); next(); }
  } else if ((it.t === 'calc' || it.t === 'puzzle') && SES.state && SES.state.res !== undefined && e.key === 'Enter') { e.preventDefault(); next(); }
});
app.addEventListener('input', e => { if (e.target.id === 'inp') autosize(e.target); });


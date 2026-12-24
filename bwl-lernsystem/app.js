{
// ---------- Text zu HTML ----------
const inl = (s) => s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const istZahl = (s) => /^[−+≤≥<>&;lgt\s]*[\d.,]+\s*(€|%|GE|Mio\. €)?$/.test(s.replace(/<[^>]+>|\*\*/g, "").trim());
function tabelle(z) {
  const R = z.map((r) => r.replace(/^\||\|$/g, "").split("|")), n = R[0].length, K = R[0], B = R.slice(1);
  const num = K.map((_, i) => i > 0 && B.some((r) => istZahl(r[i] || "")) && B.every((r) => !(r[i] || "").trim() || istZahl(r[i]) || /^[–-]$/.test(r[i].trim())));
  return `<div class="tw"><table${n > 3 || (n === 3 && B.some((r) => r.slice(1).some((c) => c.length > 26))) ? ' class="stack"' : ""}><thead><tr>${K.map((c, i) => `<th${num[i] ? ' class="r"' : ""}>${inl(c)}</th>`).join("")}</tr></thead><tbody>${B.map((r) => `<tr>${K.map((k, i) => `<td data-l="${k.replace(/<[^>]+>|\*\*|"/g, "")}"${num[i] ? ' class="r"' : ""}>${r[i] ? `<span>${inl(r[i])}</span>` : ""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function md(t) {
  const Z = t.trim().split("\n"); let h = "", i = 0;
  const box = (k, n, s) => `<div class="box ${k}">${n ? `<b>${n}</b>` : ""}${inl(s)}</div>`;
  while (i < Z.length) {
    const s = Z[i].trim();
    if (!s) i++;
    else if (s.startsWith("|")) { const a = []; while (i < Z.length && Z[i].trim().startsWith("|")) a.push(Z[i++].trim()); h += tabelle(a); }
    else if (/^--? /.test(s)) { h += "<ul>"; let u = false; while (i < Z.length && /^--? /.test(Z[i].trim())) { const q = Z[i++].trim(); if (q.startsWith("-- ")) { if (!u) { h = h.replace(/<\/li>$/, "<ul>"); u = true; } h += `<li>${inl(q.slice(3))}</li>`; } else { if (u) { h += "</ul></li>"; u = false; } h += `<li>${inl(q.slice(2))}</li>`; } } h += u ? "</ul></li></ul>" : "</ul>"; }
    else if (/^\d+\. /.test(s)) { h += "<ol>"; while (i < Z.length && /^\d+\. /.test(Z[i].trim())) h += `<li>${inl(Z[i++].trim().replace(/^\d+\. /, ""))}</li>`; h += "</ol>"; }
    else { i++;
      if (s.startsWith("## ")) h += `<h3>${inl(s.slice(3))}</h3>`;
      else if (s.startsWith("! ")) h += box("m", "Merke", s.slice(2));
      else if (s.startsWith("+ ")) h += box("z", "Ergänzung, nicht auf den Folien", s.slice(2));
      else if (s.startsWith("§ ")) h += box("r", "Abweichung von der heutigen Rechtslage", s.slice(2));
      else if (s.startsWith("> ")) h += box("e", "Beispiel", s.slice(2));
      else if (s.startsWith("= ")) h += `<div class="fo">${inl(s.slice(2))}</div>`;
      else if (s.startsWith("@")) h += `<div data-tool="${s.slice(1)}"></div>`;
      else h += `<p>${inl(s)}</p>`; }
  }
  return h;
}

// ---------- Zustand ----------
// P = Lernstand (bleibt), S = laufende Sitzung. Jeder Eintrag in P ist [Wert, Zeitstempel], beim Abgleich gewinnt der neuere.
const LEER = () => ({ done: {}, cards: {}, quiz: {}, opt: {} });
let P = LEER(), S = { W: {}, quiz: null, karten: null, zu: null, tr: null, suche: "", kl: { ende: 0, txt: {}, pkt: {}, auf: {} } };
const lies = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const leg = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const misch = (q) => { let neu = false; for (const g in P) for (const k in (q && q[g]) || {}) { const v = q[g][k]; if (Array.isArray(v) && (!P[g][k] || P[g][k][1] < v[1])) { P[g][k] = v; neu = true; } } return neu; };
misch(lies("bwl-stand"));
S.kl = Object.assign(S.kl, lies("bwl-klausur"));
let doc = null, bereit = false, uhrSp = 0, letzte = "";
const fern = () => { clearTimeout(uhrSp); if (!doc || !bereit) return; uhrSp = setTimeout(async () => { const v = JSON.stringify(P); if (v === letzte) return; try { await doc.set({ v }); letzte = v; } catch {} }, 1500); };
const setze = (g, k, v) => { P[g][k] = [v, Date.now()]; leg("bwl-stand", P); fern(); };
const wert = (g, k) => P[g][k] ? P[g][k][0] : undefined;
const key = (l, t) => { let h = 5381; for (const c of t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return l + "-" + h.toString(36); };
QUIZ.forEach((q) => q.key = key(q[0], q[1])); KARTEN.forEach((k) => k.key = key(k[0], k[1]));
(async () => { try {
  if (!window.claude || !claude.use) return;
  const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]); if (!db || !user) return;
  const id = await user.id(); if (!id) return;
  doc = db.doc("data/users/" + id + "/stand");
  doc.onSnapshot((s) => { let q = null; if (s.exists) { try { letzte = s.data().v; q = JSON.parse(letzte); } catch {} }
    const neu = misch(q); if (neu) { leg("bwl-stand", P); if (ort() === "start") zeige(); }
    if (!(s.metadata && s.metadata.fromCache)) { bereit = true; fern(); } }, () => {});
} catch {} })();

// ---------- Hilfen ----------
const M = document.getElementById("main"), $ = (s, e = M) => e.querySelector(s), $$ = (s, e = M) => [...e.querySelectorAll(s)];
const L = Object.fromEntries(LEKTIONEN.map((l) => [l.id, l]));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const lk = (id) => `<a href="#l-${id}">${L[id].titel}</a>`;
const chips = (o, w) => `<div class="chips">${o.map(([v, n]) => `<button data-v="${v}" aria-pressed="${v === w}">${n}</button>`).join("")}</div>`;
const KAPC = [["", "Alle Kapitel"], ...Object.keys(KAPITEL).map((k) => [k, "Kapitel " + k])];
const TAG = 864e5, STUFE = [0, 1, 3, 7, 14, 30];
const faellig = (k) => { const e = P.cards[k.key]; return e && e[0] >= 0 && e[1] + STUFE[e[0]] * TAG <= Date.now(); };
const neuK = (k) => { const e = P.cards[k.key]; return !e || e[0] < 0; };

// ---------- Rechner einsetzen ----------
function werkzeug(el, id) {
  const T = TOOLS[id], W = S.W[id] = S.W[id] || Object.fromEntries(T.f.map((f) => [f.k, f.v]));
  const feld = (f) => { const i = `r-${id}-${f.k}`, v = W[f.k];
    if (f.ty === "chips") return `<div class="chips" role="group" aria-label="${f.n}" style="grid-column:1/-1">${f.o.map((o, j) => `<button data-k="${f.k}" data-i="${j}" aria-pressed="${j === +v}">${o}</button>`).join("")}</div>`;
    if (f.ty === "g4" || f.ty === "g9") return `<div class="${f.ty}" role="group" aria-label="${f.n}" style="grid-column:1/-1">${f.o.map((o, j) => `<button data-k="${f.k}" data-i="${j}" aria-pressed="${j === +v}">${o}</button>`).join("")}</div>`;
    if (f.ty === "sel") return `<label>${f.n}<select id="${i}" data-k="${f.k}">${f.o.map(([a, b]) => `<option value="${a}"${a === String(v) ? " selected" : ""}>${b}</option>`).join("")}</select></label>`;
    if (f.ty === "area") return `<label class="w">${f.n}<textarea id="${i}" data-k="${f.k}" rows="6">${esc(v)}</textarea></label>`;
    if (f.ty === "range") return `<label>${f.n}: <output>${zk(+v)}</output><input type="range" id="${i}" data-k="${f.k}" min="${f.min}" max="${f.max}" step="${f.s}" value="${v}"></label>`;
    return `<label>${f.n}<input id="${i}" data-k="${f.k}" inputmode="decimal" autocomplete="off" value="${typeof v === "number" ? String(v).replace(".", ",") : esc(v)}"></label>`; };
  el.innerHTML = `<section class="tool" id="t-${id}"><h3>${T.t}</h3>${T.d ? `<p class="mut">${T.d}</p>` : ""}${T.p ? `<div class="chips">${T.p.map((p, j) => `<button data-p="${j}">${p[0]}</button>`).join("")}</div>` : ""}<div class="felder">${T.f.map(feld).join("")}</div><div class="aus" aria-live="polite"></div><div class="bild"></div></section>`;
  const aus = $(".aus", el), bild = $(".bild", el);
  const werte = () => Object.fromEntries(T.f.map((f) => [f.k, f.ty === "area" || f.ty === "sel" ? W[f.k] : typeof W[f.k] === "number" ? W[f.k] : zahl(W[f.k])]));
  const malen = () => { const v = werte(), kaputt = Object.values(v).some((x) => typeof x === "number" && !isFinite(x));
    aus.innerHTML = kaputt ? "<p>Bitte nur Zahlen eingeben, zum Beispiel 1.250,50.</p>" : T.r(v);
    const w = Math.round(bild.clientWidth); bild.innerHTML = kaputt || !T.c || !w ? "" : T.c(v, w); };
  el.oninput = (e) => { const k = e.target.dataset.k; if (!k) return; el.lauf = (el.lauf || 0) + 1; bild.classList.remove("zieh"); W[k] = e.target.type === "range" ? +e.target.value : e.target.value; const o = e.target.parentElement.querySelector("output"); if (o) o.textContent = zk(W[k]); malen(); };
  el.onclick = (e) => { const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.p) { const ziel = T.p[b.dataset.p][1], von = werte(), num = T.f.filter((f) => !f.ty || f.ty === "range").map((f) => f.k).filter((k) => typeof ziel[k] === "number"), ruck = Object.keys(ziel).some((k) => !num.includes(k) && ziel[k] !== W[k]);
      const ende = () => { Object.assign(W, ziel); T.f.forEach((f) => { const e = document.getElementById(`r-${id}-${f.k}`); if (e && f.k in ziel) { e.value = f.ty === "range" || f.ty === "sel" || f.ty === "area" ? W[f.k] : String(W[f.k]).replace(".", ","); const o = f.ty === "range" && e.parentElement.querySelector("output"); if (o) o.textContent = zk(W[f.k]); } }); malen(); };
      const lauf = el.lauf = (el.lauf || 0) + 1; if (ruck || ruhig()) { ende(); return; }
      const t0 = performance.now(), schritt = (t) => { if (el.lauf !== lauf || !el.isConnected) return; const p = Math.min(1, Math.max(0, (t - t0) / 700)), q = 1 - (1 - p) ** 4; if (p >= 1) { ende(); return; }
        num.forEach((k) => { W[k] = von[k] + (ziel[k] - von[k]) * q; const e = document.getElementById(`r-${id}-${k}`); if (e && e.type === "range") { e.value = W[k]; const o = e.parentElement.querySelector("output"); if (o) o.textContent = zk(Math.round(W[k] * 100) / 100); } }); malen(); requestAnimationFrame(schritt); }; requestAnimationFrame(schritt); }
    else if (b.dataset.i) { W[b.dataset.k] = +b.dataset.i; $$("[data-i]", el).forEach((x) => x.setAttribute("aria-pressed", x === b)); malen(); } };
  malen();
  let alt = bild.clientWidth; const roBild = new ResizeObserver(() => { if (Math.abs(bild.clientWidth - alt) > 2) { alt = bild.clientWidth; malen(); } }); roBild.observe(bild);
  if (!ruhig()) { const kasten = $(".tool", el), ioTool = new IntersectionObserver((E) => { if (!E[0].isIntersecting) return; ioTool.disconnect(); bild.classList.add("zieh"); kasten.classList.add("neu"); setTimeout(() => { bild.classList.remove("zieh"); kasten.classList.remove("neu"); }, 1900); }); ioTool.observe(T.c ? bild : aus); }
}
const setzeTools = () => $$("[data-tool]").forEach((e) => werkzeug(e, e.dataset.tool));

// ---------- Quizfrage ----------
function frage(el, q, folge, fertig, wahl) {
  const o = folge || shuffle(q[2].map((_, i) => i));
  const zeig = (w) => { $$(".opt", el).forEach((b, j) => { b.disabled = true; if (o[j] === 0) b.classList.add("ok"); else if (j === w) b.classList.add("no"); }); $(".erk", el).innerHTML = `<div class="box"><b>${o[w] === 0 ? "Richtig" : "Leider falsch"}</b>${esc(q[3])}</div>`; };
  el.innerHTML = `<h2>${esc(q[1])}</h2>${o.map((i, j) => `<button class="opt" data-j="${j}">${esc(q[2][i])}</button>`).join("")}<div class="erk" aria-live="polite"></div>`;
  $$(".opt", el).forEach((b) => b.onclick = () => { const w = +b.dataset.j, ok = o[w] === 0; setze("quiz", q.key, ok ? 1 : 0); zeig(w); b.classList.add("jetzt"); if (ok) { const r0 = b.getBoundingClientRect(); konfetti(r0.left + 28, r0.top + r0.height / 2, 16, FEST()); } fertig && fertig(ok, w); });
  if (wahl != null) zeig(wahl);
  return o;
}

// ---------- Bewegung in der Übung ----------
let ohneBlende = false, dreht = false;
const FEST = () => ["#f0d9a2", "#fadc82", "#e8623a", "#ffffff", ...Object.values(FARBE)];
// Karte dreht sich um die Hochachse, in der Mitte wird der Inhalt getauscht
function wende(e, tausch) {
  if (dreht) return; if (ruhig()) { tausch(); return; } dreht = true;
  e.animate([{ transform: "perspective(1400px) rotateY(0) scale(1)" }, { transform: "perspective(1400px) rotateY(90deg) scale(.94)" }], { duration: 190, easing: "ease-in", fill: "forwards" }).onfinish = (x) => { dreht = false; x.target.cancel(); const n = tausch(); if (n) n.animate([{ transform: "perspective(1400px) rotateY(-90deg) scale(.94)" }, { transform: "perspective(1400px) rotateY(0) scale(1)" }], { duration: 460, easing: "cubic-bezier(.2,1.25,.35,1)" }); };
}
function wirf(e, ok, weiter) {
  if (dreht) return; if (ruhig()) { weiter(); return; } dreht = true; const s = ok ? 1 : -1;
  e.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${s * 70}%,-34px) rotate(${s * 16}deg)`, opacity: 0 }], { duration: 300, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards" }).onfinish = () => { dreht = false; weiter(); const n = $("#karte"); if (n) n.animate([{ transform: "translateY(22px) scale(.93)", opacity: .4 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.2,1.2,.35,1)" }); };
}

// ---------- Film auf der Startseite ----------
let filmAus = false; const mitFilm = () => !filmAus && !ruhig() && FILM.kann();
const SZENEN = [["A", "Der Betrieb", "Tausende Teilnehmer auf einem Markt, alle ungefähr gleich. Die BWL schaut auf den einen in der Mitte und fragt, warum es ihn überhaupt gibt."], ["B", "Die Entscheidung", "Jede Verzweigung ist eine Alternative mit eigener Wahrscheinlichkeit. Der Weg mit dem höchsten Erwartungswert leuchtet."], ["C", "Die Gründung", "Gründung, Standort, Rechtsform: Diese Entscheidungen fallen selten und wirken lange, wie das Fundament einer Stadt."], ["D", "Die Produktion", "Input kommt ungeordnet an. Im Ring wird er umgewandelt. Auf der anderen Seite verlässt Output den Betrieb, ein Stück wie das andere."], ["E", "Das Kapital", "Werte steigen und fallen, Kapital wird gebunden und fließt zurück. Hier lernst du, wann sich eine Investition lohnt."], ["F", "Die Bilanz", "Auf der einen Seite das Vermögen, auf der anderen das Kapital. Die Anteile verschieben sich, doch beide Türme bleiben gleich hoch."], ["G", "Die Führung", "Ein Impuls von der Spitze erreicht jede Stelle. Planung, Organisation und Kontrolle halten das Ganze zusammen."]];
const offen0 = (k) => LEKTIONEN.find((x) => x.k === k && !wert("done", x.id)) || LEKTIONEN.find((x) => x.k === k);
const bogenY = (u) => 40 * (1 - 4 * u * (1 - u)) + 4;
function filmHtml(next, d) {
  const n = SZENEN.length + 2, punkt = (i) => { const u = i / (n - 1); return `left:${4 + u * 92}%;top:${bogenY(u)}px`; };
  const pfad = "M" + Array.from({ length: 41 }, (_, j) => `${40 + j / 40 * 920} ${bogenY(j / 40)}`).join("L");
  return `<section class="film" id="film"><div class="schirm" id="schirm"><nav class="bahn" aria-label="Szenen"><svg viewBox="0 0 1000 104" preserveAspectRatio="none" aria-hidden="true"><path d="${pfad}"/></svg><svg id="bahn2" class="war" viewBox="0 0 1000 104" preserveAspectRatio="none" aria-hidden="true"><path d="${pfad}"/></svg>${["Start", ...SZENEN.map((x) => x[0]), "Ziel"].map((x, i) => `<button data-s="${i}" style="${punkt(i)}" aria-label="${i && i < n - 1 ? "Kapitel " + x : x}">${x}</button>`).join("")}<div class="tminus" id="tm"></div></nav></div>
  <div class="akte"><section class="akt da"><div><h1>${worte("BWL von A bis G")}</h1><p>Sieben Kapitel, ${LEKTIONEN.length} Lektionen. Scrolle und sieh, wie aus dem Weltmarkt Schritt für Schritt dein Klausurergebnis wird.</p><div class="row"><a class="geist v" href="#${next ? "l-" + next.id : "klausur"}">${next ? (d ? "Weiterlernen" : "Erste Lektion öffnen") : "Zur Probeklausur"}</a><button class="geist" id="skip">Film überspringen</button></div></div></section>
  ${SZENEN.map(([k, t, x]) => { const [a, b] = stand(k); return `<section class="akt"><div><p class="kapz">Kapitel ${k}: ${KAPITEL[k]}</p><h2>${worte(t)}</h2><p>${x}</p><div class="row"><a class="geist" data-k="${k}" href="#l-${offen0(k).id}">Kapitel ${k} öffnen</a><a class="geist" href="#v-${k.toLowerCase()}">Video ansehen</a><span class="mut" style="color:#c3d3d6">${a} von ${b} Lektionen gelernt</span></div></div></section>`; }).join("")}
  <section class="akt"><div><h2>${worte("Dein Ziel")}</h2><p>Aus allen Bausteinen wird ein Ergebnis. Die Probeklausur zeigt dir, wie nah du schon dran bist.</p><div class="row"><a class="geist v" href="#klausur">Probeklausur öffnen</a>${wert("opt", "datum") ? "" : '<button class="geist" id="tset">Klausurtermin eintragen</button>'}</div></div></section></div></section>`;
}
function filmAn() {
  const f = $("#film"), sch = $("#schirm"), A = $$(".akt"), B = $$(".bahn button"), b2 = $("#bahn2"), tm = $("#tm"); let war = -1, sek = "";
  const wo = () => -f.getBoundingClientRect().top / (sch.clientHeight * 1.7 || 1), hin = (i) => scrollTo({ top: f.getBoundingClientRect().top + scrollY + i * 1.7 * sch.clientHeight, behavior: "smooth" });
  const dat = wert("opt", "datum"); const uhr = () => { let t = ""; if (dat) { const [y, m, d] = dat.split("-").map(Number), r0 = Math.floor((new Date(y, m - 1, d) - Date.now()) / 1000), z2 = (x) => String(x).padStart(2, "0"); t = r0 > 0 ? `<b>T−${Math.floor(r0 / 86400)}:${z2(Math.floor(r0 / 3600) % 24)}:${z2(Math.floor(r0 / 60) % 60)}:${z2(r0 % 60)}</b>bis zum Klausurtag` : ""; } if (t !== sek) { sek = t; tm.innerHTML = t; } }; uhr();
  const kopf = () => document.body.classList.toggle("flug0", f.isConnected && f.getBoundingClientRect().bottom > 80); kopf(); if (filmAn.k) removeEventListener("scroll", filmAn.k); filmAn.k = kopf; addEventListener("scroll", kopf, { passive: true });
  B.forEach((b, i) => b.onclick = () => hin(i)); $("#skip").onclick = () => scrollTo({ top: f.getBoundingClientRect().bottom + scrollY - document.querySelector(".kz").offsetHeight, behavior: "instant" }); if ($("#tset")) $("#tset").onclick = () => { $("#datum").focus(); $("#datum").scrollIntoView({ behavior: "smooth", block: "center" }); };
  $$("[data-k]", f).forEach((a) => a.onclick = (e) => { if (ruhig() || e.metaKey || e.ctrlKey || e.shiftKey || !FILM.stand.war) return; e.preventDefault(); if (filmAn.s) return; filmAn.s = true; FILM.sprung(FARBE[a.dataset.k], () => { filmAn.s = false; ohneBlende = true; location.hash = a.hash; }); });
  const melden = (p, an) => { uhr(); b2.style.clipPath = `inset(-9px ${(96 - 92 * p / (A.length - 1)).toFixed(2)}% -9px 0)`; A.forEach((a, i) => { const x = p - i; a.classList.toggle("da", x > -.14 && (x < .47 || i === A.length - 1) && (i > 0 || an > .5)); }); const h = Math.round(p); if (h !== war) { war = h; B.forEach((b, i) => { b.classList.toggle("hier", i === h); b.classList.toggle("war", i < h); if (i === h) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); } };
  FILM.binden(sch, "film", wo, melden).then((ok) => { if (ok === false && f.isConnected) throw 0; }).catch(() => { filmAus = true; if (f.isConnected) zeige(1); });
}

// ---------- Seiten ----------
const FARBE = { A: "#1c5c82", B: "#383d8c", C: "#5b3782", D: "#8a2a54", E: "#a33e1f", F: "#75570f", G: "#20593b" };
const modi = () => `<div class="modi">${[["quiz", "Quiz", "Zehn Fragen, sofort mit Erklärung"], ["zuordnen", "Zuordnen", "Ausgabe oder Aufwand? Fälle einsortieren"], ["trainer", "Rechentrainer", "Immer neue Zahlen, mit Lösungsweg"], ["rechner", "Rechner", "Formeln und Diagramme zum Ausprobieren"], ["videos", "Kapitelvideos", "Jedes Kapitel in rund drei Minuten"], ["aufgaben", "Übungsaufgaben", "Alle Aufgaben aus dem Anhang mit Lösung"], ["klausur", "Probeklausur", "60 Punkte in 93 Minuten, mit Uhr"], ["suche", "Suche", "Begriffe in allen Lektionen finden"]].map(([h, a, b]) => `<a href="#${h}"><i><svg><use href="#i-${h}"/></svg></i><span><strong>${a}</strong><span class="mut">${b}</span></span></a>`).join("")}</div>`;
const rand = (a) => Math.floor(Math.random() * a.length);
const stand = (k) => { const a = LEKTIONEN.filter((l) => l.k === k); return [a.filter((l) => wert("done", l.id)).length, a.length]; };
// ---------- Kapitelvideos ----------
const PFEIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17l14-8.5z"/></svg>', mmss = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0"), minu = (s) => mmss(s) + " Minuten";
const vkarte = (k, text) => `<a class="vk" href="#v-${k.toLowerCase()}"><span class="bi"><img src="videos/${k.toLowerCase()}.jpg" alt="" loading="lazy" width="960" height="540"><span class="pf">${PFEIL}</span></span><span><strong>${text || KAPITEL[k]}</strong><span class="mut">${text ? "" : "Kapitel " + k + ", "}${minu(VIDEOS[k].d)}${wert("opt", "v-" + k) ? ", angesehen" : ""}</span></span></a>`;
const vbox = (k) => `<div class="vb" data-k="${k}"><video playsinline preload="none" poster="videos/${k.toLowerCase()}.jpg" aria-label="Übersichtsvideo Kapitel ${k}: ${KAPITEL[k]}"><source src="videos/${k.toLowerCase()}.mp4" type="video/mp4"><track kind="captions" srclang="de" label="Deutsch" src="videos/${k.toLowerCase()}.vtt"></video><button class="gp" aria-label="Video abspielen"><i>${PFEIL}</i><span>${minu(VIDEOS[k].d)}</span></button></div>`;
// verbindet Startknopf, Sprungmarken und den gemerkten Stand
function vbinden(box, marken) {
  const k = box.dataset.k, v = box.querySelector("video"), an = () => { v.controls = true; box.classList.add("an"); v.play().catch(() => {}); }; let ziel = null;
  box.querySelector(".gp").onclick = () => { an(); v.focus(); }; v.onplay = () => { v.controls = true; box.classList.add("an"); };
  // Manche Server können nicht mitten in die Datei springen: dann einmal ganz laden
  const springe = (t) => { ziel = t; an(); const los = () => { v.currentTime = t; setTimeout(async () => { if (ziel !== t || Math.abs(v.currentTime - t) < 4) return; try { const b = await (await fetch(`videos/${k.toLowerCase()}.mp4`)).blob(); if (ziel !== t) return; v.src = URL.createObjectURL(b); v.onloadedmetadata = () => { v.currentTime = t; v.play().catch(() => {}); }; } catch {} }, 1500); }; v.readyState ? los() : v.addEventListener("loadedmetadata", los, { once: true }); };
  let war = -1; v.ontimeupdate = () => { const t = v.currentTime, S = VIDEOS[k].s, i = S.findLastIndex((s) => s[0] <= t + .3); if (marken && i !== war) { war = i; marken.forEach((b, j) => j === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")); } if (t > VIDEOS[k].d * .9 && !wert("opt", "v-" + k)) setze("opt", "v-" + k, 1); };
  if (marken) marken.forEach((b, i) => b.onclick = () => { springe(VIDEOS[k].s[i][0]); box.scrollIntoView({ block: "center", behavior: ruhig() ? "auto" : "smooth" }); });
}
const V = {
  videos() { M.innerHTML = `<h1>Kapitelvideos</h1><p class="lead">Jedes Kapitel als vertonte Übersicht mit animierten Schaubildern. Schau das Video vor der ersten Lektion oder als Wiederholung vor der Klausur.</p><div class="vgr">${Object.keys(VIDEOS).map((k) => vkarte(k)).join("")}</div>`; },
  video(k) {
    const S = VIDEOS[k].s, K = Object.keys(VIDEOS), nach = K[K.indexOf(k) + 1], l1 = offen0(k);
    M.innerHTML = `<section class="vsz voll" style="--k:${FARBE[k]}"><nav aria-label="Pfad"><a href="#videos">Kapitelvideos</a> / Kapitel ${k}</nav><h1>${KAPITEL[k]}</h1>${vbox(k)}</section>
    <div class="vg"><div><h2>Im Video</h2><div class="mk">${S.map(([t, h]) => `<button><time>${mmss(t)}</time><span>${h}</span></button>`).join("")}</div><div class="row" style="margin-top:26px"><a class="btn" href="#l-${l1.id}">Zur Lektion: ${l1.titel}</a></div></div>
    <div class="tr2"><h2>Zum Nachlesen</h2>${S.map(([, h, x]) => `<h3>${h}</h3><p>${esc(x)}</p>`).join("")}<p class="mut sm">Sprecherstimme computergeneriert. Untertitel schaltest du im Player ein.</p>${nach ? `<div style="max-width:380px;margin-top:34px"><h2>Nächstes Video</h2>${vkarte(nach)}</div>` : ""}</div></div>`;
    vbinden($(".vb"), $$(".mk button"));
  },
  start(_, bleib) {
    const n = LEKTIONEN.length, d = LEKTIONEN.filter((l) => wert("done", l.id)).length, next = LEKTIONEN.find((l) => !wert("done", l.id));
    const due = KARTEN.filter(faellig).length, dat = wert("opt", "datum") || "", offen = n - d;
    let plan = "Trag das Datum ein, dann siehst du, wie viel pro Tag nötig ist.", kopf = "Wann ist die Klausur?";
    if (dat) { const [y, m, t] = dat.split("-").map(Number), h = new Date(), tage = Math.round((new Date(y, m - 1, t) - new Date(h.getFullYear(), h.getMonth(), h.getDate())) / TAG), alle = Math.floor(tage / offen);
      if (tage > 0) { kopf = tage === 1 ? "Noch 1 Tag" : `Noch ${tage} Tage`; plan = !offen ? "Alle Lektionen erledigt. Jetzt Karteikarten und Probeklausur." : `${offen} ${offen === 1 ? "Lektion" : "Lektionen"} offen. ` + (offen > tage ? `Das sind ${Math.ceil(offen / tage)} am Tag.` : alle === 1 ? "Eine pro Tag genügt." : `Eine alle ${alle} Tage genügt.`); }
      else if (tage === 0) { kopf = "Heute ist Klausur"; plan = "Viel Erfolg!"; } else { kopf = "Klausur vorbei"; plan = "Trag ein neues Datum ein, wenn noch eine ansteht."; } }
    const hoch = [352, 318, 376, 398, 336, 366, 326], breit = [1, 1.05, 1.1, 1.2, .95, 1.1, .9], X = Object.keys(KAPITEL), neue = KARTEN.filter(neuK).length;
    const film = mitFilm(); document.body.classList.toggle("flug0", film);
    const regal = `<section class="held voll${film ? "" : " oben"}"><div class="licht"></div><canvas class="staub" aria-hidden="true"></canvas><div class="hk">${film ? "<h2>Deine Bibliothek</h2>" : `<h1>${worte("BWL verstehen, von A bis G")}</h1>`}<div><p>Die komplette Vorlesung als Lektionen, Karteikarten und Übungen. Dazu Rechner, mit denen du jede Formel selbst ausprobierst.</p><div class="row"><a class="btn" href="#${next ? "l-" + next.id : "klausur"}">${next ? (d ? "Weiterlernen" : "Erste Lektion öffnen") : "Zur Probeklausur"}</a><a class="btn o" href="#lektionen">Alle Lektionen</a></div></div></div>
    <div class="platz"><div class="regal${bleib === 1 || film ? "" : " ein"}">${X.map((k, i) => { const l = LEKTIONEN.find((x) => x.k === k && !wert("done", x.id)) || LEKTIONEN.find((x) => x.k === k); return `<a class="buch" href="#l-${l.id}" data-b="${k}" data-t="${KAPITEL[k]}" data-l="${l.id}" style="--k:${FARBE[k]};--h:${hoch[i]}px;--b:${breit[i]};--i:${i}"><span class="kk"><span class="ob"></span><span class="dl"></span><span class="dk"></span><span class="rk"><b>${k}</b><span>${KAPITEL[k]}</span></span></span></a>`; }).join("")}</div></div>
    <div class="brett voll">${X.map((k, i) => { const [a, b] = stand(k); return `<div style="--b:${breit[i]}" aria-label="Kapitel ${k}: ${a} von ${b} Lektionen gelernt">${a}/${b}<span class="track" style="display:block"><i style="width:${a / b * 100}%"></i></span></div>`; }).join("")}</div></section>`;
    M.innerHTML = `${film ? filmHtml(next, d) : regal}
    <section class="heute" aria-label="Dein Stand heute"><div><span class="mut">${d} von ${n} Lektionen gelernt</span><h2>${next ? next.titel : "Alle Lektionen geschafft"}</h2><p>${next ? next.kern : "Jetzt lohnt sich die Probeklausur."}</p><a class="mehrl" href="#${next ? "l-" + next.id : "klausur"}">${next ? "Lektion öffnen" : "Zur Probeklausur"}</a></div>
    <div><span class="mut">Karteikarten</span><h2>${due ? (due === 1 ? "1 Karte ist fällig" : due + " Karten sind fällig") : "Heute nichts fällig"}</h2><p>${due ? "Ein paar Minuten reichen, damit nichts verloren geht." : neue ? `${neue} neue Karten warten auf dich.` : "Morgen geht es weiter."}</p><a class="mehrl" href="#karten">Karten lernen</a></div>
    <div><label class="mut" for="datum">Klausurtermin</label><h2>${kopf}</h2><p>${plan}</p><input type="date" id="datum" value="${dat}"></div></section>
    ${film ? regal : ""}<section class="sek g voll" style="border-top:0"><div class="kopf"><h2>Formeln, die auf dich reagieren</h2><p>Bewege den Regler und sieh, wie sich Nutzenfunktion und Sicherheitsäquivalent verschieben. ${Object.keys(TOOLS).length} solcher Rechner und Modelle stecken in den Lektionen.</p></div><div data-tool="risiko"></div><p style="margin:26px 0 0"><a class="mehrl" href="#rechner">Alle Rechner ansehen</a></p></section>
    <section class="sek"><div class="kopf"><h2>Üben, bis es sitzt</h2><p>Jede Antwort wird sofort erklärt. Was du nicht weißt, kommt wieder.</p></div><div class="vor"><div><div class="q" id="vq"></div><div class="row" style="margin-top:auto"><button class="btn o" id="vn">Andere Frage</button><a class="mehrl" href="#quiz">Zum Quiz</a></div></div><div class="p"><h3>Karteikarten</h3><p>Tippe die Karte an.</p><button class="karte" id="vk"></button><a class="mehrl" href="#karten">Alle Karten lernen</a></div></div></section>
    <section class="zahlen" style="padding-bottom:clamp(56px,8vw,120px)">${[["lektionen", n, "Lektionen", "mit Foliennummern und Beispielen"], ["quiz", QUIZ.length, "Quizfragen", "jede mit Erklärung"], ["karten", KARTEN.length, "Karteikarten", "mit Wiederholungsplan"], ["rechner", Object.keys(TOOLS).length, "Rechner", "vorbelegt mit Fällen der Vorlesung"]].map(([h, z0, t, u]) => `<a href="#${h}"><b>${rolle(z0)}</b><strong>${t}</strong><span class="mut">${u}</span></a>`).join("")}</section>
    <section class="kl voll"><div><h2>Die Generalprobe vor der Klausur</h2><p style="margin:18px 0 26px">Das Klausurtraining der Vorlesung mit laufender Uhr, Musterlösungen und Selbstbewertung.</p><div class="row"><a class="btn" href="#klausur">Probeklausur öffnen</a><a class="btn o" href="#aufgaben">Übungsaufgaben</a></div></div><dl>${KLAUSUR.map((a) => `<dt>${a.t}</dt><dd>${a.p} Punkte</dd>`).join("")}</dl></section>`;
    $("#datum").onchange = (e) => { setze("opt", "datum", e.target.value); zeige(1); };
    setzeTools();
    buehne($(".held")); rollen(M); if (film) { filmAn(); const rg = $(".regal"), ioRegal = new IntersectionObserver((E) => { if (E[0].isIntersecting) { ioRegal.disconnect(); rg.classList.add("ein"); } }, { threshold: .15 }); ioRegal.observe(rg); }
    $$(".buch").forEach((a) => a.onclick = (e) => { if (ruhig() || e.metaKey || e.ctrlKey || e.shiftKey || document.querySelector(".flug")) return; e.preventDefault(); aufschlagen(a, L[a.dataset.l].titel, () => { ohneBlende = true; location.hash = "l-" + a.dataset.l; }); });
    const Z = S.vor = S.vor || { q: rand(QUIZ), k: rand(KARTEN), b: false }, vq = () => frage($("#vq"), QUIZ[Z.q]), vk = () => { const k = KARTEN[Z.k], e = $("#vk"); e.className = "karte" + (Z.b ? " b" : ""); e.innerHTML = Z.b ? `<small>${esc(k[1])}</small><span>${esc(k[2])}</span>` : `<span>${esc(k[1])}</span>`; };
    vq(); vk(); $("#vn").onclick = () => { Z.q = rand(QUIZ); vq(); }; $("#vk").onclick = () => wende($("#vk"), () => { if (Z.b) Z.k = rand(KARTEN); Z.b = !Z.b; vk(); return $("#vk"); });
  },
  mehr() { M.innerHTML = `<h1>Üben und nachschlagen</h1>${modi()}`; },
  lektionen() {
    M.innerHTML = `<h1>Alle Lektionen</h1><p class="lead">Lies eine Lektion, probiere die Rechner aus und beantworte am Ende die Kontrollfragen.</p>${Object.entries(KAPITEL).map(([k, t]) => { const [a, b] = stand(k); return `<section class="lp" style="--k:${FARBE[k]}"><div><span class="tile">${k}</span><h2>${t}</h2><p class="mut" style="margin:8px 0 0">${a} von ${b} gelernt</p><div class="track"><i style="width:${a / b * 100}%"></i></div>${vkarte(k, "Übersicht als Video")}</div><div>${LEKTIONEN.filter((l) => l.k === k).map((l) => `<a class="tr" href="#l-${l.id}"><strong>${l.titel}${wert("done", l.id) ? ' <span class="hk0">✓</span>' : ""}</strong><span class="mut">${l.kern}</span></a>`).join("")}</div></section>`; }).join("")}`;
  },
  lektion(id) {
    const l = L[id], i = LEKTIONEN.indexOf(l), vor = LEKTIONEN[i - 1], nach = LEKTIONEN[i + 1], Q = QUIZ.filter((q) => q[0] === id), K = KARTEN.filter((k) => k[0] === id).length, A = [...AUFGABEN.map((a, j) => [a, "a-" + j]), ...KLAUSUR.map((a, j) => [a, "klausur"])].filter(([a]) => a.l === id), kl = LEKTIONEN.filter((x) => x.k === l.k);
    M.innerHTML = `<header class="lband voll" data-k="${l.k}" style="--k:${FARBE[l.k]}"><div class="bandbild" id="band"></div><nav aria-label="Pfad"><a href="#lektionen">Lektionen</a> / ${KAPITEL[l.k]}</nav><h1>${worte(l.titel)}</h1><p class="lead">${l.kern}</p><div class="row"><div class="gross" role="group" aria-label="Schriftgröße"><button id="gm" aria-label="Schrift kleiner" style="font-size:15px">A</button><button id="gp" aria-label="Schrift größer" style="font-size:21px">A</button></div><span class="sm">Lektion ${kl.indexOf(l) + 1} von ${kl.length}, Folien ${l.folien}</span><a class="vl" href="#v-${l.k.toLowerCase()}">${PFEIL}Kapitelvideo, ${mmss(VIDEOS[l.k].d)}</a></div></header>
    <div class="les" style="--k:${FARBE[l.k]}"><article class="art"><label class="pick"><span class="sm mut">Lektion wählen</span><select class="in" id="lwahl">${Object.entries(KAPITEL).map(([k, t]) => `<optgroup label="${k} ${t}">${LEKTIONEN.filter((x) => x.k === k).map((x) => `<option value="${x.id}"${x === l ? " selected" : ""}>${x.titel}</option>`).join("")}</optgroup>`).join("")}</select></label>
    ${kl[0] === l ? `<div class="vein">${vbox(l.k)}<p class="mut sm">Das ganze Kapitel ${l.k} im Überblick. <a href="#v-${l.k.toLowerCase()}">Mit Sprungmarken und Text öffnen</a></p></div>` : ""}${md(l.text)}
    ${A.length ? `<h3>Passende Aufgaben</h3><ul>${A.map(([a, h]) => `<li><a href="#${h}">${h === "klausur" ? "Probeklausur: " : ""}${a.t}</a></li>`).join("")}</ul>` : ""}
    <section class="ab" id="kfs"><h2>Kontrollfragen</h2><div id="kf">${Q.map(() => '<div class="q" style="margin:26px 0 34px"></div>').join("")}</div>
    <div class="row"><button class="btn" id="fertig"></button>${K ? `<a class="btn o" id="zuk" href="#karten">${K === 1 ? "1 Karteikarte" : K + " Karteikarten"} dazu</a>` : ""}</div>
    <div class="nn">${vor ? `<a href="#l-${vor.id}"><small>Zurück</small>${vor.titel}</a>` : "<span></span>"}${nach ? `<a href="#l-${nach.id}"><small>Weiter</small>${nach.titel}</a>` : ""}</div></section></article>
    <nav class="toc" aria-label="In dieser Lektion und im Kapitel"><strong>In dieser Lektion</strong><div id="ab"></div><strong>Kapitel ${l.k}</strong><div>${kl.map((x) => `<a href="#l-${x.id}"${x === l ? ' aria-current="page"' : ""} class="${wert("done", x.id) ? "d" : ""}">${x.titel}</a>`).join("")}</div><a href="#lektionen">Alle Lektionen</a></nav></div>`;
    const art = $(".art"), H = [...$$(".art > h3"), $("#kfs h2")]; $("#ab").innerHTML = H.map((h, j) => `<button data-j="${j}">${h.textContent}</button>`).join(""); $$("#ab button").forEach((b) => b.onclick = () => H[b.dataset.j].scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }));
    const gr = (x) => { const g = Math.min(1.3, Math.max(.9, Math.round(((wert("opt", "gr") || 1) + x) * 10) / 10)); if (x) setze("opt", "gr", g); art.style.setProperty("--gr", g); }; gr(0); $("#gm").onclick = () => gr(-.1); $("#gp").onclick = () => gr(.1);
    $$("#kf .q").forEach((e, j) => frage(e, Q[j]));
    const f = $("#fertig"), be = () => { const w = wert("done", id); f.textContent = w ? "✓ Gelernt" : "Als gelernt markieren"; f.classList.toggle("o", !!w); f.setAttribute("aria-pressed", !!w); }; be();
    f.onclick = () => { setze("done", id, wert("done", id) ? 0 : 1); be(); if (wert("done", id)) konfetti(...mitte(f), 110, FEST()); const a = $(".toc a[aria-current]"); a && a.classList.toggle("d", !!wert("done", id)); };
    $("#lwahl").onchange = (e) => location.hash = "l-" + e.target.value;
    if ($("#zuk")) $("#zuk").onclick = () => S.karten = { kap: "", liste: shuffle(KARTEN.filter((k) => k[0] === id)).map((k) => k.key), i: 0, auf: false, ok: 0, von: K };
    setzeTools(); if ($(".vb")) vbinden($(".vb"));
    const bd = $("#band"); if (mitFilm() && innerWidth >= 800) setTimeout(() => { if (bd.isConnected) FILM.binden(bd, "band", () => "ABCDEFG".indexOf(l.k) + 1).then((ok) => { if (ok) bd.parentElement.classList.add("film3"); }).catch(() => { filmAus = true; }); }, FILM.stand.war ? 0 : 350);
  },
  karten() {
    const s = S.karten, byKey = (k) => KARTEN.find((x) => x.key === k);
    if (!s) { const kap = S.kkap || "", A = KARTEN.filter((k) => !kap || L[k[0]].k === kap), D = A.filter(faellig), N = A.filter(neuK), sicher = A.filter((k) => P.cards[k.key] && P.cards[k.key][0] >= 3).length;
      M.innerHTML = `<h1>Karteikarten</h1><p class="lead">Gewusste Karten kommen nach 1, 3, 7, 14 und 30 Tagen wieder, nicht gewusste sofort.</p>${chips(KAPC, kap)}${erg(["heute fällig", D.length, 1], ["neu", N.length], ["sicher (Stufe 3 und höher)", sicher], ["insgesamt", A.length])}<div class="row"><button class="btn" id="los" ${D.length + N.length ? "" : "disabled"}>${D.length + N.length ? "Runde starten" : "Heute nichts fällig"}</button><button class="btn o" id="alle">Alle durchblättern</button></div>`;
      $$(".chips button").forEach((b) => b.onclick = () => { S.kkap = b.dataset.v; zeige(1); });
      const go = (l) => { S.karten = { kap, liste: l.map((k) => k.key), i: 0, auf: false, ok: 0, von: l.length }; zeige(1); };
      $("#los").onclick = () => go([...shuffle(D), ...N].slice(0, 20)); $("#alle").onclick = () => go(shuffle(A)); return; }
    const k = byKey(s.liste[s.i]);
    if (!k) { M.innerHTML = `<h1>Runde geschafft</h1><p class="lead">${s.ok} von ${s.von} Karten auf Anhieb gewusst.</p><button class="btn" id="neu">Neue Runde</button>`; $("#neu").onclick = () => { S.karten = null; zeige(1); }; return; }
    M.innerHTML = `<div class="q mitte"><div class="row zw" style="margin-bottom:16px"><strong>Noch ${s.liste.length - s.i} Karten</strong><button class="btn o" id="ende">Beenden</button></div><button class="karte${s.auf ? " b" : ""}" id="karte"><small>${s.auf ? esc(k[1]) : "Kapitel " + L[k[0]].k + ", tippen zum Umdrehen"}</small><span>${esc(k[s.auf ? 2 : 1])}</span></button>
    <div class="row" style="margin-top:38px">${s.auf ? '<button class="btn o" id="nein">Nicht gewusst</button><button class="btn k" id="ja">Gewusst</button>' : '<button class="btn" id="um">Umdrehen</button>'}</div><p style="margin-top:18px" class="sm">Aus der Lektion ${lk(k[0])}</p></div>`;
    const um = () => wende($("#karte"), () => { s.auf = !s.auf; zeige(1); const j = $("#ja") || $("#um"); if (j) j.focus({ preventScroll: true }); return $("#karte"); }); $("#karte").onclick = um; if ($("#um")) $("#um").onclick = um;
    const weiter = (ok) => { const st = Math.max(0, wert("cards", k.key) || 0); const wdh = s.liste.indexOf(k.key) < s.i; setze("cards", k.key, ok ? (wdh ? 1 : Math.min(5, st + 1)) : 0); if (ok && !wdh) s.ok++; if (!ok) s.liste.push(k.key); s.i++; s.auf = false; zeige(1); };
    if (s.auf) { $("#ja").onclick = () => wirf($("#karte"), true, () => weiter(true)); $("#nein").onclick = () => wirf($("#karte"), false, () => weiter(false)); }
    $("#ende").onclick = () => { S.karten = null; zeige(1); };
  },
  quiz() {
    const s = S.quiz;
    if (!s) { const f = S.qf = S.qf || { kap: "", art: "alle" }, A = QUIZ.filter((q) => !f.kap || L[q[0]].k === f.kap), st = (q) => { const w = wert("quiz", q.key); return w === 1 ? "r" : w === 0 ? "f" : "n"; }, W = f.art === "falsch" ? A.filter((q) => st(q) === "f") : f.art === "neu" ? A.filter((q) => st(q) === "n") : A;
      M.innerHTML = `<h1>Quiz</h1><p class="lead">Zehn zufällige Fragen mit Erklärung nach jeder Antwort.</p><div id="c1">${chips(KAPC, f.kap)}</div><div id="c2">${chips([["alle", "Alle Fragen"], ["neu", "Nur neue"], ["falsch", "Nur falsch beantwortete"]], f.art)}</div>${erg(["zuletzt richtig", A.filter((q) => st(q) === "r").length], ["zuletzt falsch", A.filter((q) => st(q) === "f").length, 1], ["noch neu", A.filter((q) => st(q) === "n").length])}<button class="btn" id="los" ${W.length ? "" : "disabled"}>${W.length ? "Quiz starten" : "Keine Fragen in dieser Auswahl"}</button>`;
      $$("#c1 button").forEach((b) => b.onclick = () => { f.kap = b.dataset.v; zeige(1); }); $$("#c2 button").forEach((b) => b.onclick = () => { f.art = b.dataset.v; zeige(1); });
      $("#los").onclick = () => { S.quiz = { l: shuffle(W).slice(0, 10).map((q) => ({ k: q.key, o: shuffle(q[2].map((_, i) => i)), w: null })), i: 0 }; zeige(1); }; return; }
    const e = s.l[s.i], find = (k) => QUIZ.find((q) => q.key === k);
    if (!e) { const F = s.l.filter((x) => x.o[x.w] !== 0).map((x) => find(x.k)), n = s.l.length; M.innerHTML = `<div class="uhr">${n - F.length}/${n}</div><h1 style="margin:8px 0 18px">${F.length ? "Das solltest du wiederholen" : "Alles richtig"}</h1>${F.map((q) => `<div class="tr"><strong>${esc(q[1])}</strong>${esc(q[2][0])}. <span class="sm">${lk(q[0])}</span></div>`).join("")}<div class="row" style="margin-top:24px"><button class="btn" id="neu">Neues Quiz</button></div>`; $("#neu").onclick = () => { S.quiz = null; zeige(1); }; if (F.length <= n / 5) konfetti(innerWidth / 2, innerHeight * .5, 130, FEST()); return; }
    M.innerHTML = `<div class="q mitte"><div class="row zw"><strong>Frage ${s.i + 1} von ${s.l.length}</strong><button class="btn o" id="ende">Beenden</button></div><div class="track" style="margin:12px 0 20px"><i style="width:${s.i / s.l.length * 100}%"></i></div><div id="f"></div><button class="btn" id="w" hidden>${s.i + 1 < s.l.length ? "Nächste Frage" : "Zum Ergebnis"}</button></div>`;
    const w = $("#w"); frage($("#f"), find(e.k), e.o, (ok, j) => { e.w = j; w.hidden = false; w.focus(); }, e.w); if (e.w != null) w.hidden = false;
    w.onclick = () => { s.i++; zeige(1); }; $("#ende").onclick = () => { S.quiz = null; zeige(1); };
  },
  zuordnen() {
    const s = S.zu;
    if (!s) { M.innerHTML = `<h1>Zuordnen</h1><p class="lead">Sortiere Fälle in die richtige Gruppe. Das trainiert die Abgrenzungen, die in Klausuren oft gefragt werden.</p>${ZUORDNEN.map((x, i) => `<div class="tr"><button class="btn o" data-i="${i}" style="float:right;margin-left:12px">Start</button><strong>${x.t}</strong><span class="mut">${x.i.length} Fälle, ${lk(x.l)}</span></div>`).join("")}`; $$("[data-i]").forEach((b) => b.onclick = () => { S.zu = { n: +b.dataset.i, o: shuffle(ZUORDNEN[b.dataset.i].i.map((_, i) => i)), i: 0, ok: 0, w: null }; zeige(1); }); return; }
    const Z = ZUORDNEN[s.n], c = Z.i[s.o[s.i]];
    if (!c) { M.innerHTML = `<div class="uhr">${s.ok}/${Z.i.length}</div><h1 style="margin:8px 0 18px">${Z.t}</h1><div class="row"><button class="btn" id="noch">Noch einmal</button><button class="btn o" id="neu">Andere Übung</button></div><p style="margin-top:20px">${lk(Z.l)}</p>`; $("#noch").onclick = () => { S.zu = { n: s.n, o: shuffle(Z.i.map((_, i) => i)), i: 0, ok: 0, w: null }; zeige(1); }; $("#neu").onclick = () => { S.zu = null; zeige(1); }; return; }
    M.innerHTML = `<div class="q mitte"><div class="row zw"><strong>${Z.t}: ${s.i + 1} von ${Z.i.length}</strong><button class="btn o" id="ende">Beenden</button></div><h2 style="margin:26px 0">${c[0]}</h2>${Z.g.map((g, j) => `<button class="opt${s.w != null ? (j === c[1] ? " ok" : j === s.w ? " no" : "") : ""}" data-j="${j}" ${s.w != null ? "disabled" : ""}>${esc(g)}</button>`).join("")}${s.w != null ? `<div class="box" aria-live="polite"><b>${s.w === c[1] ? "Richtig" : "Leider falsch"}</b>${c[2]}</div><button class="btn" id="w">Weiter</button>` : ""}</div>`;
    $$(".opt").forEach((b) => b.onclick = () => { s.w = +b.dataset.j; if (s.w === c[1]) s.ok++; zeige(1); const x = $$(".opt")[s.w]; x.classList.add("jetzt"); if (s.w === c[1]) { const r0 = x.getBoundingClientRect(); konfetti(r0.left + 28, r0.top + r0.height / 2, 16, FEST()); } $("#w").focus(); });
    if ($("#w")) $("#w").onclick = () => { s.i++; s.w = null; zeige(1); }; $("#ende").onclick = () => { S.zu = null; zeige(1); };
  },
  rechner(id) {
    if (id && TOOLS[id]) { M.innerHTML = `<p><a href="#rechner">← Alle Rechner</a></p><h1>${TOOLS[id].t}</h1><div data-tool="${id}"></div><p>Theorie dazu: ${lk(TOOLS[id].l)}</p>`; setzeTools(); $(".tool h3").remove(); return; }
    M.innerHTML = `<h1>Rechner und Modelle</h1><p class="lead">Jeder Rechner ist mit einem Beispiel aus der Vorlesung vorbelegt. Ändere die Zahlen und beobachte die Wirkung.</p>${Object.keys(KAPITEL).map((k) => { const T = Object.entries(TOOLS).filter(([, t]) => L[t.l].k === k); return T.length ? `<div class="kap" style="--k:${FARBE[k]}"><b>${k}</b><h2>${KAPITEL[k]}</h2></div>${T.map(([i, t]) => `<a class="tr" href="#r-${i}"><strong>${t.t}</strong></a>`).join("")}` : ""; }).join("")}`;
  },
  trainer() {
    const s = S.tr = S.tr || { id: "kw", a: null, e: [], fertig: false, n: 0, ok: 0 }, G = GEN[s.id]; if (!s.a) { s.a = G.neu(); s.e = s.a.a.map(() => ""); s.fertig = false; }
    const passt = (e, w) => { const x = zahl(e); return e.trim() !== "" && Math.abs(x - w) <= Math.max(.011, Math.abs(w) * .002); };
    M.innerHTML = `<h1>Rechentrainer</h1><p class="lead">Neue Zahlen bei jeder Aufgabe. Kleine Rundungsunterschiede werden akzeptiert.</p>${chips(Object.entries(GEN).map(([k, g]) => [k, g.t]), s.id)}<div class="q" style="margin-top:26px"><h2>${s.a.q}</h2><form id="tf"><div class="felder">${s.a.a.map(([n, w, e], i) => `<label>${n} in ${e}<input id="tr-${i}" inputmode="decimal" autocomplete="off" value="${esc(s.e[i])}" ${s.fertig ? "disabled" : ""}>${s.fertig ? `<span style="color:var(${passt(s.e[i], w) ? "--ok" : "--bad"})">${passt(s.e[i], w) ? "✓ richtig" : "✗ " + z(w)}</span>` : ""}</label>`).join("")}</div>${s.fertig ? "" : '<button class="btn">Prüfen</button>'}</form>${s.fertig ? `<div class="box"><b>Lösungsweg</b>${inl(s.a.s)}</div><div class="row"><button class="btn" id="n">Neue Aufgabe</button><span>${lk(G.l)}</span></div>` : ""}<p class="mut" style="margin-top:20px">${s.ok} von ${s.n} Aufgaben vollständig richtig</p></div>`;
    $$(".chips button").forEach((b) => b.onclick = () => { s.id = b.dataset.v; s.a = null; zeige(1); });
    $$("#tf input").forEach((x, i) => x.oninput = () => s.e[i] = x.value);
    $("#tf").onsubmit = (e) => { e.preventDefault(); if (s.fertig) return; s.fertig = true; s.n++; if (s.a.a.every(([, w], i) => passt(s.e[i], w))) s.ok++; zeige(1); $("#n").focus(); };
    if ($("#n")) $("#n").onclick = () => { s.a = null; zeige(1); $("#tr-0").focus(); };
  },
  aufgaben(j) {
    M.innerHTML = `<h1>Übungsaufgaben</h1><p class="lead">Die Aufgaben aus dem Anhang der Vorlesung. Rechne zuerst selbst, dann öffne die Lösung.</p>${AUFGABEN.map((a, i) => `<details class="auf" id="auf-${i}"${+j === i && j != null ? " open" : ""}><summary>${a.t} <span class="mut sm" style="font-weight:500">Folie ${a.f}</span></summary>${md(a.a)}<details class="auf"><summary>Lösung zeigen</summary><div class="lsg">${md(a.s)}</div></details><p class="sm">${lk(a.l)}</p></details>`).join("")}`;
    if (j != null && $("#auf-" + j)) $("#auf-" + j).scrollIntoView();
  },
  klausur() {
    const s = S.kl, sp = () => leg("bwl-klausur", s), sum = KLAUSUR.reduce((x, a) => x + a.p, 0), min = KLAUSUR.reduce((x, a) => x + a.m, 0), pk = () => KLAUSUR.reduce((x, a, i) => x + (+s.pkt[i] || 0), 0);
    M.innerHTML = `<div class="top"><div><h1>Probeklausur</h1><p>Das Klausurtraining der Vorlesung: ${KLAUSUR.length} Aufgaben, ${sum} Punkte, ${min} Minuten. Schreibe deine Antworten, vergleiche mit der Lösung und vergib dir selbst Punkte. Antworten bleiben in diesem Browser gespeichert.</p></div><div><div class="uhr" id="uhr" role="timer">${min}:00</div><div class="row" style="margin-top:12px"><button class="btn" id="uhrb"></button><button class="btn o" id="leer">Neu beginnen</button></div></div></div>
    ${KLAUSUR.map((a, i) => `<section class="ka"><h2>${i + 1}. ${a.t}</h2><p class="mut">${a.p} Punkte, ca. ${a.m} Minuten, Folie ${a.f}</p><div class="art">${md(a.a)}<label><span class="sm" style="font-weight:700">Deine Antwort</span><textarea class="in" id="kl-${i}" rows="6">${esc(s.txt[i] || "")}</textarea></label><details class="auf" data-d="${i}"${s.auf[i] ? " open" : ""} style="margin-top:14px"><summary>Lösung zeigen und bewerten</summary><div class="lsg">${md(a.s)}</div><label class="felder" style="display:block"><span style="font-weight:700">Deine Punkte: <output>${zk(+s.pkt[i] || 0)}</output> von ${a.p}</span><input type="range" id="kp-${i}" min="0" max="${a.p}" step="0.5" value="${s.pkt[i] || 0}"></label></details><p class="sm">${lk(a.l)}</p></div></section>`).join("")}
    <div class="summe"><span>Dein Ergebnis</span><b id="summe"></b><span id="urteil"></span></div>`;
    const erge = () => { const p = pk(), q = p / sum; $("#summe").textContent = `${zk(p)} von ${sum} Punkten (${z(q * 100, 0)} %)`; $("#urteil").textContent = !Object.keys(s.pkt).length ? "Noch nicht bewertet." : q >= .85 ? "Sehr stark. Festige nur noch die Lücken." : q >= .5 ? "Über der Hälfte. Wiederhole die Lektionen zu den schwachen Aufgaben." : "Unter der Hälfte. Arbeite die verlinkten Lektionen noch einmal durch."; }; erge();
    KLAUSUR.forEach((a, i) => { $("#kl-" + i).oninput = (e) => { s.txt[i] = e.target.value; sp(); }; $("#kp-" + i).oninput = (e) => { s.pkt[i] = +e.target.value; e.target.parentElement.querySelector("output").textContent = zk(s.pkt[i]); sp(); erge(); }; });
    $$("[data-d]").forEach((d) => d.ontoggle = () => { s.auf[d.dataset.d] = d.open; sp(); });
    const u = $("#uhr"), ub = $("#uhrb"); const tick = () => { if (!u.isConnected) return; const r = s.ende ? Math.max(0, Math.ceil((s.ende - Date.now()) / 1000)) : s.rest ?? min * 60; u.textContent = Math.floor(r / 60) + ":" + String(r % 60).padStart(2, "0"); ub.textContent = s.ende ? (r ? "Pause" : "Zeit abgelaufen") : s.rest != null ? "Weiter" : "Zeit starten"; if (s.ende && r) setTimeout(tick, 500); }; tick();
    ub.onclick = () => { if (s.ende) { const r = Math.ceil((s.ende - Date.now()) / 1000); if (r <= 0) return; s.rest = r; s.ende = 0; } else { s.ende = Date.now() + (s.rest ?? min * 60) * 1000; delete s.rest; } sp(); tick(); };
    $("#leer").onclick = (e) => { const b = e.target; if (!b.dataset.x) { b.dataset.x = 1; b.textContent = "Antworten löschen? Noch einmal tippen"; return; } S.kl = { ende: 0, txt: {}, pkt: {}, auf: {} }; leg("bwl-klausur", S.kl); zeige(1); };
  },
  suche() {
    M.innerHTML = `<h1>Suche</h1><p class="lead">Durchsucht Lektionen, Karteikarten und Aufgaben.</p><input class="in" id="sq" type="search" aria-label="Suchbegriff" value="${esc(S.suche)}" placeholder="z. B. Bezugsrecht" style="max-width:640px;font-size:20px;min-height:58px;padding-inline:20px"><div id="sr" aria-live="polite" style="margin-top:18px;max-width:820px"></div>`;
    const los = () => $("#sr").innerHTML = treffer(S.suche); $("#sq").oninput = (e) => { S.suche = e.target.value; los(); }; los();
  }
};
const rein = (t) => t.replace(/<[^>]+>/g, "").replace(/\*\*/g, "").replace(/^@\w+$/gm, "").replace(/^(##|[-+!§>=]|--)\s/gm, "").replace(/\|/g, " · ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const mark = (t, q) => { const i = t.toLowerCase().indexOf(q); if (i < 0) return esc(t.slice(0, 130)); const a = Math.max(0, i - 60); return (a ? "…" : "") + esc(t.slice(a, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length, i + q.length + 90)) + "…"; };
function treffer(roh) {
  const q = roh.trim().toLowerCase(); if (q.length < 2) return '<p class="mut" style="margin-top:16px">Gib mindestens zwei Buchstaben ein.</p>';
  const A = LEKTIONEN.map((l) => { const x = rein(l.text); return { p: (l.titel.toLowerCase().includes(q) ? 100 : 0) + x.toLowerCase().split(q).length - 1 + (l.kern.toLowerCase().includes(q) ? 5 : 0), h: "l-" + l.id, t: l.titel, x: x.toLowerCase().includes(q) ? x : l.kern }; }).filter((x) => x.p).sort((a, b) => b.p - a.p);
  const K = KARTEN.filter((k) => (k[1] + k[2]).toLowerCase().includes(q)), U = AUFGABEN.map((a, i) => ({ h: "a-" + i, t: "Aufgabe: " + a.t, x: rein(a.a + " " + a.s) })).filter((a) => (a.t + a.x).toLowerCase().includes(q)), T = Object.entries(TOOLS).filter(([, t]) => t.t.toLowerCase().includes(q)), F = Object.entries(VIDEOS).flatMap(([k, v]) => v.s.filter((s) => (s[1] + s[2]).toLowerCase().includes(q)).slice(0, 1).map((s) => [k, s]));
  if (!(A.length + K.length + U.length + T.length)) return `<p style="margin-top:16px">Nichts gefunden zu „${esc(roh)}“. Versuche einen kürzeren Begriff.</p>`;
  return (T.length ? `<h3>Rechner</h3>${T.map(([i, t]) => `<a class="tr" href="#r-${i}"><strong>${t.t}</strong></a>`).join("")}` : "") + (F.length ? `<h3>Videos</h3>${F.slice(0, 3).map(([k, s]) => `<a class="tr" href="#v-${k.toLowerCase()}"><strong>Kapitel ${k}: ${KAPITEL[k]}</strong><span class="mut">${s[1]}, ab ${mmss(s[0])}</span></a>`).join("")}` : "") + (K.length ? `<h3>Definitionen</h3>${K.slice(0, 5).map((k) => `<a class="tr" href="#l-${k[0]}"><strong>${esc(k[1])}</strong><span class="mut">${esc(k[2])}</span></a>`).join("")}` : "") + (A.length + U.length ? "<h3>Fundstellen</h3>" + [...A, ...U].map((a) => `<a class="tr" href="#${a.h}"><strong>${esc(a.t)}</strong><span class="mut">${mark(a.x, q)}</span></a>`).join("") : "");
}

// ---------- Navigation ----------
const ort = () => { const h = location.hash.slice(1); return L[h.slice(2)] && h.startsWith("l-") || TOOLS[h.slice(2)] && h.startsWith("r-") || /^a-\d+$/.test(h) || /^v-[a-g]$/.test(h) || (V[h] && h !== "lektion" && h !== "video") ? h : "start"; };
function zeige(bleib) {
  const h = ort(), [a, b] = h.startsWith("l-") ? ["lektion", h.slice(2)] : h.startsWith("r-") ? ["rechner", h.slice(2)] : /^a-/.test(h) ? ["aufgaben", h.slice(2)] : /^v-/.test(h) ? ["video", h.slice(2).toUpperCase()] : [h];
  document.body.dataset.v = a; if (a !== "start") document.body.classList.remove("flug0"); V[a](b, bleib);
  const z0 = a === "lektion" ? "lektionen" : a === "video" ? "videos" : a;
  document.querySelectorAll(".nv a:not(.logo)").forEach((x) => { const n = x.hash.slice(1), an = n === z0 || (n === "mehr" && !["start", "lektionen", "karten", "quiz"].includes(z0)); an ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current"); });
  document.querySelectorAll(".dd").forEach((x) => { x.classList.remove("auf"); x.firstElementChild.setAttribute("aria-expanded", false); x.classList.toggle("hier", !!x.querySelector("[aria-current]")); });
  const nx = LEKTIONEN.find((l) => !wert("done", l.id)); document.getElementById("cta").href = "#" + (nx ? "l-" + nx.id : "klausur"); document.getElementById("cta").textContent = nx ? (LEKTIONEN.some((l) => wert("done", l.id)) ? "Weiterlernen" : "Jetzt starten") : "Probeklausur";
  balken();
  if (bleib !== 1 && a !== "aufgaben") scrollTo(0, 0);
}
const LB = document.getElementById("lese"), balken = () => { const h = document.documentElement; LB.style.transform = `scaleX(${ort().startsWith("l-") ? Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - innerHeight)) : 0})`; };
addEventListener("scroll", balken, { passive: true });
addEventListener("hashchange", () => { const blende = document.startViewTransition && !ruhig() && !ohneBlende; ohneBlende = false; if (!blende) { zeige(); return; } const v = document.startViewTransition(() => zeige()); v.ready.catch(() => {}); v.finished.catch(() => {}); });
addEventListener("keydown", (e) => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return; if (/^[1-6]$/.test(e.key) && (ort() === "quiz" || ort() === "zuordnen")) { const b = $$(".opt:enabled")[e.key - 1]; if (b) b.click(); } });
// Menüs, Suchfenster, Zurücksetzen
const menu = (x, an) => { document.querySelectorAll(".dd").forEach((d) => { const o = d === x && an; d.classList.toggle("auf", o); d.firstElementChild.setAttribute("aria-expanded", o); }); };
document.querySelectorAll(".dd").forEach((d) => { const b = d.firstElementChild; d.onpointerenter = (e) => e.pointerType === "mouse" && menu(d, true); d.onpointerleave = (e) => e.pointerType === "mouse" && menu(d, false); b.onclick = (e) => menu(d, e.detail && e.pointerType === "mouse" ? true : !d.classList.contains("auf")); d.onfocusout = (e) => { if (!d.contains(e.relatedTarget)) menu(d, false); }; });
const pal = document.getElementById("pal"), pq = document.getElementById("pq"), pr = document.getElementById("pr");
const palAuf = () => { if (pal.open) return; pr.innerHTML = treffer(pq.value); pal.showModal(); pq.focus(); pq.select(); };
pq.oninput = () => { pr.innerHTML = treffer(pq.value); pr.scrollTop = 0; };
pal.querySelector("form").onsubmit = (e) => { if (e.submitter && document.activeElement !== pq) return; const a = pr.querySelector("a"); if (a && document.activeElement === pq) { location.hash = a.hash; } };
pal.onclick = (e) => { if (e.target === pal || e.target.closest("a")) pal.close(); };
pal.onkeydown = (e) => { if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return; e.preventDefault(); const A = [pq, ...pr.querySelectorAll("a")], i = A.indexOf(document.activeElement); A[Math.max(0, Math.min(A.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)))].focus(); };
document.getElementById("sb").onclick = palAuf; if (/Mac|iPhone|iPad/.test(navigator.userAgent)) document.getElementById("kbd").textContent = "⌘ K";
addEventListener("keydown", (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palAuf(); } if (e.key === "Escape") menu(null); });
document.getElementById("reset").onclick = (e) => { const b = e.target; if (!b.dataset.x) { b.dataset.x = 1; b.textContent = "Wirklich alles löschen? Noch einmal tippen"; return; } delete b.dataset.x; b.textContent = "Lernstand zurückgesetzt"; for (const g of ["done", "cards", "quiz"]) for (const k in P[g]) P[g][k] = [g === "done" ? 0 : -1, Date.now()]; leg("bwl-stand", P); fern(); zeige(1); };
const rb = document.getElementById("ruhe"), ruhe = (x) => { document.documentElement.classList.toggle("ruhe", !!x); rb.textContent = x ? "Animationen einschalten" : "Animationen ausschalten"; }; ruhe(wert("opt", "ruhe"));
rb.onclick = () => { const x = wert("opt", "ruhe") ? 0 : 1; setze("opt", "ruhe", x); ruhe(x); if (["start"].includes(ort()) || ort().startsWith("l-")) zeige(1); };
const hot = window.claude && claude.hot, start = (d) => { if (d && d.S) S = Object.assign(S, d.S); zeige(); };
if (hot && hot.snapshot) hot.snapshot(() => ({ S }));
if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
}

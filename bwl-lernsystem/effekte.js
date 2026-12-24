// Bewegung: 3D-Regal, Buch aufschlagen, Papierregen, Ziffernrollen. Alles endet bei ruhig() sofort im Endzustand.
const RUHE = matchMedia("(prefers-reduced-motion:reduce)");
const ruhig = () => RUHE.matches || document.documentElement.classList.contains("ruhe");
const WEICH = "cubic-bezier(.2,.8,.2,1)";

// Bühne: Regal folgt dem Zeiger, Licht wandert mit, Staub schwebt im Lichtkegel
function buehne(held) {
  const regal = held.querySelector(".regal"), licht = held.querySelector(".licht"), c = held.querySelector(".staub"), g = c.getContext("2d");
  if (ruhig()) return;
  let ry = 0, lx = .5, ly = .4, zx = null, zy = .4, sicht = true, W = 0, H = 0; const t0 = performance.now();
  const mass = () => { W = held.clientWidth; H = held.clientHeight; const d = Math.min(2, devicePixelRatio || 1); c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
  const roHeld = new ResizeObserver(mass); roHeld.observe(held); mass();
  const ioHeld = new IntersectionObserver((e) => { sicht = e[0].isIntersecting; }); ioHeld.observe(held);
  held.onpointermove = (e) => { if (e.pointerType !== "mouse") return; const r = held.getBoundingClientRect(); zx = (e.clientX - r.left) / r.width; zy = (e.clientY - r.top) / r.height; };
  held.onpointerleave = () => { zx = null; };
  const S = Array.from({ length: innerWidth < 700 ? 22 : 46 }, () => ({ x: Math.random(), y: Math.random(), r: .5 + Math.random() * 1.5, v: .1 + Math.random() * .35, p: Math.random() * 7 }));
  const bild = (t) => {
    if (!held.isConnected || ruhig()) { roHeld.disconnect(); ioHeld.disconnect(); regal.style.transform = ""; g.clearRect(0, 0, W, H); return; }
    requestAnimationFrame(bild); if (!sicht || document.hidden) return;
    const s = (t - t0) / 1000, X = zx ?? .5 + Math.sin(s * .45) * .3, Y = zx == null ? .4 : zy;
    ry += ((X - .5) * 11 - ry) * .055; lx += (X - lx) * .06; ly += (Y - ly) * .06;
    regal.style.transform = `rotateY(${ry.toFixed(3)}deg)`; licht.style.transform = `translate(${(lx * W - 600).toFixed(1)}px,${(ly * H - 600).toFixed(1)}px)`;
    g.clearRect(0, 0, W, H); g.fillStyle = "#f6e3b4";
    for (const q of S) { const x = ((q.x + Math.sin(s * .18 + q.p) * .03 + s * .004 * q.v) % 1) * W, y = ((q.y - s * .014 * q.v + 10) % 1) * H, d = Math.hypot(x - lx * W, y - ly * H); g.globalAlpha = Math.max(.05, .75 - d / 620) * (.6 + .4 * Math.sin(s * 1.3 + q.p)); g.beginPath(); g.arc(x, y, q.r, 0, 7); g.fill(); }
  };
  requestAnimationFrame(bild);
}

// Das angeklickte Buch fliegt aus dem Regal, schlägt auf, und die Seite wird zum Kopf der Lektion
function aufschlagen(a, titel, fertig) {
  const f = a.style.getPropertyValue("--k"), r = a.getBoundingClientRect(), H = Math.min(540, innerHeight * .62), W = H * .72, T = Math.min(r.width * H / r.height, H * .34);
  const e = document.createElement("div"); e.className = "flug"; e.style.cssText = `--k:${f};--w:${W}px;--h:${H}px;--t:${T}px`;
  e.innerHTML = `<div class="fb"><i class="hinten"></i><i class="seiten"></i><div class="blatt"><small>Kapitel ${a.dataset.b}</small><strong></strong></div><i class="ruecken"></i><div class="deckel"><b>${a.dataset.b}</b><span></span><i class="innen"></i></div></div>`;
  e.querySelector("strong").textContent = titel; e.querySelector(".deckel span").textContent = a.dataset.t; document.body.append(e);
  const b = e.firstElementChild, k = e.querySelector(".deckel"), dx = r.left + r.width / 2 - innerWidth / 2, dy = r.top + r.height / 2 - innerHeight / 2, s = r.height / H;
  const gross = Math.max(innerWidth / W, innerHeight / H) * 1.25; a.style.visibility = "hidden";
  const A = [e.animate([{ backgroundColor: "rgb(3 26 31/0)" }, { backgroundColor: "rgb(3 26 31/.82)" }], { duration: 420, fill: "both" }),
    b.animate([{ transform: `translate3d(${dx}px,${dy}px,0) scale(${s}) rotateY(90deg)`, easing: "cubic-bezier(.4,0,.2,1)" }, { transform: `translate3d(${dx * .5}px,${dy * .5 - 40}px,160px) scale(${(s + 1) / 2}) rotateY(58deg)`, offset: .2, easing: "cubic-bezier(.3,0,.2,1)" }, { transform: "translate3d(0,0,0) scale(1) rotateY(-14deg)", offset: .5, easing: "ease-in-out" }, { transform: `translate3d(${W * .22}px,0,0) scale(1.04) rotateY(-4deg)`, offset: .72, easing: "cubic-bezier(.6,0,.3,1)" }, { transform: `translate3d(0,0,0) scale(${gross}) rotateY(0deg)` }], { duration: 1500, fill: "both" }),
    k.animate([{ transform: `translateZ(${T / 2}px) rotateY(0deg)` }, { transform: `translateZ(${T / 2}px) rotateY(-168deg)` }], { delay: 640, duration: 620, easing: "cubic-bezier(.5,0,.2,1)", fill: "both" })];
  e.querySelectorAll(".blatt>*").forEach((x) => x.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 1120, duration: 210, fill: "both" }));
  let zu = false; const ende = () => { if (zu) return; zu = true; fertig(); const z = e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, delay: 60, fill: "both" }); z.onfinish = () => e.remove(); setTimeout(() => e.remove(), 900); };
  A[1].onfinish = ende; e.onclick = ende;
}

// Papierregen aus einem Punkt
function konfetti(x, y, n, F) {
  if (ruhig()) return;
  const c = document.createElement("canvas"), g = c.getContext("2d"), d = Math.min(2, devicePixelRatio || 1); c.className = "regen"; c.width = innerWidth * d; c.height = innerHeight * d; g.scale(d, d); document.body.append(c);
  const P = Array.from({ length: n }, () => { const w = -Math.PI / 2 + (Math.random() - .5) * 2.3, v = (n > 40 ? 9 : 5) + Math.random() * (n > 40 ? 11 : 5); return { x, y, a: Math.cos(w) * v, b: Math.sin(w) * v, w: 6 + Math.random() * 7, h: 9 + Math.random() * 8, r: Math.random() * 7, q: (Math.random() - .5) * .3, k: Math.random() * 7, f: F[Math.floor(Math.random() * F.length)] }; });
  let alt = performance.now(); const start = alt, D = n > 40 ? 2600 : 1100;
  const mal = (t) => { const s = Math.min(3, (t - alt) / 16.7), z0 = (t - start) / D; alt = t; g.clearRect(0, 0, innerWidth, innerHeight); if (z0 >= 1) { c.remove(); return; }
    for (const p of P) { p.b += .34 * s; p.a *= .985 ** s; p.b *= .985 ** s; p.x += (p.a + Math.sin(p.k) * .8) * s; p.y += p.b * s; p.r += p.q * s; p.k += .16 * s; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.scale(1, Math.cos(p.k)); g.globalAlpha = Math.min(1, (1 - z0) * 2.4); g.fillStyle = p.f; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); }
    requestAnimationFrame(mal); };
  requestAnimationFrame(mal);
}
const mitte = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

// Zahlen rollen wie ein Zählwerk, sobald sie sichtbar werden
const rolle = (n) => `<span class="rolle" role="img" aria-label="${n}">${String(n).split("").map((z0) => `<span><i data-z="${z0}" style="transform:translateY(-${z0 * 10}%)">${"0123456789".split("").join("<br>")}</i></span>`).join("")}</span>`;
function rollen(e) {
  if (ruhig()) return;
  const ioZahl = new IntersectionObserver((E) => E.forEach((x) => { if (!x.isIntersecting) return; ioZahl.unobserve(x.target); x.target.querySelectorAll("i").forEach((i, j) => i.animate([{ transform: "translateY(0)" }, { transform: i.style.transform }], { duration: 1300 + j * 260, easing: "cubic-bezier(.16,.9,.2,1)" })); }), { threshold: .2 });
  e.querySelectorAll(".rolle").forEach((r) => ioZahl.observe(r));
}
// Wörter einer Überschrift einzeln einblenden
const worte = (t) => t.split(" ").map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(" ");

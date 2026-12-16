'use strict';
/* =====================================================================
   MATLAB Quest: begehbare Pixelwelt
   14 Gebiete als zusammenhängende Schlange (4×4 Raster), jedes 30×22 Kacheln.
   Übungsplätze = Terminals, Stationen = Hütten, Endboss vor dem Tor zum nächsten Gebiet.
   ===================================================================== */
const TS = 16, RW = 30, RH = 22, GC = 4, GR = 4, WW = RW * GC, WH = RH * GR;
const T_G = 0, T_G2 = 1, T_FL = 2, T_P = 3, T_TREE = 4, T_WATER = 5, T_ROCK = 6;
const SOLID_T = new Set([T_TREE, T_WATER, T_ROCK]);
const THEMES = [
  { n: 'Startwiese', g: '#6cc04a', g2: '#58a83a', p: '#e2c88e', p2: '#c4a66a', tree: 'round', tc: '#2f8f3a', td: '#1e6127', tl: '#58c05a', fl: '#ffffff', w: '#3f8fd8' },
  { n: 'Summenfeld', g: '#a3cc4c', g2: '#8db83a', p: '#d9b46c', p2: '#b89150', tree: 'round', tc: '#4f9a2a', td: '#356b1a', tl: '#7fc24a', fl: '#ffd23f', w: '#3f8fd8' },
  { n: 'Zinswüste', g: '#ecca78', g2: '#dcb862', p: '#cfa45a', p2: '#b08640', tree: 'cactus', tc: '#4f9a4a', td: '#2f6a2f', tl: '#7cc46f', fl: '#ff7a59', w: '#3f9fd8' },
  { n: 'Binomi-Bucht', g: '#86d28e', g2: '#6fbd78', p: '#f2dfa6', p2: '#d6c08a', tree: 'palm', tc: '#2f9e57', td: '#1d6a3a', tl: '#5cc27e', fl: '#ff8fc7', w: '#38a6e0' },
  { n: 'Funktionswald', g: '#4f9e4a', g2: '#43883f', p: '#b99c6b', p2: '#9a7e50', tree: 'pine', tc: '#1f6b3a', td: '#124a27', tl: '#2f8a4f', fl: '#ffe066', w: '#3f8fd8' },
  { n: 'Komplexe Küste', g: '#cdeaff', g2: '#b6dcf5', p: '#9fc6e6', p2: '#82acd0', tree: 'crystal', tc: '#7fb8ff', td: '#4a7ed1', tl: '#e6f3ff', fl: '#ffffff', w: '#2f7fd0' },
  { n: 'Polynom-Sumpf', g: '#6f8f4c', g2: '#5f7d3f', p: '#8d7d58', p2: '#6f6040', tree: 'willow', tc: '#3f6230', td: '#2a4520', tl: '#5e8a45', fl: '#d4ff6a', w: '#4a7a6a' },
  { n: 'Vektorgebirge', g: '#92a98c', g2: '#7f957a', p: '#bdb5a5', p2: '#9c9484', tree: 'boulder', tc: '#7d7f8f', td: '#5a5c6a', tl: '#a6a8b8', fl: '#ff5d8f', w: '#3f8fd8' },
  { n: 'Matrix-Mine', g: '#8c6c50', g2: '#7a5c42', p: '#bb9d7c', p2: '#9a7d5e', tree: 'crystal', tc: '#33e1ff', td: '#178aa3', tl: '#c8f7ff', fl: '#33e1ff', w: '#2f6fa0' },
  { n: 'Leontief-Werk', g: '#7f8f80', g2: '#6f7f70', p: '#a7a7b0', p2: '#8a8a94', tree: 'pine', tc: '#3d5f42', td: '#283f2c', tl: '#567d5c', fl: '#ffb020', w: '#3f7fb0' },
  { n: 'Eigen-Nachtwald', g: '#3f4a80', g2: '#353f70', p: '#6c6ca6', p2: '#56568a', tree: 'dead', tc: '#2a2a50', td: '#1c1c38', tl: '#c084ff', fl: '#c084ff', w: '#2a3f8a' },
  { n: 'Newton-Vulkan', g: '#6b4a3c', g2: '#5a3c30', p: '#a8744c', p2: '#8a5a36', tree: 'lava', tc: '#3a2a26', td: '#221816', tl: '#ff6a3d', fl: '#ffb020', w: '#ff5a2a' },
  { n: 'Marktplatz', g: '#92d36c', g2: '#7cbf58', p: '#d6b694', p2: '#b89876', tree: 'round', tc: '#3f9a3a', td: '#286a26', tl: '#6fca5c', fl: '#ff6fa8', w: '#3f8fd8' },
  { n: 'Simplex-Tempel', g: '#dcd3a4', g2: '#cbc190', p: '#f2e8c4', p2: '#d6cba2', tree: 'pillar', tc: '#e8dcb0', td: '#a89a6a', tl: '#fff8dd', fl: '#7fb8ff', w: '#3f8fd8' },
  { n: 'See', g: '#6cc04a', g2: '#58a83a', p: '#e2c88e', p2: '#c4a66a', tree: 'round', tc: '#2f8f3a', td: '#1e6127', tl: '#58c05a', fl: '#ffffff', w: '#3f8fd8' },
  { n: 'See', g: '#6cc04a', g2: '#58a83a', p: '#e2c88e', p2: '#c4a66a', tree: 'pine', tc: '#1f6b3a', td: '#124a27', tl: '#2f8a4f', fl: '#ffffff', w: '#3f8fd8' },
];
const hsh = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 2246822519) >>> 0; h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; return (h ^ (h >>> 16)) >>> 0; };
const regionPos = k => { const row = Math.floor(k / GC), c = k % GC; return { col: row % 2 === 0 ? c : GC - 1 - c, row }; };
const GRIDK = {}; for (let k = 0; k < GC * GR; k++) { const p = regionPos(k); GRIDK[p.col + ',' + p.row] = k; }
const sideOf = (a, b) => b.col > a.col ? 'R' : b.col < a.col ? 'L' : b.row > a.row ? 'D' : 'U';

/* ---------------- Karte erzeugen ---------------- */
const WORLD = (() => {
  const map = new Uint8Array(WW * WH), res = new Uint8Array(WW * WH);
  const set = (x, y, t) => { map[y * WW + x] = t; };
  const resv = (x, y) => { if (x >= 0 && y >= 0 && x < WW && y < WH) res[y * WW + x] = 1; };
  const objs = [], regs = [];
  const NW = D.worlds.length;
  for (let k = 0; k < GC * GR; k++) {
    const { col, row } = regionPos(k), ox = col * RW, oy = row * RH, cx = ox + 15, cy = oy + 11;
    const lake = k >= NW;
    for (let y = oy; y < oy + RH; y++) for (let x = ox; x < ox + RW; x++) {
      const h = hsh(x, y) % 100, edge = x < ox + 2 || x > ox + RW - 3 || y < oy + 2 || y > oy + RH - 3;
      set(x, y, edge ? T_TREE : h < 14 ? T_G2 : T_G);
    }
    const R = { k, ox, oy, cx, cy, col, row, lake, theme: THEMES[k] };
    regs.push(R);
    if (lake) {
      for (let y = oy + 4; y < oy + RH - 4; y++) for (let x = ox + 4; x < ox + RW - 4; x++) {
        const dx = (x - cx) / 11, dy = (y - cy) / 7; if (dx * dx + dy * dy < 1 + (hsh(x, y, 3) % 10) / 60) set(x, y, T_WATER);
      }
      continue;
    }
    const w = D.worlds[k].id; R.w = w;
    const me = { col, row };
    R.entry = k > 0 ? sideOf(me, regionPos(k - 1)) : null;
    R.exit = k < NW - 1 ? sideOf(me, regionPos(k + 1)) : null;
    const path = (x, y) => { set(x, y, T_P); resv(x, y); };
    const open = s => {
      if (s === 'R') for (let x = ox + RW - 2; x < ox + RW; x++) { path(x, cy - 1); path(x, cy); }
      if (s === 'L') for (let x = ox; x < ox + 2; x++) { path(x, cy - 1); path(x, cy); }
      if (s === 'D') for (let y = oy + RH - 2; y < oy + RH; y++) { path(cx - 1, y); path(cx, y); }
      if (s === 'U') for (let y = oy; y < oy + 2; y++) { path(cx - 1, y); path(cx, y); }
    };
    [R.entry, R.exit].forEach(s => s && open(s));
    for (let x = ox + 2; x < ox + RW - 2; x++) { path(x, cy - 1); path(x, cy); }
    if (R.entry === 'U' || R.exit === 'U') for (let y = oy + 2; y < cy; y++) { path(cx - 1, y); path(cx, y); }
    if (R.entry === 'D' || R.exit === 'D') for (let y = cy; y < oy + RH - 2; y++) { path(cx - 1, y); path(cx, y); }
    // Übungsplätze
    let xs = [4, 7, 10, 13, 16, 19, 22];
    if (R.exit === 'L') xs = xs.reverse();
    const slots = []; xs.forEach(x => { slots.push([ox + x, cy - 4, -1]); slots.push([ox + x, cy + 3, 1]); });
    spotsOf(w).forEach((r, i) => {
      const [x, y, d] = slots[i];
      if (d < 0) { path(x, cy - 3); path(x, cy - 2); } else { path(x, cy + 1); path(x, cy + 2); }
      objs.push({ kind: 'spot', k, w, x, y, rid: r.id, solid: 1 }); resv(x, y);
    });
    // Stationen
    const st = [['quiz', 'Quiz-Hütte'], ['lexq', 'Befehls-Bibliothek']];
    if (D.calc.some(c => c.w === w)) st.push(['calc', 'Rechen-Kiosk']);
    if (recipesOf(w).length) st.push(['mixw', 'Trainingsplatz']);
    const sp = [[ox + 5, oy + 3, 1], [ox + RW - 7, oy + 3, 1], [ox + 5, oy + RH - 4, -1], [ox + RW - 7, oy + RH - 4, -1]];
    st.forEach(([mode, label], i) => {
      const [x, y, d] = sp[i];
      if (d > 0) for (let yy = y + 1; yy < cy - 1; yy++) path(x, yy); else for (let yy = cy + 1; yy < y; yy++) path(x, yy);
      objs.push({ kind: 'station', k, w, x, y, mode, label, solid: 1 }); resv(x, y);
    });
    // Endboss + Tor
    let bx, by, gx, gy, gw = 2, gh = 1;
    const ex = R.exit || 'R';
    if (ex === 'R') { bx = ox + RW - 4; by = cy - 1; gx = ox + RW - 2; gy = cy - 1; gw = 2; gh = 2; }
    if (ex === 'L') { bx = ox + 2; by = cy - 1; gx = ox; gy = cy - 1; gw = 2; gh = 2; }
    if (ex === 'D') { bx = cx - 1; by = oy + RH - 4; gx = cx - 1; gy = oy + RH - 2; gw = 2; gh = 2; }
    if (!R.exit) { bx = ox + RW - 5; by = cy - 1; }
    objs.push({ kind: 'boss', k, w, x: bx, y: by, wT: 2, hT: 2, dir: ex });
    for (let yy = by; yy < by + 2; yy++) for (let xx = bx; xx < bx + 2; xx++) resv(xx, yy);
    if (R.exit) objs.push({ kind: 'gate', k, w, x: gx, y: gy, wT: gw, hT: gh, dir: ex });
    // Kristall (Schnellreise) und Schild
    R.crystal = [ox + 17, cy - 2]; objs.push({ kind: 'crystal', k, w, x: ox + 17, y: cy - 2, solid: 1 }); resv(ox + 17, cy - 2);
    const sg = R.entry === 'L' ? [ox + 2, cy - 3] : R.entry === 'R' ? [ox + RW - 3, cy - 3] : R.entry === 'U' ? [cx + 1, oy + 3] : [cx - 3, cy - 2];
    objs.push({ kind: 'sign', k, w, x: sg[0], y: sg[1], solid: 1 }); resv(sg[0], sg[1]);
    R.start = k === 0 ? [cx, cy] : null;
  }
  // Deko: Bäume, Steine, Blumen, nur mit Abstand zu Wegen und Objekten
  const near = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < WW && yy < WH && res[yy * WW + xx]) return true; } return false; };
  for (const R of regs) {
    if (R.lake) continue;
    for (let y = R.oy + 2; y < R.oy + RH - 2; y++) for (let x = R.ox + 2; x < R.ox + RW - 2; x++) {
      const t = map[y * WW + x]; if (t !== T_G && t !== T_G2) continue;
      const h = hsh(x, y, 7) % 1000;
      if (near(x, y)) { if (h < 70) set(x, y, T_FL); continue; }
      if (Math.abs(y - R.cy) < 3) continue;
      if (h < 55) set(x, y, T_TREE); else if (h < 75) set(x, y, T_ROCK); else if (h < 150) set(x, y, T_FL);
    }
  }
  return { map, objs, regs };
})();
const REGS = WORLD.regs.filter(r => !r.lake);
const regionAtTile = (tx, ty) => { const k = GRIDK[Math.floor(tx / RW) + ',' + Math.floor(ty / RH)]; return k === undefined ? null : WORLD.regs[k]; };

/* ---------------- Pixelgrafik ---------------- */
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return [c, x]; }
function px(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
function drawTree(c, x, y, th, h) {
  const s = th.tree;
  if (s === 'round') { px(c, x + 6, y + 10, 4, 6, '#6b4423'); c.fillStyle = th.td; c.beginPath(); c.arc(x + 8, y + 8, 7, 0, 7); c.fill(); c.fillStyle = th.tc; c.beginPath(); c.arc(x + 8, y + 7, 6, 0, 7); c.fill(); px(c, x + 4, y + 4, 3, 2, th.tl); }
  else if (s === 'pine') { px(c, x + 7, y + 12, 2, 4, '#5a3a1e'); c.fillStyle = th.td; c.beginPath(); c.moveTo(x + 8, y + 1); c.lineTo(x + 15, y + 13); c.lineTo(x + 1, y + 13); c.fill(); c.fillStyle = th.tc; c.beginPath(); c.moveTo(x + 8, y + 1); c.lineTo(x + 13, y + 10); c.lineTo(x + 3, y + 10); c.fill(); px(c, x + 6, y + 5, 2, 2, th.tl); }
  else if (s === 'cactus') { px(c, x + 6, y + 3, 4, 12, th.tc); px(c, x + 2, y + 6, 3, 2, th.tc); px(c, x + 2, y + 4, 2, 3, th.tc); px(c, x + 11, y + 8, 3, 2, th.tc); px(c, x + 12, y + 5, 2, 4, th.tc); px(c, x + 7, y + 4, 1, 10, th.tl); px(c, x + 5, y + 15, 6, 1, th.td); }
  else if (s === 'palm') { px(c, x + 7, y + 6, 2, 10, '#8a6a3a'); px(c, x + 8, y + 9, 1, 1, '#6b4f2a'); c.fillStyle = th.tc; [[-6, -2], [6, -2], [-4, 2], [4, 2], [0, -4]].forEach(([dx, dy]) => { c.beginPath(); c.ellipse(x + 8 + dx / 1.5, y + 5 + dy / 2, 5, 2, dx / 8, 0, 7); c.fill(); }); px(c, x + 7, y + 4, 2, 2, '#6b4f2a'); }
  else if (s === 'crystal') { c.fillStyle = th.td; c.beginPath(); c.moveTo(x + 8, y + 1); c.lineTo(x + 13, y + 7); c.lineTo(x + 10, y + 15); c.lineTo(x + 5, y + 15); c.lineTo(x + 3, y + 7); c.fill(); c.fillStyle = th.tc; c.beginPath(); c.moveTo(x + 8, y + 2); c.lineTo(x + 11, y + 7); c.lineTo(x + 9, y + 14); c.lineTo(x + 6, y + 14); c.lineTo(x + 5, y + 7); c.fill(); px(c, x + 7, y + 4, 1, 6, th.tl); }
  else if (s === 'willow') { px(c, x + 7, y + 9, 2, 7, '#4a3a22'); c.fillStyle = th.tc; c.beginPath(); c.arc(x + 8, y + 6, 6, 0, 7); c.fill(); for (let i = 0; i < 5; i++) px(c, x + 3 + i * 2.5, y + 7, 1, 6 + (i % 2) * 2, th.td); }
  else if (s === 'boulder') { c.fillStyle = th.td; c.beginPath(); c.ellipse(x + 8, y + 10, 7, 6, 0, 0, 7); c.fill(); c.fillStyle = th.tc; c.beginPath(); c.ellipse(x + 8, y + 9, 6, 5, 0, 0, 7); c.fill(); px(c, x + 5, y + 6, 3, 2, th.tl); px(c, x + 3, y + 1, 4, 5, '#eef2ff'); px(c, x + 9, y + 2, 3, 4, '#eef2ff'); }
  else if (s === 'dead') { px(c, x + 7, y + 4, 2, 12, '#2a2440'); px(c, x + 3, y + 6, 4, 1, '#2a2440'); px(c, x + 9, y + 3, 4, 1, '#2a2440'); px(c, x + 3, y + 4, 1, 2, '#2a2440'); px(c, x + 12, y + 1, 1, 2, '#2a2440'); px(c, x + 10, y + 8, 2, 2, th.tl); }
  else if (s === 'lava') { c.fillStyle = th.td; c.beginPath(); c.moveTo(x + 2, y + 15); c.lineTo(x + 8, y + 2); c.lineTo(x + 14, y + 15); c.fill(); c.fillStyle = th.tc; c.beginPath(); c.moveTo(x + 4, y + 15); c.lineTo(x + 8, y + 5); c.lineTo(x + 12, y + 15); c.fill(); px(c, x + 7, y + 3, 2, 3, th.tl); px(c, x + 8, y + 6, 1, 4, '#ffb020'); }
  else if (s === 'pillar') { px(c, x + 4, y + 2, 8, 2, th.tc); px(c, x + 5, y + 4, 6, 10, th.tc); px(c, x + 6, y + 4, 1, 10, th.tl); px(c, x + 9, y + 4, 1, 10, th.td); px(c, x + 3, y + 14, 10, 2, th.td); }
}
function drawTile(c, t, x, y, th, tx, ty) {
  const h = hsh(tx, ty, 1);
  px(c, x, y, 16, 16, th.g);
  for (let i = 0; i < 4; i++) px(c, x + (h >> (i * 4)) % 15, y + (h >> (i * 4 + 2)) % 15, 1, 1, th.g2);
  if (t === T_G2) { for (let i = 0; i < 3; i++) { const a = x + 2 + (h >> (i * 5)) % 11, b = y + 3 + (h >> (i * 5 + 3)) % 10; px(c, a, b, 1, 2, th.g2); px(c, a + 2, b, 1, 2, th.g2); px(c, a + 1, b + 1, 1, 2, th.g2); } }
  else if (t === T_FL) { const a = x + 3 + h % 9, b = y + 3 + (h >> 4) % 9; px(c, a - 1, b, 3, 1, th.fl); px(c, a, b - 1, 1, 3, th.fl); px(c, a, b, 1, 1, '#ffd23f'); if (h % 3 === 0) { px(c, a + 5 - (a - x > 9 ? 9 : 0), b + 4 - (b - y > 9 ? 9 : 0), 2, 2, th.fl); } }
  else if (t === T_P) { px(c, x, y, 16, 16, th.p); for (let i = 0; i < 3; i++) px(c, x + 1 + (h >> (i * 4)) % 13, y + 1 + (h >> (i * 4 + 2)) % 13, 2, 1, th.p2); }
  else if (t === T_WATER) { px(c, x, y, 16, 16, th.w); c.globalAlpha = .35; px(c, x + (h % 8), y + 4, 5, 1, '#ffffff'); px(c, x + 6 + (h >> 3) % 6, y + 11, 4, 1, '#ffffff'); c.globalAlpha = 1; }
  else if (t === T_ROCK) { c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x + 8, y + 13, 6, 2, 0, 0, 7); c.fill(); px(c, x + 3, y + 6, 10, 7, '#8a8f9e'); px(c, x + 4, y + 5, 8, 1, '#a7acba'); px(c, x + 4, y + 7, 3, 2, '#c3c7d3'); px(c, x + 3, y + 12, 10, 1, '#6a6f7e'); }
  else if (t === T_TREE) { drawTree(c, x, y, th, h); }
}
const REGCV = WORLD.regs.map(R => {
  const [cv, c] = mk(RW * TS, RH * TS);
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) drawTile(c, WORLD.map[(R.oy + y) * WW + R.ox + x], x * TS, y * TS, R.theme, R.ox + x, R.oy + y);
  return cv;
});
// Figur: 4 Richtungen × 3 Bilder
const SKIN = '#f2c49b', HAIR = '#3a2a1e', SHIRT = '#2b54e6', PANTS = '#2a2a48', SHOE = '#1a1a2a';
const PLAYER = ['down', 'up', 'left', 'right'].map(dir => [0, 1, 2].map(f => {
  const [cv, c] = mk(16, 20);
  const leg = f === 0 ? 0 : f === 1 ? 1 : -1;
  c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(8, 18.5, 5, 1.6, 0, 0, 7); c.fill();
  px(c, 5, 14 + Math.max(0, leg), 2, 3 - Math.max(0, leg), PANTS); px(c, 9, 14 + Math.max(0, -leg), 2, 3 - Math.max(0, -leg), PANTS);
  px(c, 5, 17, 2, 1, SHOE); px(c, 9, 17, 2, 1, SHOE);
  px(c, 4, 9, 8, 6, SHIRT); px(c, 4, 9, 8, 1, '#5b7cff');
  px(c, 2 + (dir === 'right' ? 1 : 0), 10 + (f && dir !== 'up' && dir !== 'down' ? leg : 0), 2, 4, SHIRT); px(c, 12 - (dir === 'left' ? 1 : 0), 10 - (f && dir !== 'up' && dir !== 'down' ? leg : 0), 2, 4, SHIRT);
  px(c, 2 + (dir === 'right' ? 1 : 0), 14, 2, 1, SKIN); px(c, 12 - (dir === 'left' ? 1 : 0), 14, 2, 1, SKIN);
  px(c, 4, 2, 8, 7, SKIN);
  px(c, 4, 1, 8, 3, HAIR); px(c, 3, 2, 1, 4, HAIR); px(c, 12, 2, 1, 4, HAIR);
  if (dir === 'up') px(c, 4, 2, 8, 6, HAIR);
  if (dir === 'down') { px(c, 6, 5, 1, 2, '#1a1a2a'); px(c, 9, 5, 1, 2, '#1a1a2a'); px(c, 7, 7, 2, 1, '#c98a6a'); }
  if (dir === 'left') { px(c, 5, 5, 1, 2, '#1a1a2a'); px(c, 8, 2, 4, 5, HAIR); }
  if (dir === 'right') { px(c, 10, 5, 1, 2, '#1a1a2a'); px(c, 4, 2, 4, 5, HAIR); }
  px(c, 4, 9, 8, 1, '#ffcc33');
  return cv;
}));
function spriteTerminal(state) {
  const [cv, c] = mk(16, 22);
  c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(8, 20.5, 7, 1.8, 0, 0, 7); c.fill();
  px(c, 6, 14, 4, 6, '#4a4a6a'); px(c, 3, 19, 10, 2, '#3a3a58');
  px(c, 1, 3, 14, 11, '#20203a'); px(c, 2, 4, 12, 9, state === 'gold' ? '#ffcc33' : state === 'done' ? '#46ec8c' : '#33e1ff');
  px(c, 3, 6, 3, 1, '#140f33'); px(c, 4, 7, 1, 1, '#140f33'); px(c, 3, 8, 3, 1, '#140f33');
  px(c, 7, 9, 5, 1, '#140f33');
  px(c, 1, 3, 14, 1, '#3b3b5e');
  return cv;
}
const TERM = { open: spriteTerminal('open'), done: spriteTerminal('done'), gold: spriteTerminal('gold') };
function spriteHut(roof, sym) {
  const [cv, c] = mk(24, 26);
  c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(12, 24.5, 11, 2, 0, 0, 7); c.fill();
  px(c, 3, 12, 18, 12, '#d9c39a'); px(c, 3, 22, 18, 2, '#a88f63');
  c.fillStyle = roof; c.beginPath(); c.moveTo(0, 13); c.lineTo(12, 2); c.lineTo(24, 13); c.fill();
  px(c, 9, 16, 6, 8, '#6b4423'); px(c, 13, 20, 1, 1, '#ffcc33');
  px(c, 8, 5, 8, 7, '#ffffff'); c.fillStyle = '#140f33'; c.font = 'bold 7px monospace'; c.textAlign = 'center'; c.fillText(sym, 12, 11);
  return cv;
}
const HUTS = { quiz: spriteHut('#8b6cff', '?'), lexq: spriteHut('#2b54e6', 'fx'), calc: spriteHut('#ff8a3d', '='), mixw: spriteHut('#ff4fa3', '↻') };
const CRYSTAL = (() => { const [cv, c] = mk(16, 22); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(8, 20.5, 6, 1.6, 0, 0, 7); c.fill(); c.fillStyle = '#8b6cff'; c.beginPath(); c.moveTo(8, 1); c.lineTo(14, 9); c.lineTo(8, 19); c.lineTo(2, 9); c.fill(); c.fillStyle = '#c4b4ff'; c.beginPath(); c.moveTo(8, 3); c.lineTo(11, 9); c.lineTo(8, 16); c.fill(); return cv; })();
const SIGN = (() => { const [cv, c] = mk(16, 18); px(c, 7, 9, 2, 8, '#6b4423'); px(c, 1, 2, 14, 8, '#a8743a'); px(c, 2, 3, 12, 6, '#c9924e'); px(c, 3, 5, 10, 1, '#6b4423'); px(c, 3, 7, 7, 1, '#6b4423'); return cv; })();
const BOSSIMG = {};
function bossImg(w) {
  if (BOSSIMG[w]) return BOSSIMG[w];
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(monster(w).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="110" ').replace('class="body"', ''));
  return (BOSSIMG[w] = img);
}

/* ---------------- Spielzustand ---------------- */
let G = null;
function objState() {
  // feste Hindernisse plus Objekte, die gerade blockieren
  const sol = new Uint8Array(WW * WH);
  for (let i = 0; i < sol.length; i++) sol[i] = SOLID_T.has(WORLD.map[i]) ? 1 : 0;
  for (const o of WORLD.objs) {
    const block = o.solid || (o.kind === 'boss' && !bossBeaten(o.w)) || (o.kind === 'gate' && !bossBeaten(o.w));
    if (!block) continue;
    const ww = o.wT || 1, hh = o.hT || 1;
    for (let y = o.y; y < o.y + hh; y++) for (let x = o.x; x < o.x + ww; x++) sol[y * WW + x] = 1;
  }
  return sol;
}
function startPos() {
  if (S.pos && S.pos.x) { const R = regionAtTile(Math.floor(S.pos.x / TS), Math.floor(S.pos.y / TS)); if (R && !R.lake && regionOpen(R.w)) return S.pos; }
  const R = WORLD.regs[0]; return { x: R.cx * TS + 8, y: R.cy * TS + 14, d: 0 };
}
function stopWorld() {
  if (!G) return;
  cancelAnimationFrame(G.raf); G.alive = false;
  S.pos = { x: G.x, y: G.y, d: G.d }; save();
  window.removeEventListener('resize', G.onResize); document.removeEventListener('keydown', G.onKey); document.removeEventListener('keyup', G.onKeyUp);
  G = null;
}
window.stopWorld = stopWorld;

function gameWorld() {
  stopWorld();
  const p = startPos(), lv = level(S.xp), Q = quests(), qd = Q.list.filter(q => q.have >= q.goal).length;
  app.innerHTML = `<div class="game">
    <canvas id="gc" aria-label="Spielwelt. Pfeiltasten oder WASD zum Laufen, E oder Leertaste zum Benutzen."></canvas>
    <div class="ghud">
      <button class="shield" data-go="menu" aria-label="Menü öffnen, Level ${lv.L}">${IC.shield()}<b>${lv.L}</b></button>
      <div class="xp"><small>${esc(lv.title)} · ${lv.cur}/${lv.need} XP</small><div class="xpbar"><i style="width:${Math.round(lv.p * 100)}%"></i></div></div>
      <span class="sp"></span>
      <button class="gbtn" data-travel aria-label="Karte und Schnellreise">${IC.map()}<span>Karte</span></button>
      <button class="gbtn" data-quests aria-label="Tagesquests">${IC.chest(Q.chest)}<span>${qd}/3</span></button>
      <button class="gbtn" data-go="menu" aria-label="Menü">${IC.menu()}<span>Menü</span></button>
    </div>
    <div class="banner" id="banner" aria-live="polite"></div>
    <div class="prompt" id="prompt" hidden></div>
    <div class="joy" id="joy" aria-hidden="true"><i id="knob"></i></div>
    <button class="abtn" id="abtn" aria-label="Benutzen">A</button>
    <div class="keyshelp">Pfeiltasten/WASD laufen · E benutzen · M Karte</div>
  </div>`;
  const cv = $('#gc'), ctx = cv.getContext('2d');
  G = { cv, ctx, x: p.x, y: p.y, d: p.d || 0, f: 0, ft: 0, keys: {}, jx: 0, jy: 0, sol: objState(), alive: true, last: performance.now(), reg: null, near: null, saveT: 0 };
  G.onResize = () => resizeWorld(); window.addEventListener('resize', G.onResize); resizeWorld();
  G.onKey = e => {
    if ($('#dlg').open || $('#sheet') || $('.travel')) { if (e.key === 'Escape') { closeSheet(); closeTravel(); } return; }
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) { G.keys[k] = 1; e.preventDefault(); }
    if (k === 'e' || k === ' ' || k === 'enter') { e.preventDefault(); act(); }
    if (k === 'm') openTravel();
    if (k === 'q') openQuests();
  };
  G.onKeyUp = e => { delete G.keys[e.key.toLowerCase()]; };
  document.addEventListener('keydown', G.onKey); document.addEventListener('keyup', G.onKeyUp);
  setupJoystick();
  $('#abtn').onclick = () => act();
  const R = regionAtTile(Math.floor(G.x / TS), Math.floor(G.y / TS)); enterRegion(R, true);
  if (S.gateNew) { const nw = WX[S.gateNew]; setTimeout(() => { toast('Tor offen · weiter nach ' + nw.t); snd('win'); }, 400); S.gateNew = null; save(); }
  G.raf = requestAnimationFrame(loop);
}
function resizeWorld() {
  const cv = G.cv, dpr = Math.min(window.devicePixelRatio || 1, 3), w = innerWidth, h = innerHeight;
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px';
  const tileCss = Math.max(32, Math.min(52, Math.min(w / 17, h / 12)));
  G.sc = Math.max(2, Math.round(tileCss * dpr / TS));
  G.ctx.imageSmoothingEnabled = false;
}
function setupJoystick() {
  const joy = $('#joy'), knob = $('#knob'); let id = null, c0 = null;
  const upd = e => { const dx = e.clientX - c0.x, dy = e.clientY - c0.y, m = Math.hypot(dx, dy), r = 46, k = m > r ? r / m : 1; knob.style.transform = `translate(${dx * k}px,${dy * k}px)`; G.jx = dx * k / r; G.jy = dy * k / r; };
  joy.addEventListener('pointerdown', e => { e.preventDefault(); id = e.pointerId; const b = joy.getBoundingClientRect(); c0 = { x: b.left + b.width / 2, y: b.top + b.height / 2 }; try { joy.setPointerCapture(id); } catch (er) {} upd(e); });
  joy.addEventListener('pointermove', e => { if (e.pointerId === id && c0) upd(e); });
  const end = e => { if (e.pointerId !== id) return; id = null; G.jx = G.jy = 0; knob.style.transform = ''; };
  joy.addEventListener('pointerup', end); joy.addEventListener('pointercancel', end);
}
function solidAt(px_, py_) { const tx = Math.floor(px_ / TS), ty = Math.floor(py_ / TS); if (tx < 0 || ty < 0 || tx >= WW || ty >= WH) return true; return G.sol[ty * WW + tx] === 1; }
function blocked(x, y) { return solidAt(x - 5, y - 4) || solidAt(x + 5, y - 4) || solidAt(x - 5, y) || solidAt(x + 5, y); }
const DIRV = [[0, 1], [0, -1], [-1, 0], [1, 0]];
function loop(t) {
  if (!G || !G.alive) return;
  const dt = Math.min(.05, (t - G.last) / 1000); G.last = t;
  const paused = $('#dlg').open || $('#sheet') || $('.travel');
  let vx = 0, vy = 0;
  if (!paused) {
    const k = G.keys;
    vx = (k.arrowright || k.d ? 1 : 0) - (k.arrowleft || k.a ? 1 : 0) + G.jx;
    vy = (k.arrowdown || k.s ? 1 : 0) - (k.arrowup || k.w ? 1 : 0) + G.jy;
  }
  const m = Math.hypot(vx, vy);
  if (m > .15) {
    const sp = 82 * Math.min(1, m) / Math.max(1, m);
    const nx = G.x + vx * sp * dt, ny = G.y + vy * sp * dt;
    if (!blocked(nx, G.y)) G.x = nx;
    if (!blocked(G.x, ny)) G.y = ny;
    G.d = Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? 3 : 2) : (vy > 0 ? 0 : 1);
    G.ft += dt; if (G.ft > .14) { G.ft = 0; G.f = G.f === 1 ? 2 : 1; }
    G.saveT += dt; if (G.saveT > 2) { G.saveT = 0; S.pos = { x: G.x, y: G.y, d: G.d }; save(); }
  } else G.f = 0;
  const R = regionAtTile(Math.floor(G.x / TS), Math.floor(G.y / TS));
  if (R && R !== G.reg) enterRegion(R);
  findNear();
  draw(t);
  G.raf = requestAnimationFrame(loop);
}
function enterRegion(R, quiet) {
  if (!R || R.lake) return;
  G.reg = R; if (!S.visited[R.w]) { S.visited[R.w] = 1; save(); }
  const b = $('#banner'); if (!b) return;
  b.innerHTML = `<span class="pix">GEBIET ${R.k + 1}</span><b>${esc(R.theme.n)}</b><small>${esc(WX[R.w].t)}</small>`;
  b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
  if (!quiet) snd('tap');
}
function objLabel(o) {
  if (o.kind === 'spot') { const r = RX[o.rid]; return `${esc(r.t)} ${starsHTML(starsOf(o.rid))}`; }
  if (o.kind === 'station') return esc(o.label);
  if (o.kind === 'boss') { const b = REGBOSS[o.w]; return `<b style="color:var(--pink)">Endboss: ${esc(b.n)}</b>${bossDone(o.w) ? ' 👑' : ''}`; }
  if (o.kind === 'gate') return bossBeaten(o.w) ? 'Tor offen' : `Tor verschlossen · besiege ${esc(REGBOSS[o.w].n)}`;
  if (o.kind === 'crystal') return 'Schnellreise-Kristall';
  if (o.kind === 'sign') return esc(WORLD.regs[o.k].theme.n + ': ' + WX[o.w].t);
  return '';
}
function findNear() {
  const [dx, dy] = DIRV[G.d], fx = G.x + dx * 12, fy = G.y - 4 + dy * 12;
  let best = null, bd = 1e9;
  for (const o of WORLD.objs) {
    if (o.k !== (G.reg && G.reg.k) && Math.abs(o.x * TS - G.x) > 60) continue;
    const x0 = o.x * TS - 4, y0 = o.y * TS - 4, x1 = (o.x + (o.wT || 1)) * TS + 4, y1 = (o.y + (o.hT || 1)) * TS + 4;
    const inF = fx >= x0 && fx <= x1 && fy >= y0 && fy <= y1;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, d = Math.hypot(cx - G.x, cy - G.y + 4);
    const sc = inF ? d : d + 30; if ((inF || d < 22) && sc < bd) { bd = sc; best = o; }
  }
  if (best === G.near) return;
  G.near = best;
  const pr = $('#prompt'); if (!pr) return;
  if (!best) { pr.hidden = true; $('#abtn').classList.remove('hot'); return; }
  pr.innerHTML = `<kbd>E</kbd> ${objLabel(best)}`; pr.hidden = false; $('#abtn').classList.add('hot');
}
function act() {
  const o = G && G.near; if (!o) return;
  if (o.kind === 'spot') return levelSheet(o.rid);
  if (o.kind === 'station') { snd('tap'); return runMode(o.mode, o.w); }
  if (o.kind === 'boss') return bossSheet(o.w);
  if (o.kind === 'gate') { if (!bossBeaten(o.w)) { snd('bad'); toast('Erst den Endboss besiegen'); } return; }
  if (o.kind === 'crystal') return openTravel();
  if (o.kind === 'sign') { const R = WORLD.regs[o.k], sp = spotsOf(o.w), done = sp.filter(r => S.medals[r.id]).length; toast(`${R.theme.n} · ${done}/${sp.length} Übungsplätze`); }
}
function draw(t) {
  const { ctx, cv, sc } = G, vw = cv.width / sc, vh = cv.height / sc;
  let camX = Math.round(G.x - vw / 2), camY = Math.round(G.y - 8 - vh / 2);
  camX = Math.max(0, Math.min(WW * TS - vw, camX)); camY = Math.max(0, Math.min(WH * TS - vh, camY));
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#140f33'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(sc, 0, 0, sc, -camX * sc, -camY * sc); ctx.imageSmoothingEnabled = false;
  for (const R of WORLD.regs) {
    const x = R.ox * TS, y = R.oy * TS;
    if (x > camX + vw || y > camY + vh || x + RW * TS < camX || y + RH * TS < camY) continue;
    ctx.drawImage(REGCV[R.k], x, y);
  }
  // Objekte nach y sortiert, Figur dazwischen
  const vis = WORLD.objs.filter(o => o.x * TS > camX - 48 && o.x * TS < camX + vw + 48 && o.y * TS > camY - 48 && o.y * TS < camY + vh + 48);
  const list = vis.map(o => ({ o, y: (o.y + (o.hT || 1)) * TS })).concat([{ p: 1, y: G.y }]).sort((a, b) => a.y - b.y);
  const bob = Math.sin(t / 300);
  for (const it of list) {
    if (it.p) { ctx.drawImage(PLAYER[G.d][G.f], Math.round(G.x - 8), Math.round(G.y - 19)); continue; }
    const o = it.o, X = o.x * TS, Y = o.y * TS;
    if (o.kind === 'spot') {
      const st = starsOf(o.rid); ctx.drawImage(TERM[st === 3 ? 'gold' : st ? 'done' : 'open'], X, Y - 6);
      if (st) for (let i = 0; i < 3; i++) { ctx.fillStyle = i < st ? '#ffcc33' : 'rgba(0,0,0,.35)'; ctx.fillRect(X + 2 + i * 4.5, Y - 10, 3, 3); }
      else if (G.near === o) { ctx.fillStyle = '#ffcc33'; ctx.fillRect(X + 7, Y - 12 + bob * 1.5, 2, 4); ctx.fillRect(X + 7, Y - 6 + bob * 1.5, 2, 1.5); }
    } else if (o.kind === 'station') ctx.drawImage(HUTS[o.mode], X - 4, Y - 10);
    else if (o.kind === 'crystal') ctx.drawImage(CRYSTAL, X, Y - 6 + bob * 1.5);
    else if (o.kind === 'sign') ctx.drawImage(SIGN, X, Y - 2);
    else if (o.kind === 'gate') {
      if (!bossBeaten(o.w)) {
        ctx.fillStyle = '#3a3a52'; ctx.fillRect(X, Y, o.wT * TS, o.hT * TS);
        ctx.fillStyle = '#8a8fa8'; for (let i = 1; i < o.wT * 4; i++) ctx.fillRect(X + i * 4 - 1, Y + 1, 2, o.hT * TS - 2);
        ctx.fillStyle = '#ffcc33'; ctx.fillRect(X + o.wT * 8 - 3, Y + o.hT * 8 - 3, 6, 6);
      }
    } else if (o.kind === 'boss') {
      const img = bossImg(o.w), beaten = bossBeaten(o.w);
      const off = beaten ? (o.dir === 'D' ? [-2.2 * TS, 0] : [0, -2.2 * TS]) : [0, 0];
      ctx.globalAlpha = beaten ? .85 : 1;
      if (img.complete) ctx.drawImage(img, X - 6 + off[0], Y - 12 + off[1] + (beaten ? 0 : bob * 2), 44, 40);
      ctx.globalAlpha = 1;
      if (bossDone(o.w)) { ctx.fillStyle = '#ffcc33'; const cx = X + 16 + off[0], cy = Y - 14 + off[1]; ctx.beginPath(); ctx.moveTo(cx - 7, cy + 6); ctx.lineTo(cx - 7, cy); ctx.lineTo(cx - 3, cy + 3); ctx.lineTo(cx, cy - 2); ctx.lineTo(cx + 3, cy + 3); ctx.lineTo(cx + 7, cy); ctx.lineTo(cx + 7, cy + 6); ctx.fill(); }
      else if (!beaten && bossReady(o.w)) { ctx.fillStyle = '#ff4fa3'; ctx.font = 'bold 10px monospace'; ctx.fillText('!', X + 15, Y - 14 + bob * 2); }
    }
  }
  // Hervorhebung
  if (G.near) { const o = G.near; ctx.strokeStyle = 'rgba(255,204,51,.9)'; ctx.lineWidth = 1; ctx.strokeRect(o.x * TS - 1.5, o.y * TS - 1.5 + (o.kind === 'spot' ? -6 : 0), (o.wT || 1) * TS + 3, (o.hT || 1) * TS + 3); }
}
// Schnellreise
function openTravel() {
  closeTravel(); closeSheet(); snd('tap');
  const cells = [];
  for (let row = 0; row < GR; row++) for (let col = 0; col < GC; col++) {
    const k = GRIDK[col + ',' + row], R = WORLD.regs[k];
    if (R.lake) { cells.push(`<div class="tc lake" style="grid-column:${col + 1};grid-row:${row + 1}"><span>~ See ~</span></div>`); continue; }
    const open = regionOpen(R.w), vis = S.visited[R.w], here = G && G.reg === R;
    const m = mastery(worldCards(R.w));
    cells.push(`<button class="tc ${here ? 'here' : ''} ${!open ? 'locked' : ''}" style="grid-column:${col + 1};grid-row:${row + 1};--tc:${R.theme.g}" ${vis && open ? `data-tp="${R.k}"` : 'disabled'}>
      <span class="pix">${R.k + 1}</span><b>${vis || open ? esc(R.theme.n) : '???'}</b><small>${esc(WX[R.w].t)}</small>
      <span class="tcm">${bossDone(R.w) ? '👑' : bossBeaten(R.w) ? '✓' : !open ? '🔒' : ''} ${Math.round(m * 100)} %</span></button>`);
  }
  const el = document.createElement('div'); el.className = 'travel';
  el.innerHTML = `<div class="tbox"><div class="row" style="justify-content:space-between"><h2 class="h2">KARTE · SCHNELLREISE</h2><button class="icon" data-closetravel aria-label="Schließen">✕</button></div>
    <p class="mut" style="margin:0;font-size:14px">Tippe ein besuchtes Gebiet an, um zu seinem Kristall zu reisen. Der Weg führt in der Reihenfolge 1 bis 14 durch die Welt.</p>
    <div class="tgrid">${cells.join('')}</div>
    <div class="row"><button class="btn sm" data-go="menu">Levelliste</button><button class="btn sm" data-go="arena">Boss-Arena</button></div></div>`;
  document.body.appendChild(el);
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) { if (e.target === el) closeTravel(); return; }
    if (b.hasAttribute('data-closetravel')) return closeTravel();
    if (b.dataset.tp !== undefined) { const R = WORLD.regs[+b.dataset.tp]; G.x = R.crystal[0] * TS + 8; G.y = (R.crystal[1] + 2) * TS - 2; G.d = 0; G.near = undefined; closeTravel(); snd('win'); enterRegion(R); return; }
    if (b.dataset.go) { closeTravel(); go(b.dataset.go); }
  });
}
window.closeTravel = closeTravel;
function closeTravel() { const t = $('.travel'); if (t) t.remove(); }
function openQuests() {
  const Q = quests(); snd('tap');
  openSheet(`<div class="qhead"><h2 class="h2">TAGESQUESTS</h2>${IC.chest(Q.chest)}</div>
    <div class="quests">${Q.list.map(q => `<div class="qrow ${q.have >= q.goal ? 'done' : ''}"><span class="ck">${q.have >= q.goal ? '✓' : ''}</span><div><span class="qt">${esc(QUESTS[q.k].t(q.goal))}</span><div class="qb"><i style="width:${q.have / q.goal * 100}%"></i></div></div><span class="rw">+30 XP</span></div>`).join('')}</div>
    <span class="mut" style="font-size:14px">${Q.chest ? 'Truhe für heute geöffnet.' : 'Alle drei geschafft: Truhe mit +60 XP.'}</span>`);
}
app.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.hasAttribute('data-travel')) openTravel();
  if (b.hasAttribute('data-quests')) openQuests();
});
route();

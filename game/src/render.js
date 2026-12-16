// LANTERN TWINS — rich layered festival scene, drawn identically for both
// panels except the seven giant differences carried in `p` (params).
import { STALL_COLORS, STALL_WALLS } from './data.js';

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function circ(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ell(c, x, y, rx, ry, fill, rot = 0) { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill(); }
function glow(c, x, y, r, color, alpha = 0.55) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.save(); c.globalAlpha = alpha; c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore();
}
function poly(c, pts, fill) { c.fillStyle = fill; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); }

export function drawScene(c, x, y, w, h, p, pal, seed, t = 0) {
  const X = u => x + u * w, Y = v => y + v * h, S = w;
  const R = rng(seed);
  c.save();
  c.beginPath(); c.rect(x, y, w, h); c.clip();
  // --- sky: four-stop sunset gradient ---
  const sky = c.createLinearGradient(0, y, 0, Y(0.62));
  pal.sky.forEach((col, i) => sky.addColorStop(i / (pal.sky.length - 1), col));
  c.fillStyle = sky; c.fillRect(x, y, w, h * 0.64);
  // early stars, denser near the top
  for (let i = 0; i < 130; i++) {
    const sx = R(), sy = Math.pow(R(), 1.8) * 0.42, sr = 0.6 + R() * 1.7;
    c.globalAlpha = 0.35 + R() * 0.65;
    circ(c, X(sx), Y(sy), sr, ['#ffffff', '#ffe9b8', '#b8f2ff', '#ffc9e3'][Math.floor(R() * 4)]);
  }
  c.globalAlpha = 1;
  if (p.shootingStar) {
    const gx = X(0.565), gy = Y(0.09);
    const grad = c.createLinearGradient(gx - S * 0.13, gy - S * 0.07, gx, gy);
    grad.addColorStop(0, 'rgba(255,255,255,0)'); grad.addColorStop(1, '#ffffff');
    c.strokeStyle = grad; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(gx - S * 0.13, gy - S * 0.07); c.lineTo(gx, gy); c.stroke();
    glow(c, gx, gy, S * 0.05, '#ffffff', 0.9); circ(c, gx, gy, 4, '#ffffff');
  }
  // --- moon (crescent vs full is a difference) ---
  const mx = X(0.82), my = Y(0.13), mr = S * 0.052;
  glow(c, mx, my, mr * 2.6, '#fff3c9', 0.8);
  circ(c, mx, my, mr, '#fff7d9');
  circ(c, mx - mr * 0.28, my - mr * 0.2, mr * 0.16, '#f2dfae');
  circ(c, mx + mr * 0.3, my + mr * 0.34, mr * 0.12, '#f2dfae');
  if (p.moon === 'crescent') {
    // bite repainted with the same sky gradient so it reads as sky, not a hole
    c.save(); c.beginPath(); c.arc(mx, my, mr, 0, 7); c.clip();
    c.fillStyle = sky; c.beginPath();
    c.arc(mx + mr * 0.52, my - mr * 0.3, mr * 0.88, 0, 7); c.fill(); c.restore();
  }
  // --- fireworks: two bursts, colour is a difference ---
  const burst = (fx, fy, fr, col, n) => {
    glow(c, fx, fy, fr * 1.5, col, 0.35);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, r2 = fr * (0.75 + ((i * 37) % 10) / 40);
      c.strokeStyle = col; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(fx + Math.cos(a) * fr * 0.25, fy + Math.sin(a) * fr * 0.25);
      c.lineTo(fx + Math.cos(a) * r2, fy + Math.sin(a) * r2); c.stroke();
      circ(c, fx + Math.cos(a) * r2, fy + Math.sin(a) * r2, 2.6, '#ffffff');
    }
    circ(c, fx, fy, 3.4, '#ffffff');
  };
  burst(X(0.30), Y(0.15), S * 0.085, p.firework, 18);
  burst(X(0.66), Y(0.075), S * 0.05, '#7ae0ff', 14);
  burst(X(0.08), Y(0.07), S * 0.042, '#ff9ed2', 12);
  // --- kite + paper crane ---
  if (p.kite) {
    const kx = X(0.405), ky = Y(0.185);
    poly(c, [[kx, ky - S * 0.045], [kx + S * 0.034, ky], [kx, ky + S * 0.055], [kx - S * 0.034, ky]], '#ff4d6d');
    poly(c, [[kx, ky - S * 0.045], [kx + S * 0.034, ky], [kx, ky]], '#ffd23a');
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(kx, ky + S * 0.055);
    c.quadraticCurveTo(kx - S * 0.03, ky + S * 0.11, kx + S * 0.01, ky + S * 0.16); c.stroke();
    for (let i = 0; i < 4; i++) circ(c, kx - S * 0.012 + i * S * 0.008, ky + S * (0.08 + i * 0.022), 3, i % 2 ? '#2ee6c9' : '#ffd23a');
  }
  {
    const cx2 = X(0.625), cy2 = Y(0.20), s = S * 0.04;
    poly(c, [[cx2 - s, cy2 + s * 0.3], [cx2, cy2 - s * 0.5], [cx2 + s * 0.2, cy2 + s * 0.3]], p.crane);
    poly(c, [[cx2 + s, cy2 + s * 0.3], [cx2, cy2 - s * 0.5], [cx2 - s * 0.2, cy2 + s * 0.3]], p.crane);
    poly(c, [[cx2 - s * 0.2, cy2 + s * 0.3], [cx2 + s * 0.2, cy2 + s * 0.3], [cx2, cy2 + s * 0.75]], p.crane);
    c.strokeStyle = 'rgba(60,30,80,0.55)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(cx2, cy2 - s * 0.5); c.lineTo(cx2, cy2 + s * 0.75); c.stroke();
  }
  // --- layered mountains with rim light + snow caps ---
  const ridge = (base, amp, col, seedOff) => {
    const pts = [[x, Y(base)]];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10, v = base - amp * (0.35 + 0.65 * Math.abs(Math.sin(seedOff + i * 1.7)));
      pts.push([X(u), Y(v)]);
    }
    pts.push([X(1), Y(base)]);
    poly(c, pts, col);
    for (let i = 1; i < pts.length - 2; i++) { // faceted slopes, varied hues
      c.globalAlpha = 0.16 + ((i * 29) % 10) / 55;
      poly(c, [pts[i], pts[i + 1], [(pts[i][0] + pts[i + 1][0]) / 2, Y(base)] ],
        ['#ff9ed2', '#7ae0ff', '#ffd98a', '#9bff6b'][i % 4]);
    }
    c.globalAlpha = 1;
    c.strokeStyle = 'rgba(255,214,170,0.75)'; c.lineWidth = 2;
    c.beginPath(); pts.slice(1, -1).forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.stroke();
    for (let i = 1; i < pts.length - 1; i += 3) {
      const [px, py] = pts[i];
      poly(c, [[px - S * 0.02, py + S * 0.028], [px, py], [px + S * 0.02, py + S * 0.028], [px + S * 0.006, py + S * 0.02], [px - S * 0.006, py + S * 0.024]], 'rgba(255,248,240,0.92)');
    }
  };
  ridge(0.56, 0.20, pal.mtnFar, 0.6);
  ridge(0.60, 0.15, pal.mtnMid, 2.4);
  // --- pagoda on the right hill, lit windows (colour is a difference) ---
  {
    const px = X(0.705), baseY = Y(0.575), tw = S * 0.10;
    poly(c, [[px - tw * 1.5, baseY], [px - tw * 0.4, Y(0.50)], [px + tw * 0.9, Y(0.50)], [px + tw * 1.7, baseY]], pal.mtnNear);
    for (let tier = 0; tier < 4; tier++) {
      const ty = baseY - tier * h * 0.052, ww = tw * (1 - tier * 0.16);
      c.fillStyle = tier % 2 ? '#8a3a5e' : '#a84a6e';
      c.fillRect(px - ww * 0.62, ty - h * 0.038, ww * 1.24, h * 0.038);
      glow(c, px, ty - h * 0.02, ww * 0.9, p.pagodaLamp, 0.4);
      for (let wi = -1; wi <= 1; wi++) {
        c.fillStyle = p.pagodaLamp;
        c.fillRect(px + wi * ww * 0.36 - ww * 0.09, ty - h * 0.032, ww * 0.18, h * 0.024);
      }
      poly(c, [[px - ww, ty - h * 0.036], [px, ty - h * 0.066], [px + ww, ty - h * 0.036], [px + ww * 0.8, ty - h * 0.028], [px - ww * 0.8, ty - h * 0.028]], '#33204f');
    }
    c.strokeStyle = '#ffd98a'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(px, baseY - h * 0.245); c.lineTo(px, baseY - h * 0.285); c.stroke();
    circ(c, px, baseY - h * 0.292, 3.6, '#ffd98a');
  }
  ridge(0.635, 0.09, pal.mtnNear, 4.1);
  // distant shore lights twinkling along the ridge foot
  for (let i = 0; i < 46; i++) {
    const u = R(), v = 0.585 + R() * 0.045;
    c.globalAlpha = 0.5 + R() * 0.5;
    circ(c, X(u), Y(v), 1.4 + R() * 1.6, R() > 0.5 ? '#ffd98a' : '#ffb7d5');
  }
  c.globalAlpha = 1;
  // --- festival ground with warm texture bands ---
  const ground = c.createLinearGradient(0, Y(0.615), 0, Y(0.815));
  ground.addColorStop(0, pal.shore); ground.addColorStop(1, pal.ground);
  c.fillStyle = ground; c.fillRect(x, Y(0.615), w, h * 0.20);
  for (let i = 0; i < 150; i++) {
    c.globalAlpha = 0.14 + R() * 0.26;
    ell(c, X(R()), Y(0.63 + R() * 0.17), 4 + R() * 14, 2 + R() * 4,
      ['#fff3d9', '#b8703f', '#ff9ed2', '#7ae0ff', '#ffd98a'][Math.floor(R() * 5)]);
  }
  c.globalAlpha = 1;
  // --- five market stalls: striped awnings, goods, crates, hanging lanterns ---
  const stallX = [0.12, 0.30, 0.48, 0.66, 0.84];
  stallX.forEach((cu, i) => {
    const cx3 = X(cu), sw = w * 0.165, top = Y(0.615), bot = Y(0.758);
    c.fillStyle = 'rgba(90,40,60,0.30)';
    ell(c, cx3, bot + 4, sw * 0.58, 7, 'rgba(90,40,60,0.30)');
    c.fillStyle = STALL_WALLS[i]; c.fillRect(cx3 - sw / 2, top, sw, bot - top);
    for (let di = 0; di < 14; di++) { // patterned wall dots
      c.globalAlpha = 0.35;
      circ(c, cx3 - sw * 0.42 + (di % 5) * sw * 0.21, top + 8 + Math.floor(di / 5) * h * 0.045, 3,
        ['#ff5e9e', '#2e9bff', '#ffb02e', '#2ee66b'][(di + i) % 4]);
    }
    c.globalAlpha = 1;
    c.fillStyle = 'rgba(160,90,60,0.35)'; c.fillRect(cx3 - sw / 2, bot - h * 0.012, sw, h * 0.012);
    // interior glow + shelves of colourful goods
    glow(c, cx3, Y(0.685), sw * 0.62, '#ffca7a', 0.5);
    for (let row = 0; row < 2; row++) {
      const gy = Y(0.655 + row * 0.045);
      c.fillStyle = '#8a5a3a'; c.fillRect(cx3 - sw * 0.44, gy + 9, sw * 0.88, 3);
      for (let gi = 0; gi < 6; gi++) {
        const cols = ['#ff5e5e', '#ffd23a', '#2ee66b', '#2e9bff', '#ff8ad8', '#ff9e3a'];
        circ(c, cx3 - sw * 0.38 + gi * sw * 0.152, gy, 5.2, cols[(gi + i + row * 3) % 6]);
        circ(c, cx3 - sw * 0.38 + gi * sw * 0.152 - 1.6, gy - 1.8, 1.7, 'rgba(255,255,255,0.85)');
      }
    }
    // counter with jars
    c.fillStyle = '#7a4a2e'; c.fillRect(cx3 - sw * 0.54, Y(0.725), sw * 1.08, h * 0.033);
    for (let ji = 0; ji < 4; ji++) {
      const jx = cx3 - sw * 0.36 + ji * sw * 0.24;
      c.fillStyle = ['#e83a5e', '#2fb3c9', '#ffb02e', '#7a4dff'][(ji + i) % 4];
      c.fillRect(jx - 5, Y(0.725) - 13, 10, 13);
      c.fillStyle = '#fff3d9'; c.fillRect(jx - 5, Y(0.725) - 16, 10, 3.4);
    }
    // striped scalloped awning (stall 2 colour is a difference)
    const awn = i === 1 ? p.awning2 : STALL_COLORS[i];
    const ay = Y(0.565), ah = h * 0.052;
    for (let sIdx = 0; sIdx < 6; sIdx++) {
      const sx0 = cx3 - sw * 0.60 + sIdx * sw * 0.20;
      c.fillStyle = sIdx % 2 ? '#fff7ea' : awn;
      poly(c, [[sx0, ay + ah], [sx0 + sw * 0.045, ay], [sx0 + sw * 0.20 - sw * 0.045, ay], [sx0 + sw * 0.20, ay + ah]], c.fillStyle);
      c.beginPath(); c.arc(sx0 + sw * 0.10, ay + ah, sw * 0.10, 0, Math.PI); c.fill();
    }
    c.strokeStyle = 'rgba(70,30,60,0.5)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(cx3 - sw * 0.60, ay + ah); c.lineTo(cx3 + sw * 0.60, ay + ah); c.stroke();
    // posts + hanging paper lanterns under the awning
    c.fillStyle = '#5e3a24';
    c.fillRect(cx3 - sw * 0.56, ay + ah, 4, bot - ay - ah);
    c.fillRect(cx3 + sw * 0.56 - 4, ay + ah, 4, bot - ay - ah);
    for (let li = -1; li <= 1; li++) {
      const lx = cx3 + li * sw * 0.34, ly = ay + ah + 13;
      glow(c, lx, ly, 17, '#ffca7a', 0.65);
      ell(c, lx, ly, 7.5, 9.5, ['#ff5e5e', '#ffd23a', '#2ee6c9'][(li + 1 + i) % 3]);
      c.fillStyle = '#7a4a2e'; c.fillRect(lx - 3, ly - 12, 6, 3);
    }
    // crates + barrel at the side
    c.fillStyle = '#a8734a'; c.fillRect(cx3 + sw * 0.56, bot - 20, 20, 20);
    c.strokeStyle = '#7a4f2c'; c.lineWidth = 2; c.strokeRect(cx3 + sw * 0.56, bot - 20, 20, 20);
    c.beginPath(); c.moveTo(cx3 + sw * 0.56, bot - 20); c.lineTo(cx3 + sw * 0.56 + 20, bot); c.stroke();
    ell(c, cx3 - sw * 0.62, bot - 11, 9, 11, '#8a5a8e');
    ell(c, cx3 - sw * 0.62, bot - 21, 9, 3.4, '#c9a0d8');
  });
  // --- rooftop cat on stall 1 (colour is a difference); drawn late, over the tree ---
  const drawCat = () => {
    const kx = X(0.115), ky = Y(0.505), s = S * 0.045;
    c.strokeStyle = p.cat; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(kx + s * 0.7, ky + s * 0.75);
    c.quadraticCurveTo(kx + s * 1.5, ky + s * 0.5, kx + s * 1.35, ky - s * 0.35); c.stroke();
    ell(c, kx, ky + s * 0.42, s * 0.72, s * 0.62, p.cat);
    circ(c, kx - s * 0.1, ky - s * 0.42, s * 0.52, p.cat);
    poly(c, [[kx - s * 0.55, ky - s * 0.72], [kx - s * 0.42, ky - s * 1.22], [kx - s * 0.08, ky - s * 0.82]], p.cat);
    poly(c, [[kx + s * 0.02, ky - s * 0.85], [kx + s * 0.34, ky - s * 1.22], [kx + s * 0.42, ky - s * 0.66]], p.cat);
    const eye = p.cat === '#ffffff' ? '#241a33' : '#ffd23a';
    circ(c, kx - s * 0.28, ky - s * 0.45, 2.6, eye);
    circ(c, kx + s * 0.10, ky - s * 0.45, 2.6, eye);
    c.strokeStyle = eye; c.lineWidth = 1.4;
    for (const sgn of [-1, 1]) for (let wi = 0; wi < 2; wi++) {
      c.beginPath(); c.moveTo(kx - s * 0.1 + sgn * s * 0.2, ky - s * 0.28 + wi * 3);
      c.lineTo(kx - s * 0.1 + sgn * s * 0.62, ky - s * 0.34 + wi * 4); c.stroke();
    }
  };
  // --- giant parasol over stall 4 (colour is a difference) ---
  {
    const ux = X(0.66), uy = Y(0.535), ur = S * 0.088;
    c.strokeStyle = '#5e3a24'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(ux, uy); c.lineTo(ux, Y(0.66)); c.stroke();
    for (let i = 0; i < 8; i++) {
      const a0 = Math.PI + (i / 8) * Math.PI, a1 = Math.PI + ((i + 1) / 8) * Math.PI;
      c.fillStyle = i % 2 ? '#fff7ea' : p.umbrella;
      c.beginPath(); c.moveTo(ux, uy);
      c.arc(ux, uy, ur, a0, a1); c.closePath(); c.fill();
    }
    c.strokeStyle = 'rgba(70,30,60,0.45)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(ux, uy, ur, Math.PI, 2 * Math.PI); c.stroke();
    circ(c, ux, uy - ur - 3, 4, '#e83a5e');
  }
  // --- hanging sign on stall 3 (shape is a difference) ---
  {
    const sx = X(0.48), sy = Y(0.665), sr = S * 0.034;
    c.strokeStyle = '#5e3a24'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(sx, sy - sr - 12); c.lineTo(sx, sy - sr); c.stroke();
    glow(c, sx, sy, sr * 1.9, '#ffca7a', 0.55);
    if (p.signShape === 'circle') circ(c, sx, sy, sr, '#e83a3a');
    else poly(c, [[sx, sy - sr * 1.15], [sx + sr, sy], [sx, sy + sr * 1.15], [sx - sr, sy]], '#e83a3a');
    c.strokeStyle = '#ffd98a'; c.lineWidth = 2.6;
    if (p.signShape === 'circle') { c.beginPath(); c.arc(sx, sy, sr * 0.78, 0, 7); c.stroke(); }
    else { c.beginPath(); c.moveTo(sx, sy - sr * 0.9); c.lineTo(sx + sr * 0.78, sy); c.lineTo(sx, sy + sr * 0.9); c.lineTo(sx - sr * 0.78, sy); c.closePath(); c.stroke(); }
    circ(c, sx, sy, sr * 0.3, '#ffd98a');
  }
  // --- festival drum beside stall 5 (colour is a difference) ---
  {
    const dx = X(0.885), dy = Y(0.72), dw = S * 0.037, dh = h * 0.075;
    glow(c, dx, dy, dw * 2.1, '#ffca7a', 0.35);
    c.fillStyle = p.drum; c.fillRect(dx - dw, dy - dh / 2, dw * 2, dh);
    ell(c, dx, dy - dh / 2, dw, dw * 0.34, '#fff3d9');
    ell(c, dx, dy + dh / 2, dw, dw * 0.3, 'rgba(0,0,0,0.22)');
    c.fillStyle = '#ffd98a';
    for (let i = 0; i < 5; i++) { circ(c, dx - dw + 4 + i * (dw * 2 - 8) / 4, dy - dh / 2 + 7, 2.2, '#ffd98a'); circ(c, dx - dw + 4 + i * (dw * 2 - 8) / 4, dy + dh / 2 - 7, 2.2, '#ffd98a'); }
    c.strokeStyle = '#5e3a24'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(dx - dw * 0.7, dy + dh / 2); c.lineTo(dx - dw, dy + dh / 2 + 12);
    c.moveTo(dx + dw * 0.7, dy + dh / 2); c.lineTo(dx + dw, dy + dh / 2 + 12); c.stroke();
  }
  // --- blossom trees framing both edges (left colour is a difference) ---
  const tree = (tx, baseY, s, blossom, seedOff) => {
    const Rt = rng(seed + seedOff);
    c.strokeStyle = '#4a2c3a'; c.lineCap = 'round';
    c.lineWidth = 9; c.beginPath(); c.moveTo(tx, baseY);
    c.quadraticCurveTo(tx + s * 0.08, baseY - s * 0.55, tx - s * 0.05, baseY - s * 0.95); c.stroke();
    c.lineWidth = 5;
    for (const [bx, by] of [[-0.42, -1.12], [0.34, -1.2], [-0.1, -1.34], [0.5, -0.9]]) {
      c.beginPath(); c.moveTo(tx - s * 0.03, baseY - s * 0.8);
      c.quadraticCurveTo(tx + bx * s * 0.6, baseY + by * s * 0.82, tx + bx * s, baseY + by * s); c.stroke();
    }
    const blobs = [[-0.42, -1.18, 0.34], [0.36, -1.26, 0.36], [-0.08, -1.44, 0.4], [0.52, -0.96, 0.28], [-0.55, -0.92, 0.26], [0.05, -1.1, 0.42]];
    for (const [bx, by, br] of blobs) {
      for (let i = 0; i < 26; i++) {
        const a = Rt() * 7, rr = Math.sqrt(Rt()) * br * s;
        const px2 = tx + bx * s + Math.cos(a) * rr, py2 = baseY + by * s + Math.sin(a) * rr * 0.78;
        c.globalAlpha = 0.55 + Rt() * 0.45;
        circ(c, px2, py2, 3.4 + Rt() * 6.5, Rt() > 0.82 ? '#fff0f6' : Rt() > 0.68 ? '#ff8ab8' : blossom);
      }
    }
    c.globalAlpha = 1;
    for (let i = 0; i < 16; i++) { // falling petals
      c.globalAlpha = 0.5 + Rt() * 0.5;
      ell(c, tx + (Rt() - 0.5) * s * 1.5, baseY - s * (0.25 + Rt() * 0.95), 3.2, 2, blossom, Rt() * 3);
    }
    c.globalAlpha = 1;
  };
  tree(X(0.045), Y(0.66), S * 0.155, p.blossomL, 11);
  tree(X(0.955), Y(0.66), S * 0.155, '#ffb7d5', 23);
  // --- lantern strings sagging across the sky + two giant lanterns ---
  const stringLights = (x0, y0, x1, y1, sag, n, seedOff) => {
    const Rs = rng(seed + seedOff);
    c.strokeStyle = 'rgba(50,25,60,0.75)'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(x0, y0);
    c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); c.stroke();
    const cols = ['#ff5e5e', '#ffd23a', '#2ee6c9', '#ff8ad8', '#7ae0ff', '#ffb02e'];
    for (let i = 1; i < n; i++) {
      const u = i / n;
      const px2 = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * ((x0 + x1) / 2) + u * u * x1;
      const py2 = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * (Math.max(y0, y1) + sag) + u * u * y1;
      const col = cols[Math.floor(Rs() * cols.length)];
      glow(c, px2, py2 + 8, 15, col, 0.6);
      ell(c, px2, py2 + 8, 5.6, 7.4, col);
      c.fillStyle = '#5e3a24'; c.fillRect(px2 - 2.4, py2 - 1, 4.8, 3);
    }
  };
  stringLights(X(-0.02), Y(0.20), X(0.52), Y(0.155), h * 0.075, 15, 31);
  stringLights(X(0.48), Y(0.155), X(1.02), Y(0.21), h * 0.075, 15, 47);
  stringLights(X(-0.02), Y(0.40), X(0.40), Y(0.44), h * 0.05, 9, 59);
  stringLights(X(0.60), Y(0.44), X(1.02), Y(0.40), h * 0.05, 9, 71);
  const bigLantern = (lx, ly, r, col) => {
    c.strokeStyle = 'rgba(50,25,60,0.8)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(lx, ly - r * 1.9); c.lineTo(lx, ly - r * 0.92); c.stroke();
    glow(c, lx, ly, r * 2.3, col, 0.75);
    ell(c, lx, ly, r * 0.86, r, col);
    c.strokeStyle = 'rgba(120,30,40,0.45)'; c.lineWidth = 1.6;
    for (const f of [-0.55, -0.28, 0, 0.28, 0.55]) {
      c.beginPath(); c.ellipse(lx, ly, Math.abs(f) * r * 1.5 + r * 0.12, r * 0.98, 0, 0, 7); c.stroke();
    }
    c.fillStyle = '#7a4a2e';
    c.fillRect(lx - r * 0.3, ly - r * 1.06, r * 0.6, r * 0.16);
    c.fillRect(lx - r * 0.3, ly + r * 0.9, r * 0.6, r * 0.16);
    c.strokeStyle = '#ffd98a'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(lx, ly + r * 1.06); c.lineTo(lx, ly + r * 1.42); c.stroke();
    poly(c, [[lx - 5, ly + r * 1.42], [lx + 5, ly + r * 1.42], [lx, ly + r * 1.72]], '#ffd98a');
    ell(c, lx - r * 0.3, ly - r * 0.34, r * 0.2, r * 0.34, 'rgba(255,255,255,0.5)', -0.4);
  };
  bigLantern(X(0.15), Y(0.31), S * 0.052, p.bigLantern);
  bigLantern(X(0.50), Y(0.27), S * 0.046, p.lanternMid);
  bigLantern(X(0.86), Y(0.33), S * 0.04, '#9b4dff');
  drawCat();
  // --- festival bunting triangles strung above the stalls ---
  {
    const Rb = rng(seed + 131);
    const cols = ['#ff5e5e', '#ffd23a', '#2ee6c9', '#ff8ad8', '#7ae0ff', '#ffb02e', '#9bff6b'];
    for (const [u0, u1, v0, sag] of [[0.02, 0.5, 0.475, 0.035], [0.5, 0.98, 0.475, 0.035]]) {
      c.strokeStyle = 'rgba(50,25,60,0.7)'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(X(u0), Y(v0));
      c.quadraticCurveTo(X((u0 + u1) / 2), Y(v0 + sag * 2), X(u1), Y(v0)); c.stroke();
      for (let i = 0; i < 13; i++) {
        const u = i / 13, uu = u0 + (u1 - u0) * (u + 0.5 / 13);
        const vv = v0 + sag * 2 * 2 * u * (1 - u) + 0.004;
        const fw = S * 0.026, fh = h * 0.038;
        poly(c, [[X(uu) - fw / 2, Y(vv)], [X(uu) + fw / 2, Y(vv)], [X(uu), Y(vv) + fh]], cols[Math.floor(Rb() * cols.length)]);
      }
    }
  }
  // --- crowd silhouettes strolling the shore path ---
  {
    const Rc = rng(seed + 83);
    for (let i = 0; i < 26; i++) {
      const u = 0.02 + (i / 26) * 0.96 + (Rc() - 0.5) * 0.012;
      const gy = Y(0.792 + Rc() * 0.012), s = 0.75 + Rc() * 0.5;
      const col = ['#33204f', '#c23a6e', '#2a6ec9', '#e87a2e', '#2ea86e', '#7a3ac9', '#d84a4a'][i % 7];
      circ(c, X(u), gy - 17 * s, 5.4 * s, col);
      poly(c, [[X(u) - 6.4 * s, gy], [X(u) - 4.4 * s, gy - 13 * s], [X(u) + 4.4 * s, gy - 13 * s], [X(u) + 6.4 * s, gy]], col);
      if (i % 5 === 2) { glow(c, X(u) + 9 * s, gy - 10 * s, 13, '#ffca7a', 0.7); ell(c, X(u) + 9 * s, gy - 10 * s, 4, 5.4, '#ffd23a'); }
    }
  }
  // --- lake: gradient, moon glitter, lantern reflections, ripples ---
  const lake = c.createLinearGradient(0, Y(0.815), 0, Y(1));
  pal.lake.forEach((col, i) => lake.addColorStop(i / (pal.lake.length - 1), col));
  c.fillStyle = lake; c.fillRect(x, Y(0.815), w, h * 0.185);
  c.fillStyle = 'rgba(255,240,200,0.85)'; c.fillRect(x, Y(0.815), w, 2.4);
  const Rl = rng(seed + 97);
  for (let i = 0; i < 130; i++) {
    const u = Rl(), v = 0.828 + Rl() * 0.16, len = 6 + Rl() * 30;
    c.globalAlpha = 0.14 + Rl() * 0.5;
    c.strokeStyle = ['#ffe9b8', '#b8f2ff', '#ffc9e3', '#a8ffd8', '#ffd98a'][Math.floor(Rl() * 5)]; c.lineWidth = 1.6 + Rl() * 1.8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(X(u) - len / 2, Y(v)); c.lineTo(X(u) + len / 2, Y(v)); c.stroke();
  }
  c.globalAlpha = 1;
  for (const [ru, col] of [[0.15, p.bigLantern], [0.5, p.lanternMid], [0.82, '#fff3c9'], [0.86, '#9b4dff']]) {
    for (let i = 0; i < 9; i++) {
      const v = 0.83 + i * 0.019, len = S * (0.035 - i * 0.0022);
      c.globalAlpha = 0.5 - i * 0.045; c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(X(ru) - len / 2 + Math.sin(i * 2.3 + seed) * 3, Y(v));
      c.lineTo(X(ru) + len / 2 + Math.sin(i * 2.3 + seed) * 3, Y(v)); c.stroke();
    }
  }
  c.globalAlpha = 1;
  // --- arched bridge with lamps (lamp count + flag are differences) ---
  {
    const bx0 = X(0.24), bx1 = X(0.76), by = Y(0.885), peak = Y(0.812);
    c.strokeStyle = '#7a3a4a'; c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.moveTo(bx0, by); c.quadraticCurveTo(X(0.5), peak - h * 0.045, bx1, by); c.stroke();
    c.strokeStyle = '#a84a5e'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(bx0, by - 8); c.quadraticCurveTo(X(0.5), peak - h * 0.045 - 8, bx1, by - 8); c.stroke();
    c.strokeStyle = '#5e2a3a'; c.lineWidth = 3;
    for (let i = 0; i <= 12; i++) {
      const u = i / 12, px2 = (1 - u) * (1 - u) * bx0 + 2 * (1 - u) * u * X(0.5) + u * u * bx1;
      const py2 = (1 - u) * (1 - u) * by + 2 * (1 - u) * u * (peak - h * 0.045) + u * u * by;
      c.beginPath(); c.moveTo(px2, py2 - 6); c.lineTo(px2, py2 - 20); c.stroke();
    }
    c.strokeStyle = '#8a4a3a'; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(bx0, by - 20); c.quadraticCurveTo(X(0.5), peak - h * 0.045 - 20, bx1, by - 20); c.stroke();
    const lampU = [0.30, 0.40, 0.50, 0.60, 0.70];
    lampU.forEach((lu, i) => {
      const u = (lu - 0.24) / 0.52;
      const px2 = X(lu), py2 = (1 - u) * (1 - u) * by + 2 * (1 - u) * u * (peak - h * 0.045) + u * u * by;
      const lit = p.bridgeLamps >= 5 || i === 0 || i === 4;
      c.strokeStyle = '#4a2c3a'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(px2, py2 - 8); c.lineTo(px2, py2 - 34); c.stroke();
      if (lit) { glow(c, px2, py2 - 42, 26, '#ffca7a', 0.8); ell(c, px2, py2 - 42, 8, 10.5, '#ffd23a'); }
      else ell(c, px2, py2 - 42, 8, 10.5, '#4a3a52');
      c.fillStyle = '#7a4a2e'; c.fillRect(px2 - 4, py2 - 55, 8, 4);
    });
    if (p.flag) {
      const fx = X(0.5), fy = Y(0.662);
      c.strokeStyle = '#4a2c3a'; c.lineWidth = 4.4;
      c.beginPath(); c.moveTo(fx, Y(0.815)); c.lineTo(fx, fy); c.stroke();
      const wave = Math.sin(t * 3 + seed) * 3;
      poly(c, [[fx, fy], [fx + S * 0.098, fy + h * 0.026 + wave], [fx, fy + h * 0.058]], '#e83a5e');
      circ(c, fx + S * 0.034, fy + h * 0.028 + wave * 0.4, 6.4, '#ffd98a');
      circ(c, fx, fy - 3, 4, '#ffd98a');
    }
  }
  // --- lantern boat drifting left (lamp colour is a difference) ---
  {
    const bx = X(0.14), by = Y(0.895), s = S * 0.075;
    ell(c, bx, by + h * 0.035, s * 1.05, 6, 'rgba(20,60,90,0.35)');
    poly(c, [[bx - s, by], [bx + s, by], [bx + s * 0.68, by + h * 0.04], [bx - s * 0.68, by + h * 0.04]], '#6e3a2e');
    c.fillStyle = '#8a4f38'; c.fillRect(bx - s, by - 5, s * 2, 6);
    c.strokeStyle = '#4a2c3a'; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by - h * 0.085); c.stroke();
    poly(c, [[bx, by - h * 0.085], [bx + s * 0.72, by - h * 0.012], [bx, by - h * 0.012]], 'rgba(255,247,234,0.94)');
    poly(c, [[bx, by - h * 0.07], [bx - s * 0.5, by - h * 0.012], [bx, by - h * 0.012]], 'rgba(255,214,220,0.94)');
    glow(c, bx - s * 0.62, Y(0.855), 30, p.boatLamp, 0.85);
    ell(c, bx - s * 0.62, Y(0.855), 9.5, 12, p.boatLamp);
    c.fillStyle = '#7a4a2e'; c.fillRect(bx - s * 0.62 - 4, Y(0.855) - 15, 8, 4);
    circ(c, bx + s * 0.34, by - 12, 6, '#33204f');
    poly(c, [[bx + s * 0.34 - 7, by], [bx + s * 0.34 - 4, by - 8], [bx + s * 0.34 + 4, by - 8], [bx + s * 0.34 + 7, by]], '#33204f');
    for (let i = 0; i < 5; i++) {
      c.globalAlpha = 0.4 - i * 0.06; c.strokeStyle = p.boatLamp; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(bx - s * 0.62 - 14 + i * 2, by + h * (0.05 + i * 0.016));
      c.lineTo(bx - s * 0.62 + 14 - i * 2, by + h * (0.05 + i * 0.016)); c.stroke();
    }
    c.globalAlpha = 1;
  }
  // --- giant koi under the surface (vanishing is a difference) ---
  if (p.koi) {
    const kx = X(0.30), ky = Y(0.905), s = S * 0.085;
    c.save(); c.translate(kx, ky); c.rotate(-0.16);
    ell(c, 0, 6, s * 1.02, s * 0.4, 'rgba(20,60,90,0.30)');
    poly(c, [[-s * 0.78, 0], [-s * 1.28, -s * 0.42], [-s * 1.16, 0], [-s * 1.28, s * 0.42]], '#ff7a2e');
    ell(c, 0, 0, s, s * 0.42, '#ff8a3a');
    ell(c, s * 0.18, -s * 0.1, s * 0.42, s * 0.26, '#fff3e0');
    ell(c, -s * 0.42, s * 0.12, s * 0.3, s * 0.2, '#e83a3a');
    ell(c, s * 0.62, s * 0.08, s * 0.24, s * 0.18, '#e83a3a');
    poly(c, [[s * 0.05, -s * 0.36], [s * 0.34, -s * 0.66], [s * 0.44, -s * 0.3]], '#ff7a2e');
    poly(c, [[s * 0.1, s * 0.34], [s * 0.4, s * 0.6], [s * 0.46, s * 0.26]], '#ff7a2e');
    circ(c, s * 0.74, -s * 0.12, 4.4, '#241a33');
    circ(c, s * 0.75, -s * 0.14, 1.6, '#ffffff');
    c.strokeStyle = 'rgba(160,60,30,0.6)'; c.lineWidth = 2;
    for (const f of [-0.2, 0.08, 0.36]) { c.beginPath(); c.arc(s * f, 0, s * 0.3, -1.1, 1.1); c.stroke(); }
    c.restore();
    c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 2;
    for (const rr of [0.55, 0.8, 1.05]) { c.beginPath(); c.ellipse(kx, ky + 4, s * rr * 1.35, s * rr * 0.42, 0, 0.15, Math.PI - 0.15); c.stroke(); }
  }
  // --- texture speckle + soft vignette over the whole panel ---
  const Rg = rng(seed + 113);
  const grain = ['#ffffff', '#33204f', '#ffd98a', '#ff8ad8', '#7ae0ff', '#ffb02e', '#9bff6b'];
  for (let i = 0; i < 900; i++) {
    c.globalAlpha = 0.05 + Rg() * 0.13;
    circ(c, X(Rg()), Y(Rg()), 0.7 + Rg() * 1.9, grain[Math.floor(Rg() * grain.length)]);
  }
  c.globalAlpha = 1;
  const vg = c.createRadialGradient(X(0.5), Y(0.46), S * 0.42, X(0.5), Y(0.5), S * 0.86);
  vg.addColorStop(0, 'rgba(40,16,60,0)'); vg.addColorStop(1, 'rgba(40,16,60,0.16)');
  c.fillStyle = vg; c.fillRect(x, y, w, h);
  c.restore();
  // gold frame
  c.strokeStyle = '#ffd98a'; c.lineWidth = 3; c.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  c.strokeStyle = 'rgba(70,30,80,0.85)'; c.lineWidth = 1.4; c.strokeRect(x + 5, y + 5, w - 10, h - 10);
}

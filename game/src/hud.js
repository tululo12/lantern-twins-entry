// LANTERN TWINS — HUD bar, rings, and cover / clear / victory / defeat screens.
import { BASE, LEVELS, PALETTES } from './data.js';
import { PANEL, levelDiffs, rightParams } from './logic.js';
import { drawScene } from './render.js';

const INK = '#33204f';
function text(c, s, x, y, size, col, align = 'center', weight = 800) {
  c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle';
  c.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", sans-serif`;
  c.fillText(s, x, y);
}
function chip(c, s, cx, cy, size, bg, fg) {
  c.font = `800 ${size}px "Trebuchet MS", "Segoe UI", sans-serif`;
  const w = c.measureText(s).width + size * 1.5, h = size * 1.85;
  c.fillStyle = bg; c.beginPath(); c.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 2; c.stroke();
  text(c, s, cx, cy + 1, size, fg);
  return w;
}
function heart(c, x, y, s, on) {
  c.fillStyle = on ? '#e83a5e' : 'rgba(51,32,79,0.22)';
  c.beginPath();
  c.moveTo(x, y + s * 0.85);
  c.bezierCurveTo(x - s * 1.25, y, x - s * 0.62, y - s * 0.95, x, y - s * 0.3);
  c.bezierCurveTo(x + s * 0.62, y - s * 0.95, x + s * 1.25, y, x, y + s * 0.85);
  c.fill();
  if (on) { c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.arc(x - s * 0.34, y - s * 0.34, s * 0.2, 0, 7); c.fill(); }
}
export function drawBackground(c) {
  const g = c.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, '#7a4ab8'); g.addColorStop(0.55, '#a85aa8'); g.addColorStop(1, '#5a2f7e');
  c.fillStyle = g; c.fillRect(0, 0, 1024, 640);
}

function drawHUD(c, g) {
  const bar = c.createLinearGradient(0, 0, 0, 76);
  bar.addColorStop(0, '#fff7ea'); bar.addColorStop(1, '#ffe3b8');
  c.fillStyle = bar; c.fillRect(0, 0, 1024, 76);
  c.fillStyle = '#e83a5e'; c.fillRect(0, 76, 1024, 4);
  text(c, 'LANTERN TWINS', 16, 27, 25, INK, 'left', 900);
  text(c, `LEVEL ${g.level + 1} · ${PALETTES[LEVELS[g.level].palette].name.toUpperCase()}`, 16, 56, 14, '#8a4a6e', 'left');
  const total = levelDiffs(g).length;
  text(c, `FOUND ${g.found.size}/${total}`, 512, 24, 27, INK, 'center', 900);
  for (let i = 0; i < total; i++) {
    c.fillStyle = i < g.found.size ? '#1fae5e' : 'rgba(51,32,79,0.2)';
    c.beginPath(); c.arc(512 + (i - (total - 1) / 2) * 26, 56, 8.5, 0, 7); c.fill();
    if (i < g.found.size) text(c, '✓', 512 + (i - (total - 1) / 2) * 26, 57, 12, '#ffffff');
  }
  for (let i = 0; i < 3; i++) heart(c, 712 + i * 40, 30, 15, i < g.hearts);
  const secs = Math.max(0, Math.ceil(g.timeLeft));
  text(c, `${secs}s`, 856, 28, 28, secs <= 15 && g.screen === 'playing' ? '#e83a3a' : INK, 'center', 900);
  c.fillStyle = 'rgba(51,32,79,0.18)'; c.beginPath(); c.roundRect(806, 48, 100, 11, 5.5); c.fill();
  c.fillStyle = secs <= 15 ? '#e83a3a' : '#1fae5e';
  c.beginPath(); c.roundRect(806, 48, 100 * Math.max(0, g.timeLeft / 90), 11, 5.5); c.fill();
  text(c, `SCORE ${g.score}`, 1008, 27, 23, INK, 'right', 900);
  text(c, 'H hint −60 · R restart', 1008, 56, 13.5, '#8a4a6e', 'right');
}
function ring(c, cx, cy, r, col, width = 6) {
  c.strokeStyle = '#ffffff'; c.lineWidth = width + 4;
  c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
  c.strokeStyle = col; c.lineWidth = width;
  c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
}
function drawPanels(c, g, t) {
  const pal = PALETTES[LEVELS[g.level].palette];
  const seed = 1000 + g.level * 777;
  const shakeX = g.shake > 0 ? Math.sin(g.shake * 55) * 6 * g.shake : 0;
  c.save(); c.translate(shakeX, 0);
  drawScene(c, PANEL.lx, PANEL.y, PANEL.w, PANEL.h, BASE, pal, seed, t);
  drawScene(c, PANEL.rx, PANEL.y, PANEL.w, PANEL.h, rightParams(g), pal, seed, t);
  for (const d of levelDiffs(g)) {
    const ly = PANEL.y + d.cy * PANEL.h, r = d.r * PANEL.w * 0.92;
    if (g.found.has(d.id)) {
      ring(c, PANEL.lx + d.cx * PANEL.w, ly, r, '#1fae5e');
      ring(c, PANEL.rx + d.cx * PANEL.w, ly, r, '#1fae5e');
    } else if (g.screen === 'defeat') {
      ring(c, PANEL.lx + d.cx * PANEL.w, ly, r, '#ff6b57');
      ring(c, PANEL.rx + d.cx * PANEL.w, ly, r, '#ff6b57');
    } else if (g.hintId === d.id && g.hintPulse > 0) {
      const pr = r * (1 + Math.sin(t * 7) * 0.13);
      ring(c, PANEL.lx + d.cx * PANEL.w, ly, pr, '#ffb02e', 5);
      ring(c, PANEL.rx + d.cx * PANEL.w, ly, pr, '#ffb02e', 5);
    }
  }
  for (const w of g.wrong) {
    c.save(); c.globalAlpha = Math.max(0, 1 - w.t / 0.9);
    c.strokeStyle = '#ffffff'; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.moveTo(w.x - 17, w.y - 17); c.lineTo(w.x + 17, w.y + 17);
    c.moveTo(w.x + 17, w.y - 17); c.lineTo(w.x - 17, w.y + 17); c.stroke();
    c.strokeStyle = '#e83a3a'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(w.x - 17, w.y - 17); c.lineTo(w.x + 17, w.y + 17);
    c.moveTo(w.x + 17, w.y - 17); c.lineTo(w.x - 17, w.y + 17); c.stroke();
    c.restore();
  }
  c.restore();
}

function banner(c, title, lines, chipText, titleCol = '#ffd98a') {
  c.save();
  c.fillStyle = 'rgba(38,20,66,0.88)';
  c.beginPath(); c.roundRect(212, 196, 600, 252, 26); c.fill();
  c.strokeStyle = '#ffd98a'; c.lineWidth = 3.4; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.4;
  c.beginPath(); c.roundRect(222, 206, 580, 232, 20); c.stroke();
  text(c, title, 512, 252, 54, titleCol, 'center', 900);
  lines.forEach((ln, i) => text(c, ln, 512, 306 + i * 34, 23, '#fff7ea'));
  chip(c, chipText, 512, 306 + lines.length * 34 + 12, 19, '#e83a5e', '#ffffff');
  c.restore();
}
function drawCover(c, g, t) {
  const pal = PALETTES[0];
  const head = c.createLinearGradient(0, 0, 0, 150);
  head.addColorStop(0, '#ff9e5e'); head.addColorStop(0.6, '#ff7a8a'); head.addColorStop(1, '#e85a9e');
  c.fillStyle = head; c.fillRect(0, 0, 1024, 150);
  for (let i = 0; i < 26; i++) {
    const lx = 24 + i * 39, ly = 16 + Math.sin(i * 1.7) * 6;
    c.globalAlpha = 0.9;
    c.fillStyle = ['#ffd23a', '#2ee6c9', '#ffffff', '#ff8ad8'][i % 4];
    c.beginPath(); c.ellipse(lx, ly, 7, 9, 0, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
  c.save();
  c.shadowColor = 'rgba(90,20,60,0.55)'; c.shadowOffsetY = 4; c.shadowBlur = 0;
  text(c, 'LANTERN TWINS', 512, 72, 76, '#ffffff', 'center', 900);
  c.restore();
  text(c, 'A spot-the-difference festival by the lake', 512, 126, 22, '#fff7ea');
  drawScene(c, 56, 162, 448, 438, BASE, pal, 1000, t);
  drawScene(c, 520, 162, 448, 438, rightParams({ level: 0 }), pal, 1000, t);
  // magnifier over the giant lantern on the right twin
  const mgx = 520 + 0.15 * 448, mgy = 162 + 0.31 * 438, mgr = 78;
  c.save();
  c.beginPath(); c.arc(mgx, mgy, mgr, 0, 7); c.clip();
  drawScene(c, mgx - 0.15 * 448 * 1.9, mgy - 0.31 * 438 * 1.9, 448 * 1.9, 438 * 1.9, rightParams({ level: 0 }), pal, 1000, t);
  c.restore();
  c.strokeStyle = '#33204f'; c.lineWidth = 13; c.lineCap = 'round';
  c.beginPath(); c.moveTo(mgx + mgr * 0.72, mgy + mgr * 0.72); c.lineTo(mgx + mgr * 1.45, mgy + mgr * 1.45); c.stroke();
  c.strokeStyle = '#ffd98a'; c.lineWidth = 8;
  c.beginPath(); c.arc(mgx, mgy, mgr, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2.4;
  c.beginPath(); c.arc(mgx, mgy, mgr - 6, 0, 7); c.stroke();
  chip(c, 'SPOT 7 DIFFERENCES', 512, 618, 24, '#e83a5e', '#ffffff');
  text(c, 'Click or tap either panel · 3 hearts · 90 seconds a level', 512, 618, 1, 'rgba(0,0,0,0)');
}
export function drawFrame(c, g, t = 0) {
  drawBackground(c);
  if (g.screen === 'cover') { drawCover(c, g, t); return; }
  drawPanels(c, g, t);
  drawHUD(c, g);
  if (g.screen === 'levelclear') {
    banner(c, `LEVEL ${g.level + 1} CLEAR!`,
      [`All 7 spotted · time bonus +${g.levelBonus}`, `Score ${g.score} · next: ${PALETTES[LEVELS[g.level + 1].palette].name}`],
      'PRESS ENTER FOR THE NEXT LEVEL');
  } else if (g.screen === 'victory') {
    banner(c, 'ALL 7 SPOTTED!',
      [`Festival champion · final score ${g.score}`,
       `${g.totalFound} differences found · ${g.totalWrong} wrong clicks · ${g.hintsUsed} hints`],
      'PRESS ENTER TO PLAY AGAIN');
  } else if (g.screen === 'defeat') {
    banner(c, g.cause,
      [`You found ${g.found.size} of 7 on level ${g.level + 1} · score ${g.score}`,
       'The coral rings show what slipped past'],
      'PRESS ENTER TO TRY AGAIN', '#ff9e8a');
  }
}

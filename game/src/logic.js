// LANTERN TWINS — pure game logic (no DOM), so headless playtests can drive it.
import { BASE, LEVELS } from './data.js';

export const PANEL = { w: 496, h: 540, y: 84, lx: 8, rx: 520 };
export const TIME_PER_LEVEL = 90;
export const HINT_COST = 60;
export const FIND_POINTS = 100;

export function newGame() {
  return {
    screen: 'cover', level: 0, score: 0, hearts: 3, timeLeft: TIME_PER_LEVEL,
    found: new Set(), wrong: [], hintId: null, hintPulse: 0, shake: 0,
    lastGain: 0, totalFound: 0, totalWrong: 0, hintsUsed: 0, cause: '',
    levelBonus: 0, elapsed: 0,
  };
}
export function levelDiffs(g) { return LEVELS[g.level].diffs; }
export function rightParams(g) {
  const p = { ...BASE };
  for (const d of levelDiffs(g)) p[d.key] = d.to;
  return p;
}
export function startLevel(g, idx) {
  g.level = idx; g.screen = 'playing'; g.hearts = 3;
  g.timeLeft = TIME_PER_LEVEL; g.found = new Set(); g.wrong = [];
  g.hintId = null; g.shake = 0; g.levelBonus = 0;
}
export function startGame(g) { g.score = 0; g.totalFound = 0; g.totalWrong = 0; g.hintsUsed = 0; g.elapsed = 0; startLevel(g, 0); }

// Click in canvas pixels. Either panel counts; returns an event string.
export function handleClick(g, px, py) {
  if (g.screen === 'cover') { startGame(g); return 'start'; }
  if (g.screen === 'levelclear') { startLevel(g, g.level + 1); return 'next'; }
  if (g.screen === 'victory' || g.screen === 'defeat') { startGame(g); return 'restart'; }
  if (g.screen !== 'playing') return 'ignored';
  let side = null;
  if (px >= PANEL.lx && px < PANEL.lx + PANEL.w) side = PANEL.lx;
  if (px >= PANEL.rx && px < PANEL.rx + PANEL.w) side = PANEL.rx;
  if (side === null || py < PANEL.y || py >= PANEL.y + PANEL.h) return 'outside';
  const nx = (px - side) / PANEL.w, ny = (py - PANEL.y) / PANEL.h;
  for (const d of levelDiffs(g)) {
    if (g.found.has(d.id)) continue;
    const dx = (nx - d.cx) * PANEL.w, dy = (ny - d.cy) * PANEL.h;
    if (Math.hypot(dx, dy) <= d.r * PANEL.w) {
      g.found.add(d.id); g.totalFound += 1;
      g.score += FIND_POINTS; g.lastGain = FIND_POINTS;
      if (g.hintId === d.id) g.hintId = null;
      if (g.found.size >= levelDiffs(g).length) {
        g.levelBonus = Math.round(g.timeLeft) * 2;
        g.score += g.levelBonus;
        g.screen = g.level >= LEVELS.length - 1 ? 'victory' : 'levelclear';
        return g.screen === 'victory' ? 'victory' : 'levelclear';
      }
      return 'found';
    }
  }
  g.hearts -= 1; g.totalWrong += 1; g.shake = 0.45;
  g.wrong.push({ x: px, y: py, t: 0 });
  if (g.hearts <= 0) { g.screen = 'defeat'; g.cause = 'NO HEARTS LEFT'; return 'defeat'; }
  return 'wrong';
}

export function useHint(g) {
  if (g.screen !== 'playing') return 'ignored';
  const rest = levelDiffs(g).filter(d => !g.found.has(d.id));
  if (!rest.length) return 'none';
  g.hintId = rest[0].id; g.hintPulse = 2.4; g.hintsUsed += 1;
  g.score = Math.max(0, g.score - HINT_COST);
  return 'hint';
}
export function tick(g, dt) {
  if (g.shake > 0) g.shake = Math.max(0, g.shake - dt);
  if (g.hintPulse > 0) g.hintPulse = Math.max(0, g.hintPulse - dt);
  for (const w of g.wrong) w.t += dt;
  g.wrong = g.wrong.filter(w => w.t < 0.9);
  if (g.screen !== 'playing') return 'idle';
  g.elapsed += dt;
  g.timeLeft -= dt;
  if (g.timeLeft <= 0) {
    g.timeLeft = 0; g.screen = 'defeat'; g.cause = 'OUT OF TIME';
    return 'defeat';
  }
  return 'playing';
}
export function handleKey(g, key) {
  const k = key.toLowerCase();
  if (k === 'h') return useHint(g);
  if (k === 'r') { startGame(g); return 'restart'; }
  if (k === 'enter' || k === ' ') {
    if (g.screen === 'cover' || g.screen === 'victory' || g.screen === 'defeat') { startGame(g); return 'start'; }
    if (g.screen === 'levelclear') { startLevel(g, g.level + 1); return 'next'; }
  }
  return 'ignored';
}

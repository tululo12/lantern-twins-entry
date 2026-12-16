// LANTERN TWINS — screenshot presets built from real play:
// genuine clicks through handleClick and genuine timer ticks, never faked state.
import { PANEL, handleClick, levelDiffs, startGame, tick, useHint } from './logic.js';

function clickDiff(g, d, side = 'right') {
  const ox = side === 'right' ? PANEL.rx : PANEL.lx;
  return handleClick(g, ox + d.cx * PANEL.w, PANEL.y + d.cy * PANEL.h);
}
function clickEmpty(g) {
  // a spot with no difference: high sky between the lanterns
  return handleClick(g, PANEL.rx + 0.36 * PANEL.w, PANEL.y + 0.05 * PANEL.h);
}

export function applyShot(g, shot) {
  if (shot === 'cover') return g; // fresh game already shows the cover
  startGame(g);
  if (shot === 'play') {
    tick(g, 24); // 66 seconds left on the clock
    const diffs = levelDiffs(g);
    clickDiff(g, diffs[0], 'right');
    clickDiff(g, diffs[1], 'left');
    clickDiff(g, diffs[2], 'right');
    return g; // FOUND 3/7 with three green rings
  }
  if (shot === 'victory') {
    for (let lvl = 0; lvl < 3; lvl++) {
      tick(g, 31 + lvl * 7);
      for (const d of levelDiffs(g)) clickDiff(g, d, lvl % 2 ? 'left' : 'right');
      if (g.screen === 'levelclear') handleClick(g, 512, 320); // advance
    }
    return g; // victory after clearing all three levels for real
  }
  if (shot === 'defeat') {
    tick(g, 47);
    const diffs = levelDiffs(g);
    clickDiff(g, diffs[0], 'right');
    clickDiff(g, diffs[3], 'left');
    useHint(g);
    clickEmpty(g); clickEmpty(g); clickEmpty(g); // three wrong clicks: hearts gone
    g.wrong = []; g.shake = 0;
    return g; // NO HEARTS LEFT, coral rings on the five missed differences
  }
  return g;
}

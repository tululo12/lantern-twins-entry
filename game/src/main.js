// LANTERN TWINS — bootstrap: canvas, game loop, input, screenshot presets.
import { newGame, tick } from './logic.js';
import { drawFrame } from './hud.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const g = newGame();
const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(g, shot);
attachInput(canvas, g);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) tick(g, dt);
  drawFrame(ctx, g, now / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// exposed for headless verification of the live state
window.__lanternTwins = g;
window.__lanternTwinsDraw = () => drawFrame(ctx, g, 2.5);

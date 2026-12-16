// LANTERN TWINS — pointer + keyboard input, mapped to canvas pixels.
// Both twin panels accept clicks; H = hint, R = restart, Enter = start/next.
import { handleClick, handleKey } from './logic.js';

export function attachInput(canvas, g, onEvent = () => {}) {
  const toCanvas = ev => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (ev.clientX - rect.left) * (canvas.width / rect.width),
      y: (ev.clientY - rect.top) * (canvas.height / rect.height),
    };
  };
  canvas.addEventListener('pointerdown', ev => {
    ev.preventDefault();
    const { x, y } = toCanvas(ev);
    onEvent(handleClick(g, x, y));
  });
  canvas.addEventListener('touchstart', ev => ev.preventDefault(), { passive: false });
  window.addEventListener('keydown', ev => {
    if ([' ', 'Enter'].includes(ev.key)) ev.preventDefault();
    onEvent(handleKey(g, ev.key));
  });
  return { toCanvas };
}

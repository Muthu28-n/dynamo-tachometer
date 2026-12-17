import { CANVAS_HEIGHT, CANVAS_WIDTH, PLAYER_SPEED } from './constants.js';

export function setupInput(canvas, getState, onRestart, onNextLevel) {
  const keys = new Set();
  let pointerTarget = null;
  let rightMouseDown = false;

  function toCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * CANVAS_WIDTH) / rect.width,
      y: ((e.clientY - rect.top) * CANVAS_HEIGHT) / rect.height,
    };
  }

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  canvas.addEventListener('mousedown', (e) => {
    const state = getState();
    if (state.showHelp) {
      state.showHelp = false;
      return;
    }
    if (state.status === 'level_clear') {
      onNextLevel();
      return;
    }
    if (state.status === 'victory' || state.status === 'gameover') {
      onRestart();
      return;
    }

    if (e.button === 2) {
      rightMouseDown = true;
    } else if (e.button === 0) {
      pointerTarget = toCanvasCoords(e);
    }
  });

  window.addEventListener('mousemove', (e) => {
    if (pointerTarget) {
      pointerTarget = toCanvasCoords(e);
    }
  });

  window.addEventListener('mouseup', (e) => {
    if (e.button === 2) rightMouseDown = false;
    if (e.button === 0) pointerTarget = null;
  });

  window.addEventListener('keydown', (e) => {
    const state = getState();
    const key = e.key.toLowerCase();

    if (key === 'r') {
      onRestart();
      return;
    }
    if (key === 'h' || key === 'escape') {
      state.showHelp = !state.showHelp;
      return;
    }
    if (state.showHelp) return;

    if (key === ' ') {
      e.preventDefault();
      if (state.status === 'level_clear') {
        onNextLevel();
        return;
      }
    }

    keys.add(key);
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.key.toLowerCase());
  });

  return function applyInput() {
    const state = getState();
    const p = state.player;
    if (state.status !== 'playing' || state.showHelp) {
      p.vx = 0;
      p.vy = 0;
      p.isMoving = false;
      p.isGoverning = false;
      return;
    }

    p.isGoverning = keys.has(' ') || rightMouseDown;

    let dx = 0;
    let dy = 0;
    if (keys.has('w') || keys.has('arrowup')) dy -= 1;
    if (keys.has('s') || keys.has('arrowdown')) dy += 1;
    if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
    if (keys.has('d') || keys.has('arrowright')) dx += 1;

    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      p.vx = (dx / len) * PLAYER_SPEED;
      p.vy = (dy / len) * PLAYER_SPEED;
      p.isMoving = true;
    } else if (pointerTarget) {
      const pdx = pointerTarget.x - p.x;
      const pdy = pointerTarget.y - p.y;
      const dist = Math.hypot(pdx, pdy);
      if (dist > 6) {
        p.vx = (pdx / dist) * PLAYER_SPEED;
        p.vy = (pdy / dist) * PLAYER_SPEED;
        p.isMoving = true;
      } else {
        p.vx = 0;
        p.vy = 0;
        p.isMoving = false;
      }
    } else {
      p.vx = 0;
      p.vy = 0;
      p.isMoving = false;
    }
  };
}

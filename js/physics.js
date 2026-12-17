import { CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function distance(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

export function resolveWallCollisions(entity, radius, walls) {
  // Keep inside pit boundaries
  entity.x = clamp(entity.x, 24 + radius, CANVAS_WIDTH - 24 - radius);
  entity.y = clamp(entity.y, 92 + radius, CANVAS_HEIGHT - 24 - radius);

  for (const w of walls) {
    const closestX = clamp(entity.x, w.x, w.x + w.w);
    const closestY = clamp(entity.y, w.y, w.y + w.h);
    const dx = entity.x - closestX;
    const dy = entity.y - closestY;
    const distSq = dx * dx + dy * dy;

    if (distSq < radius * radius) {
      const dist = Math.sqrt(distSq);
      if (dist === 0) {
        entity.y = w.y - radius;
      } else {
        const overlap = radius - dist;
        entity.x += (dx / dist) * overlap;
        entity.y += (dy / dist) * overlap;
      }
    }
  }
}

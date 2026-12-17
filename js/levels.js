import { CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';

export function getLevelLayout(level) {
  switch (level) {
    case 1:
      return {
        start: { x: 110, y: 330 },
        exit: { x: CANVAS_WIDTH - 110, y: 330, radius: 24 },
        coils: [{ x: CANVAS_WIDTH / 2, y: 330, radius: 20, activated: false }],
        walls: [
          { x: 280, y: 120, w: 30, h: 160 },
          { x: 650, y: 360, w: 30, h: 160 },
        ],
      };

    case 2:
      return {
        start: { x: 100, y: 330 },
        exit: { x: CANVAS_WIDTH - 100, y: 330, radius: 24 },
        coils: [
          { x: CANVAS_WIDTH / 2, y: 170, radius: 20, activated: false },
          { x: CANVAS_WIDTH / 2, y: 490, radius: 20, activated: false },
        ],
        walls: [
          { x: 270, y: 240, w: 420, h: 28 },
          { x: 270, y: 390, w: 420, h: 28 },
        ],
      };

    case 3:
      return {
        start: { x: 100, y: 170 },
        exit: { x: CANVAS_WIDTH - 100, y: 490, radius: 24 },
        coils: [
          { x: CANVAS_WIDTH - 140, y: 170, radius: 20, activated: false },
          { x: 140, y: 490, radius: 20, activated: false },
        ],
        walls: [
          { x: 300, y: 100, w: 28, h: 220 },
          { x: 630, y: 310, w: 28, h: 220 },
          { x: 300, y: 320, w: 358, h: 26 },
        ],
      };

    case 4:
      return {
        start: { x: 100, y: 330 },
        exit: { x: CANVAS_WIDTH - 100, y: 330, radius: 24 },
        coils: [
          { x: 330, y: 155, radius: 20, activated: false },
          { x: 630, y: 500, radius: 20, activated: false },
        ],
        walls: [
          { x: 220, y: 210, w: 26, h: 240 },
          { x: 470, y: 100, w: 26, h: 260 },
          { x: 470, y: 430, w: 26, h: 130 },
          { x: 710, y: 210, w: 26, h: 240 },
        ],
      };

    case 5:
      return {
        start: { x: 95, y: 330 },
        exit: { x: CANVAS_WIDTH - 95, y: 330, radius: 24 },
        coils: [
          { x: 320, y: 150, radius: 20, activated: false },
          { x: 480, y: 330, radius: 20, activated: false },
          { x: 640, y: 500, radius: 20, activated: false },
        ],
        walls: [
          { x: 230, y: 100, w: 24, h: 180 },
          { x: 230, y: 380, w: 24, h: 180 },
          { x: 468, y: 160, w: 24, h: 110 },
          { x: 468, y: 390, w: 24, h: 110 },
          { x: 700, y: 100, w: 24, h: 180 },
          { x: 700, y: 380, w: 24, h: 180 },
        ],
      };

    case 6:
    default:
      return {
        start: { x: 95, y: 160 },
        exit: { x: CANVAS_WIDTH - 95, y: 500, radius: 24 },
        coils: [
          { x: CANVAS_WIDTH - 130, y: 160, radius: 20, activated: false },
          { x: CANVAS_WIDTH / 2, y: 330, radius: 20, activated: false },
          { x: 130, y: 500, radius: 20, activated: false },
        ],
        walls: [
          { x: 240, y: 100, w: 24, h: 170 },
          { x: 240, y: 350, w: 24, h: 170 },
          { x: 470, y: 170, w: 24, h: 100 },
          { x: 470, y: 390, w: 24, h: 100 },
          { x: 700, y: 100, w: 24, h: 170 },
          { x: 700, y: 350, w: 24, h: 170 },
        ],
      };
  }
}

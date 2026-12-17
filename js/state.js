import { LEVEL_CONFIGS } from './constants.js';
import { getLevelLayout } from './levels.js';

export function createGameState(level = 1, carryScore = 0) {
  const cfg = LEVEL_CONFIGS[level];
  const layout = getLevelLayout(level);

  return {
    status: 'playing',
    showHelp: false,
    level,
    config: cfg,
    elapsed: 0,
    timeLeft: cfg.timeLimit,
    score: carryScore,
    rpm: 20,
    flywheelAngle: 0,
    player: {
      x: layout.start.x,
      y: layout.start.y,
      vx: 0,
      vy: 0,
      isMoving: false,
      isGoverning: false,
    },
    pathHistory: [],
    shadow: {
      active: false,
      x: layout.start.x,
      y: layout.start.y,
    },
    spikeTimer: cfg.spikeInterval > 0 ? cfg.spikeInterval : 999,
    coils: layout.coils,
    exit: layout.exit,
    walls: layout.walls,
    particles: [],
    failReason: '',
    flashText: '',
    flashTimer: 0,
  };
}

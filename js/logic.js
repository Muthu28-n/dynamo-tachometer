import {
  GOVERN_BRAKE_RATE,
  MAX_LEVEL,
  PLAYER_RADIUS,
  REDLINE_LIMIT,
  SHADOW_DELAY_SEC,
} from './constants.js';
import { distance, resolveWallCollisions } from './physics.js';
import { spawnSparks, updateParticles } from './particles.js';
import { playCoilSound, playSpikeSound } from './sound.js';

export function updateGame(state, dt) {
  updateParticles(state.particles, dt);
  if (state.flashTimer > 0) {
    state.flashTimer = Math.max(0, state.flashTimer - dt);
  }

  if (state.status !== 'playing' || state.showHelp) {
    return;
  }

  state.elapsed += dt;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.status = 'gameover';
    state.failReason = "Time's Up! The turbine pit flooded.";
    return;
  }

  // Move player
  const p = state.player;
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  resolveWallCollisions(p, PLAYER_RADIUS, state.walls);

  // Flywheel RPM & Governor
  const cfg = state.config;
  let rpmDelta = cfg.rpmPassiveRise;
  if (p.isMoving) rpmDelta += cfg.rpmMoveRise;
  if (p.isGoverning) rpmDelta -= GOVERN_BRAKE_RATE;

  state.rpm = Math.max(0, state.rpm + rpmDelta * dt);
  state.flywheelAngle += (0.5 + (state.rpm / REDLINE_LIMIT) * 6.5) * dt;

  // Backspin Torque Spikes
  if (cfg.spikeInterval > 0) {
    state.spikeTimer -= dt;
    if (state.spikeTimer <= 0) {
      state.spikeTimer = cfg.spikeInterval;
      state.rpm += cfg.spikeAmount;
      state.flashText = 'BACKSPIN TORQUE SPIKE! Hold SPACE!';
      state.flashTimer = 1.4;
      playSpikeSound();
    }
  }

  if (state.rpm >= REDLINE_LIMIT) {
    state.rpm = REDLINE_LIMIT;
    state.status = 'gameover';
    state.failReason = 'REDLINE OVERLOAD! Flywheel spun past 100%.';
    return;
  }

  // 3-Second Trailing Shadow
  if (cfg.shadowEnabled) {
    state.pathHistory.push({ t: state.elapsed, x: p.x, y: p.y });
    if (state.elapsed >= SHADOW_DELAY_SEC) {
      state.shadow.active = true;
      const targetTime = state.elapsed - SHADOW_DELAY_SEC;
      while (state.pathHistory.length > 1 && state.pathHistory[1].t <= targetTime) {
        state.pathHistory.shift();
      }
      const sample = state.pathHistory[0];
      state.shadow.x = sample.x;
      state.shadow.y = sample.y;

      if (distance(p.x, p.y, state.shadow.x, state.shadow.y) < PLAYER_RADIUS * 1.65) {
        state.status = 'gameover';
        state.failReason = 'CAUGHT BY TRAILING SHADOW! Keep moving forward.';
        return;
      }
    }
  }

  // Check Coils
  for (const coil of state.coils) {
    if (!coil.activated && distance(p.x, p.y, coil.x, coil.y) <= PLAYER_RADIUS + coil.radius) {
      coil.activated = true;
      state.score += 150;
      state.flashText = 'Coil Activated! +150';
      state.flashTimer = 1.1;
      spawnSparks(state.particles, coil.x, coil.y, '#58d68d', 14);
      playCoilSound();
    }
  }

  // Check Exit Gate
  const allCoilsDone = state.coils.every((c) => c.activated);
  if (allCoilsDone && distance(p.x, p.y, state.exit.x, state.exit.y) <= PLAYER_RADIUS + state.exit.radius) {
    state.score += Math.round(state.timeLeft * 10);
    state.status = state.level < MAX_LEVEL ? 'level_clear' : 'victory';
  }
}

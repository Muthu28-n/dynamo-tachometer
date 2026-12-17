import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  COLORS,
  PLAYER_RADIUS,
  REDLINE_LIMIT,
} from './constants.js';

export function renderGame(ctx, state) {
  drawPitBackground(ctx, state.flywheelAngle);
  drawWalls(ctx, state.walls);
  drawCoils(ctx, state.coils);
  drawExitGate(ctx, state.exit, state.coils.every((c) => c.activated));
  drawShadow(ctx, state.shadow, state.pathHistory);
  drawPlayer(ctx, state.player);
  drawParticles(ctx, state.particles);
  if (state.rpm >= 80 && state.status === 'playing') {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 77, 109, 0.55)';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, CANVAS_WIDTH - 10, CANVAS_HEIGHT - 10);
    ctx.restore();
  }
  drawHUD(ctx, state);

  if (state.showHelp) {
    drawHelpOverlay(ctx);
  } else if (state.status === 'level_clear') {
    drawOverlay(
      ctx,
      `Level ${state.level} Complete!`,
      `Score: ${state.score}  |  Time Left: ${state.timeLeft.toFixed(1)}s`,
      `Press SPACE or Click to start Level ${state.level + 1}`,
      '#58d68d'
    );
  } else if (state.status === 'victory') {
    drawOverlay(
      ctx,
      'Chief Engineer! You Win!',
      `All 6 Turbine Pits Governed! Final Score: ${state.score}`,
      'Press R or Click to play again',
      '#58d68d'
    );
  } else if (state.status === 'gameover') {
    drawOverlay(
      ctx,
      'Turbine Overload!',
      state.failReason || `Score: ${state.score}`,
      'Press R or Click to try again',
      '#ff4d6d'
    );
  }
}

function drawPitBackground(ctx, flywheelAngle) {
  ctx.fillStyle = COLORS.pitFloor;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle industrial grid
  ctx.strokeStyle = COLORS.pitGrid;
  ctx.lineWidth = 1;
  for (let x = 0; x < CANVAS_WIDTH; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y < CANVAS_HEIGHT; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
    ctx.stroke();
  }

  // Center rotating flywheel silhouette
  ctx.save();
  ctx.translate(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 20);
  ctx.rotate(flywheelAngle);
  ctx.strokeStyle = 'rgba(245, 176, 65, 0.14)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, 140, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 95, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 140, Math.sin(a) * 140);
    ctx.stroke();
  }
  ctx.restore();

  // Pit outer border
  ctx.strokeStyle = COLORS.wallEdge;
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, CANVAS_WIDTH - 12, CANVAS_HEIGHT - 12);
}

function drawWalls(ctx, walls) {
  for (const w of walls) {
    ctx.fillStyle = COLORS.wallFill;
    ctx.strokeStyle = COLORS.wallEdge;
    ctx.lineWidth = 2;
    ctx.fillRect(w.x, w.y, w.w, w.h);
    ctx.strokeRect(w.x, w.y, w.w, w.h);
  }
}

function drawCoils(ctx, coils) {
  for (let i = 0; i < coils.length; i++) {
    const c = coils[i];
    ctx.save();
    ctx.translate(c.x, c.y);

    ctx.fillStyle = c.activated ? 'rgba(88, 214, 141, 0.25)' : 'rgba(245, 176, 65, 0.22)';
    ctx.strokeStyle = c.activated ? COLORS.coilDone : COLORS.coilIdle;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, c.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = COLORS.textMain;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.activated ? 'OK' : `C${i + 1}`, 0, 1);
    ctx.restore();
  }
}

function drawExitGate(ctx, exit, isOpen) {
  ctx.save();
  ctx.translate(exit.x, exit.y);
  ctx.fillStyle = isOpen ? 'rgba(72, 201, 176, 0.28)' : 'rgba(93, 109, 126, 0.2)';
  ctx.strokeStyle = isOpen ? COLORS.exitOpen : COLORS.exitLocked;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, exit.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isOpen ? '#a3e4d7' : '#85929e';
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EXIT', 0, 1);
  ctx.restore();
}

function drawShadow(ctx, shadow, pathHistory) {
  if (!shadow.active) return;

  // Faint path breadcrumbs
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 77, 109, 0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < pathHistory.length; i += 4) {
    const pt = pathHistory[i];
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.stroke();

  // Shadow hazard
  ctx.fillStyle = COLORS.shadow;
  ctx.shadowColor = COLORS.shadow;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(shadow.x, shadow.y, PLAYER_RADIUS, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPlayer(ctx, player) {
  ctx.save();
  ctx.translate(player.x, player.y);

  if (player.isGoverning) {
    ctx.strokeStyle = '#48c9b0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, PLAYER_RADIUS + 6, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = COLORS.player;
  ctx.strokeStyle = COLORS.playerGlow;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, PLAYER_RADIUS, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawParticles(ctx, particles) {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawHUD(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 24, 33, 0.85)';
  ctx.fillRect(14, 14, CANVAS_WIDTH - 28, 64);
  ctx.strokeStyle = 'rgba(245, 176, 65, 0.28)';
  ctx.lineWidth = 1;
  ctx.strokeRect(14, 14, CANVAS_WIDTH - 28, 64);

  // Level info
  ctx.fillStyle = COLORS.textMain;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(state.config.name, 28, 36);

  ctx.fillStyle = COLORS.textMuted;
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText(state.config.subtitle, 28, 58);

  // Tachometer RPM Bar
  const barX = CANVAS_WIDTH - 360;
  const barY = 26;
  const barW = 190;
  const barH = 16;
  const pct = Math.min(1, state.rpm / REDLINE_LIMIT);
  const barColor = pct > 0.8 ? COLORS.rpmDanger : pct > 0.55 ? COLORS.rpmWarn : COLORS.rpmSafe;

  ctx.fillStyle = '#162936';
  ctx.fillRect(barX, barY, barW, barH);
  ctx.fillStyle = barColor;
  ctx.fillRect(barX, barY, barW * pct, barH);
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.strokeRect(barX, barY, barW, barH);

  ctx.fillStyle = COLORS.textMain;
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillText(`RPM: ${Math.round(state.rpm)}% / 100%`, barX, 58);

  // Timer & Score
  ctx.textAlign = 'right';
  ctx.fillStyle = state.timeLeft <= 10 ? COLORS.rpmDanger : COLORS.rpmSafe;
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.fillText(`${state.timeLeft.toFixed(1)}s`, CANVAS_WIDTH - 28, 38);

  const coilsDone = state.coils.filter((c) => c.activated).length;
  ctx.fillStyle = COLORS.textMain;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(`Coils: ${coilsDone}/${state.coils.length}  |  Score: ${state.score}`, CANVAS_WIDTH - 28, 59);

  if (state.flashTimer > 0 && state.flashText) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5b041';
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.fillText(state.flashText, CANVAS_WIDTH / 2, 102);
  }

  ctx.restore();
}

function drawOverlay(ctx, title, subtitle, actionText, accentColor) {
  ctx.save();
  ctx.fillStyle = 'rgba(7, 17, 23, 0.85)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.textAlign = 'center';
  ctx.fillStyle = accentColor;
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText(title, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 36);

  ctx.fillStyle = COLORS.textMain;
  ctx.font = '18px system-ui, sans-serif';
  ctx.fillText(subtitle, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 8);

  ctx.fillStyle = COLORS.textMuted;
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText(actionText, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 52);
  ctx.restore();
}

function drawHelpOverlay(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(7, 17, 23, 0.92)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5b041';
  ctx.font = 'bold 28px system-ui, sans-serif';
  ctx.fillText('How to Play: Dynamo Tachometer', CANVAS_WIDTH / 2, 120);

  const lines = [
    '1. Move with WASD / Arrow Keys (or click/drag) through the turbine pit.',
    '2. Hold SPACE (or Right-Click) to govern the flywheel and lower RPM.',
    '3. Never let RPM hit 100% Redline—especially during Torque Spikes!',
    '4. Touch all Target Coils (C1, C2...) then reach the EXIT gate.',
    '5. In Levels 2-6, a Trailing Shadow follows your path 3 seconds behind.',
  ];

  ctx.fillStyle = COLORS.textMain;
  ctx.font = '17px system-ui, sans-serif';
  lines.forEach((line, idx) => {
    ctx.fillText(line, CANVAS_WIDTH / 2, 195 + idx * 44);
  });

  ctx.fillStyle = COLORS.textMuted;
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText('Click anywhere or press H / ESC to return to the game', CANVAS_WIDTH / 2, 460);
  ctx.restore();
}

export const CANVAS_WIDTH = 960;
export const CANVAS_HEIGHT = 600;
export const MAX_LEVEL = 6;

export const COLORS = {
  pitFloor: '#0a1821',
  pitGrid: 'rgba(84, 153, 199, 0.08)',
  wallFill: '#1c2f3b',
  wallEdge: '#3e6073',
  player: '#58d68d',
  playerGlow: '#a9dfbf',
  shadow: '#ff4d6d',
  coilIdle: '#f5b041',
  coilDone: '#58d68d',
  exitLocked: '#5d6d7e',
  exitOpen: '#48c9b0',
  rpmSafe: '#48c9b0',
  rpmWarn: '#f5b041',
  rpmDanger: '#ff4d6d',
  textMain: '#f4f8fa',
  textMuted: '#a2bcc7',
};

export const SHADOW_DELAY_SEC = 3.0;
export const REDLINE_LIMIT = 100;
export const PLAYER_SPEED = 225;
export const PLAYER_RADIUS = 14;
export const GOVERN_BRAKE_RATE = 52; // RPM/sec cooled when holding Space

export const LEVEL_CONFIGS = {
  1: {
    name: 'Level 1: Calm Turbine Pit',
    subtitle: 'Activate the Coil, then reach the Exit. Hold SPACE to keep RPM below 100%!',
    rpmPassiveRise: 9,
    rpmMoveRise: 12,
    shadowEnabled: false,
    spikeInterval: 0,
    spikeAmount: 0,
    timeLimit: 120,
  },
  2: {
    name: 'Level 2: Split-Lane Pit',
    subtitle: 'Dual-Target: Activate both Coils! Watch out for the 3-second Trailing Shadow.',
    rpmPassiveRise: 11,
    rpmMoveRise: 14,
    shadowEnabled: true,
    spikeInterval: 0,
    spikeAmount: 0,
    timeLimit: 120,
  },
  3: {
    name: 'Level 3: Torque Spike Alley',
    subtitle: 'Backspin Torque Spikes surge RPM every few seconds! Govern fast.',
    rpmPassiveRise: 12,
    rpmMoveRise: 15,
    shadowEnabled: true,
    spikeInterval: 5.5,
    spikeAmount: 24,
    timeLimit: 120,
  },
  4: {
    name: 'Level 4: Crossflow Shafts',
    subtitle: 'Tighter pit lanes, 3s Shadow, and faster Torque Spikes.',
    rpmPassiveRise: 13,
    rpmMoveRise: 16,
    shadowEnabled: true,
    spikeInterval: 4.5,
    spikeAmount: 28,
    timeLimit: 120,
  },
  5: {
    name: 'Level 5: Twin-Dynamo Core',
    subtitle: '3 Target Coils, 3s Shadow, and heavy flywheel spin.',
    rpmPassiveRise: 14,
    rpmMoveRise: 18,
    shadowEnabled: true,
    spikeInterval: 4.0,
    spikeAmount: 30,
    timeLimit: 120,
  },
  6: {
    name: 'Level 6: Maelstrom Generator',
    subtitle: 'Final Stage: 3 Coils, intense Torque Spikes, and 3s Shadow!',
    rpmPassiveRise: 16,
    rpmMoveRise: 20,
    shadowEnabled: true,
    spikeInterval: 3.4,
    spikeAmount: 34,
    timeLimit: 120,
  },
};

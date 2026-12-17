# Development Notes — Dynamo Tachometer

## Architecture
- `index.html` & `style.css`: Single-screen 960x600 HTML5 Canvas shell.
- `js/constants.js`: 6-level configs, RPM redline limits, and palette.
- `js/levels.js`: Turbine pit wall, coil, and exit layouts for Levels 1-6.
- `js/physics.js`: Smooth circle-wall collision resolution.
- `js/state.js`: Game state factory.
- `js/logic.js`: RPM governing, torque spikes, 3-second trailing shadow, and win/lose checks.
- `js/renderer.js`: Turbine pit rendering, tachometer HUD, and overlays.
- `js/input.js`: Keyboard + mouse movement and governing controls.
- `js/sound.js`: Web Audio API feedback for coils and torque spikes.
- `js/main.js`: `requestAnimationFrame` loop and UI wiring.

- Modularized state & rendering pass #5.

- Modularized state & rendering pass #11.

- Modularized state & rendering pass #17.

# Layout and game integration

Dirt Dash uses a fixed landscape React viewport with the Babylon Lite WebGPU sprite renderer. The React shell supplies the title, project link, settings, and version corners; `motocross/src/content/content.tsx` owns the game canvas, controls, and renderer lifecycle. The race simulation in `motocross/src/content/race.ts` is independent of rendering.

## Display and rendering

- **Logical resolution:** 320×180 world units. The camera remains centered while objects move relative to the player's position.
- **Internal render resolution and Canvas backing resolution:** The Babylon renderer draws directly to a canvas sized from the host's CSS size and device pixel ratio. The layout uses `ResizeObserver` and window resize events to update dimensions.
- **Display size:** The responsive viewport maintains the selected landscape aspect range. A fractional scale or rotated rider can soften pixel alignment.
- **CSS size:** The canvas fills the game viewport; image sampling uses nearest filtering with mipmaps disabled.

WebGPU is required, and initialization failures display a compatibility message. React `StrictMode` probes mounting and cleanup during development; the setup is deferred until the immediate probe completes, and resource cleanup follows cancellation. Pause prevents simulation updates while settings dialogs are open.

## Development verification

Run `npm ci`, `npm run check:typescript-source`, `npm run typecheck`, `npm test`, and `npm run build`. Browser verification is necessary for WebGPU initialization, resize, keyboard and pointer input, pause, finish, and replay. See the README for controls and release instructions.

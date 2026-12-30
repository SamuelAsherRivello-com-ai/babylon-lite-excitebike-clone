# Tasks

## 1. Project setup

- [x] 1.1 Rename the app and update all paths; verify source coverage and typecheck.

## 2. Race

- [x] 2.1 Implement course, rider, opponents, controls and outcomes; verify focused race tests.
- [x] 2.2 Implement original art, Babylon Lite rendering and responsive keyboard/touch UI; verify a complete browser race and replay.
- [x] 2.3 Document controls, attribution and browser requirements; verify README instructions.

## 3. Delivery

- [x] 3.1 Run the strict TypeScript, test and production build gates and inspect the production app.
  - Verified `npm run build` (source coverage, strict typecheck, 26 tests and Vite build); on 2026-12-30 the production WebGPU app started and advanced from 0% to 7% under keyboard throttle in isolated Edge.
- [x] 3.2 Run required triage and retain its evidence.
- [x] 3.3 Publish a guarded release and Pages deployment; verify release SHA, live game and README play link.
  - Release v0.0.9 and Pages runs succeeded for `7c02280428a427af6a239211b421e3ec06bf4c99`; the tag resolves to that commit, the live site reports v0.0.9, and the README points to the live site.

## 4. Riding controls and heat meter

- [x] 4.1 Make up/down select one bounded lane per press and restrict left/right tilt to airborne riding; verify rule tests.
- [x] 4.2 Replace the heat readout with an accessible meter, document the controls, and verify the HUD and input in a WebGPU browser.
- [ ] 4.3 Run the full build and publish the requested changes to the game page; verify the deployed revision.

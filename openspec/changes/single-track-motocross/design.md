# Design

## Context

The template uses React and Babylon Lite with a WebGPU-only, pixel-perfect 2D entry point. See the proposal and race specification for scope.

## Goals / Non-Goals

**Goals:** Keep racing logic deterministic and separate from rendering; publish a one-course game on Pages.

**Non-Goals:** Multiplayer, a track editor, copied game art, and a DreamHost deployment.

## Decisions

- Use a fixed-step rules module for rider movement, obstacles and AI, allowing unit tests without a browser. A purely visual animation would not support reliable rules tests.
- Use Babylon Lite sprites for the track, riders and obstacles, with React for accessible controls and status. Original generated artwork avoids dependence on third-party asset licenses.
- Use one landscape view for the side-scrolling race. Preserve template corner roles and provide keyboard and touch controls.
- Treat each up/down press as one bounded lane change; allow pitch control only while airborne. Display the heat value and overheating state in an accessible HUD meter.
- Build and release from the default branch with the existing Pages workflow, adding guarded release inputs if needed to pin the source.

## Risks / Trade-offs

- WebGPU availability varies → show a clear error and test in an actual supported browser.
- Faithful historical mechanics are not fully specified → implement recognizable behavior and document approximations.

## Migration Plan

Rename the template app, replace the showcase, run checks, commit and release; revert the commit if necessary.

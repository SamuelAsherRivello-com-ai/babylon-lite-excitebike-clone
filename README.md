# Dirt Dash

[Play Dirt Dash](https://samuelasherrivello-com-ai.github.io/babylon-lite-excitebike-clone/)

![Dirt Dash in play](docs/game-screenshot.png)

A single-player, side-scrolling motocross race inspired by classic lane-based racing. Race three computer riders across one course. This is an independent game with original pixel artwork, not an official Nintendo product.

## How to play

- **Z**: throttle; **X**: boost (boost raises engine heat; overheating slows you until it cools).
- **Up / Down**: move one lane per press; **Left / Right**: tilt the bike while airborne.
- **P**: pause or resume. Touch buttons provide the same riding controls.
- Ramps launch the bike. Land with a level bike, avoid other riders and muddy sections, and reach the finish. Select **Race again** to replay.

The browser must support WebGPU. A recent WebGPU-enabled browser and compatible graphics device are required. The controls and race are approximations inspired by Excitebike, not a recreation of its original track data or exact AI.

## Development

Install Node.js 24, then run:

```sh
npm ci
npm run dev
npm run check:typescript-source
npm run typecheck
npm test
npm run build
```

The Vite application is in `motocross/`. The original pixel sprites and track image were created for this project. It uses [Babylon Lite](https://www.npmjs.com/package/@babylonjs/lite), React and Vite. No music or backend is included. Airborne bike rotation and non-integer scaling can soften the pixel-perfect appearance.

## Release

`version.txt` is the version source. Increase its patch component for the next release, run `npm run build`, commit and push to `main`, then dispatch the **Release** workflow with `source_sha` set to the full verified `main` commit SHA. The workflow verifies the source and creates a matching tag and GitHub Release. The Pages workflow builds pushes to `main` and can be dispatched separately for the exact release tag.

## Original AI Prompt

[{original-ai-prompt-url}]({original-ai-prompt-url})

The original chat URL was not available during setup.

<details><summary>Original request</summary>

```text
[$ai-skills-create-game](C:\Users\srive\.agents\skills\ai-skills-create-game\SKILL.md) using https://github.com/SamuelAsherRivello-com-ai/github-repository-template for a single player version of excitebike.
https://en.wikipedia.org/wiki/Excitebike. 2d game with the original controls, ai, and levels. have 1 level to play and that's it.
https://itch.io/games/tag-excitebike use these for inspiration and for 2d artwork. or find/create your own
create a repo and commit and push and [$ai-skills-create-dreamhost-deployment-fast](C:\Users\srive\.agents\skills\ai-skills-create-dreamhost-deployment-fast\SKILL.md) so I can play it from the readme
```

</details>

The later clarification requested GitHub Pages instead of DreamHost.

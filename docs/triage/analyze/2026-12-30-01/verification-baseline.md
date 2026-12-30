[Overview](overview.md) · [Standardization analysis](standardization-analysis.md) · [Architecture analysis](architecture-analysis.md) · Verification baseline · [Back](overview.md)

# Verification baseline

| # | Source and scope | Procedure | Result / limit |
| --- | --- | --- | --- |
| VER01 | `package.json` TypeScript coverage and compiler | `npm run check:typescript-source`; `npm run typecheck` | Passed before final integration; repeat after edits. |
| VER02 | `package.json` unit and component tests | `npm test` | 25 passed before final integration; repeat after edits. |
| VER03 | `package.json` production bundle | `npm run build` | Passed before final integration; repeat after edits. |
| VER04 | Browser behavior | Isolated Edge WebGPU: complete keyboard race, finish, replay and pause | Passed on local preview before final integration; mobile and final deployed build remain unverified. |
| VER05 | Publication | GitHub Actions release and Pages | Configured, not yet verified at analysis time. |

Run source coverage, typecheck, tests and build in that order; then verify the relevant browser interaction and production deployment.

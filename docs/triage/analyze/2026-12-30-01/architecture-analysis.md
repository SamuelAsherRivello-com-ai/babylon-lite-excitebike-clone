[Overview](overview.md) · [Standardization analysis](standardization-analysis.md) · Architecture analysis · [Verification baseline](verification-baseline.md) · [Back](overview.md)

# Architecture

`motocross/src/content/race.ts` owns the simulation; `content.tsx` adapts it to Babylon Lite, input and React; `src/ui` owns the outer shell. Rules have unit-test seams and do not import the renderer. The Pages and release workflows own distribution.

| # | Candidate | Evidence and expected value | Risk and non-goal | Urgency / owner |
| --- | --- | --- | --- | --- |
| ARCH02 | Separate renderer and input lifecycles | `content.tsx` owns both async resource setup and UI events; extraction may simplify lifecycle tests. | Rendering changes could regress startup; do not change game rules. | Medium / Rearchitect |
| ARCH03 | Expand race-rule coverage | Race tests cover acceleration, heat, finish and reset; browser coverage is environment-dependent. | New tests should exercise behavior rather than implementation details. | Medium / future change |

No architecture changes are recommended during release without a specific need.

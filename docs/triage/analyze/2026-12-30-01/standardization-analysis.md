[Overview](overview.md) · Standardization analysis · [Architecture analysis](architecture-analysis.md) · [Verification baseline](verification-baseline.md) · [Back](overview.md)

# Standardization

`standards-document.md` has not been customized by user. Using defaults. The project keeps its source and tests under `motocross/`, with repository-wide tooling and docs at the root. Strict TypeScript and commands are defined in the root manifests.

| # | Area | Status | Evidence | Practical improvement |
| --- | --- | --- | --- | --- |
| READY01 | Canonical instructions | nailed | `AGENTS.md` and checklist | Keep paths current. |
| READY02 | Commands | nailed | `package.json` and README | Revalidate on script changes. |
| READY03 | Orientation | partial | README and source tree | Add a module map as complexity grows. |
| READY04 | Definition of done | nailed | Checklist and build gate | Keep browser evidence current. |
| READY05 | Maintenance relationships | partial | Tests and docs reference source | Review showcase remnants after delivery. |
| READY06 | Safety boundaries | nailed | `.aiignore`, `.gitignore` and instructions | Preserve exclusions. |

## Repository integrity

| # | Candidate | Classification | Evidence and limits | Recommended owner |
| --- | --- | --- | --- | --- |
| INTG01 | Template showcase helpers | orphan candidate | Some helpers are still referenced by tests; runtime use was not proven for every export. | Standardize after review |
| INTG02 | Prompt source URL | not assessed | Chat source URL is unavailable; README retains the template placeholder. | User decision |

No local skills or ignore patterns were changed by this assessment.

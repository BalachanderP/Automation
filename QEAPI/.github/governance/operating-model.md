---
title: Operating Model
version: 1.2.0
lastReviewed: 2026-12-19
status: Active
owner: REITSuite QE Automation
standard: EY Enterprise QA Automation Standard
type: Governance
ssotFor: Governance authority model and QEAPI runtime/tooling profile
---

# REITSuite Operating Model

This file defines the governance authority model and the verified QEAPI runtime/tooling profile.

Instruction conflicts are resolved using `../config/consistency-policy.md`. For each decision, follow the canonical owner recorded in `./agent-manifest.md`; this operating model does not establish a competing global precedence order.

## Scope

- Governance changes infrequent, runtime changes frequent.
- Keep policy and runtime profile content scoped and minimal.
- Do not duplicate rules owned by the canonical governance and standards files.
- These governance files and API automation code belong to the `QEAPI` project.
- `QEUI` is a separate browser UI project. Keep UI page objects, UI specs, and browser-only helpers in `QEUI`.

## Verified QEAPI Project Profile

The QEAPI manifests are authoritative for installed dependencies, runtime, commands, and compiler configuration.

| Area | Standard |
|--------|----------|
| Runtime | `package.json` does not declare a Node.js `engines` range |
| Test framework | Playwright Test with TypeScript strict mode |
| API client | Playwright `APIRequestContext` through `BaseApiService` and `ApiHelper` |
| Test organization | Trial Balance API specs under `tests/trial-balance-api/` |
| Test design | JSON matrices and TypeScript query-data factories |
| Authentication | Role tokens and negative-auth headers provided through environment variables |
| Reporting | Allure |
| Quality gates | `npm run typecheck`, `npm run agent:validate`, and `npm test` |

### Rules

- Never infer QEAPI behavior or dependencies from QEUI.
- When this table and a QEAPI manifest disagree, the manifest wins and this file must be corrected in the same change set.
- Folder ownership and path aliases are owned by `architecture.md` (`../knowledge/architecture/architecture.md`), not this file.

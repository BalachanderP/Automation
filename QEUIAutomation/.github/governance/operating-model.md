---
title: Operating Model
version: 1.1.4
lastReviewed: 2026-10-27
status: Active
owner: REITSuite QE Automation
standard: EY Enterprise QA Automation Standard
type: Governance
ssotFor: Governance authority model and verified runtime/tooling profile
---

# REITSuite Operating Model

This file defines the governance authority model and the verified runtime/tooling profile.

Instruction conflicts are resolved using `../config/consistency-policy.md`. For each decision, follow the canonical owner recorded in `./agent-manifest.md`; this operating model does not establish a competing global precedence order.

## Scope

- Governance changes infrequent, runtime changes frequent.
- Keep policy and runtime profile content scoped and minimal.
- Do not duplicate rules owned by the canonical governance and standards files.

## Verified Project Profile

Repository facts in `package.json`, `playwright.config.ts`, and `tsconfig.json` are authoritative and override any version or command example appearing in documentation, agent files, or examples.

| Area | Standard |
|--------|----------|
| Runtime | `package.json` does not declare a Node.js `engines` range |
| Test framework | Playwright Test with TypeScript strict mode |
| API client | Playwright `APIRequestContext` through `BaseApiService` and `ApiHelper` |
| Test organization | Auth, Client, REIT, Report, TrialBalance API domains |
| Test design | JSON matrices plus TypeScript payload factories and typed response models |
| Contract validation | Zod schemas and assertion-layer validation |
| Shared test data | `@reitsuite-qe/test-data` from `../../QESharedTestData` |
| Authentication | Role-based token helpers and generated storage state; secrets external to source |
| Reporting | Allure labels, attachments, normalization, redaction, history |
| Quality gates | No `test`, `lint`, `typecheck`, or `format:check` npm scripts are declared. Available scripts are `get-workitem`, `allure:generate`, `allure:open`, and `alllure:open`. |

### Rules

- Never assert a runtime version, script name, or command that this table and the repository manifests do not support.
- When this table and a manifest disagree, the manifest wins and this file must be corrected in the same change set.
- Folder ownership and path aliases are owned by `architecture.md` (`../knowledge/architecture/architecture.md`), not this file.

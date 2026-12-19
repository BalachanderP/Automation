---
title: Copilot Repository Instructions
version: 2.2.0
lastReviewed: 2026-12-19
owner: REITSuite QE Automation
standard: EY Enterprise QA Automation Standard
status: Active
type: Configuration
ssotFor: Always-on repository context and the pointer table to rule owners
---

# Copilot instructions for this repository

## Project overview

- QEAPI is the API-only Playwright project. QEUI is a separate browser UI automation project; do not place page objects, browser UI specs, or UI-only helpers here.
- This project uses Playwright + TypeScript API automation (`APIRequestContext` through `BaseApiService` and `ApiHelper`).
- Functional specs live in `tests/<domain>-api/<feature-folder>/*.spec.ts`. Security specs use the `*.security.spec.ts` suffix.
- Folder ownership and path aliases: [architecture.md](./knowledge/architecture/architecture.md).
- Runtime and tooling rules: [operating-model.md](./governance/operating-model.md). This project's manifests win over any documented version or command.

## Where the rules live

| Topic | Owner |
| :--- | :--- |
| Orchestration and workflow | [reitsuite-api-master-agent.agent.md](./agents/reitsuite-api-master-agent.agent.md) |
| Consistency and instruction priority | [consistency-policy.md](./config/consistency-policy.md) |
| Non-negotiable rules (layers, gates, status, reuse, security) | [enforcement-rules.md](./config/enforcement-rules.md) |
| Agent registry, paths, versions | [agent-manifest.md](./governance/agent-manifest.md) |
| Coding and layering | [coding-standard.md](./knowledge/standards/coding-standard.md) |
| Test design, status codes, POST intent, validation taxonomy | [test-standard.md](./knowledge/standards/test-standard.md) |
| Per-method (GET/POST/PUT/PATCH/DELETE) validation rows | [api-validation-checklists.md](./knowledge/standards/api-validation-checklists.md) |
| Script generation, review model, SASP categories | [automation-standard.md](./knowledge/standards/automation-standard.md) |
| Roles (SA, EA, EU, XR, XT) | [role-model.md](./knowledge/architecture/role-model.md) |
| Agent and standards release audit | [governance-checklist.md](./governance/governance-checklist.md) |
| Path-scoped coding conventions | [api-automation.instructions.md](./instructions/api-automation.instructions.md) |

Do not restate those rules in code comments, PR descriptions or new instruction files.

## Quality bar for changes

- Preserve the current architecture and naming conventions. Keep changes surgical and focused on the request.
- Do not leave `test.only` in code. Do not use `test.skip` to bypass a failing test; fix the cause or raise a follow-up issue.
- Do not use `console.log()` for debugging; use Playwright traces and Allure attachments.
- Remove unused imports, variables and helpers.
- Run `npm run typecheck`, `npm test`, and `npm run agent:validate` as applicable. These scripts are declared in this project's `package.json`.
- The agent validator's JSON Schema checks are required and must not be skipped.

## When creating or editing code

- Read the surrounding implementation and adjacent files first. Extend existing services, payload factories, assertions and helpers instead of creating duplicates.
- Place new code in the layer that owns it (spec, service, payload, assertions, schema, model, matrix, helper).
- Generate unique test data to prevent collisions. Reuse the shared data package and existing builders before creating new data sources.
- Preserve backwards compatibility unless the task explicitly requires a breaking change.
- Keep reporting aligned with the existing Allure setup.

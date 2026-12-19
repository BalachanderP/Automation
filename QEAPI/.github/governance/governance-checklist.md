---
title: REITSuite QA Agent Governance Checklist
name: REITSuite QA Agent Governance Checklist
version: 1.1.0
owner: REITSuite QE Automation
lastReviewed: 2026-10-27
status: Active
type: Governance
ssotFor: Coverage ownership, pre-release audit checklist, audit commands, change control
placement: .github/governance/governance-checklist.md
---

# REITSuite QA Agent Governance Checklist

Moved out of `coding-standard.md` (formerly §2.25) because it governs agents and standards, not code. Severity uses the single scale in `automation-standard.md` §16.2 (Risk Classification Standard). Agent file names below must match the agent manifest; the manifest wins on conflict.

**Purpose:** keep all custom QA agents aligned to one execution standard for test-case and script generation.

## 1. Audit Scope

This checklist defines audit activities, not implementation or workflow rules. Apply the registered owner for each policy area below; do not treat audit reminders as alternate rule definitions.

## 2. Canonical Policy Owners

| Policy | Owner |
|--------|-------|
| Cross-document determinism and conflict resolution | `.github/config/consistency-policy.md` |
| Cross-stage controls and non-negotiable rules | `.github/config/enforcement-rules.md` |
| Agent names, paths, versions, and responsibility boundaries | `.github/governance/agent-manifest.md` |
| Menus, workflow routing, and navigation | `.github/governance/routing-policy.md` |
| User-visible response structure and formatting | `.github/config/output-behavior.md` |
| Verified runtime and tooling profile | `.github/governance/operating-model.md` |
| Governance audit process and coverage lifecycle ownership | `.github/governance/governance-checklist.md` |
| Principles, layer responsibilities, status authority, review model | `.github/knowledge/standards/automation-standard.md` |
| Coding conventions, aliases, patterns, security template | `.github/knowledge/standards/coding-standard.md` |
| Validation taxonomy, scenarios, status semantics, SASP catalog, test-case format | `.github/knowledge/standards/test-standard.md` |
| Analyzer coverage mapping | `.github/sub-agents/design/requirements-analysis.agent.md` |
| Script generation policy | `.github/sub-agents/automation/automation-script-generator.agent.md` |
| Script traceability policy | `.github/sub-agents/automation/automation-script-reviewer.agent.md` |
| Code quality enforcement | `.github/sub-agents/governance/code-reviewer.agent.md` |
| Dependency registry structure contract | `.github/knowledge/schemas/dependency-registry.schema.json` |
| Endpoint registry structure contract | `.github/knowledge/schemas/endpoint-registry.schema.json` |

### Coverage Ownership Contract (mandatory)

- `requirements-analysis.agent.md`: coverage requirements definition
- `test-design.agent.md`: coverage implementation in scenarios
- `test-case-reviewer.agent.md`: coverage validation of generated scenarios
- `coverage-analyzer.agent.md`: coverage metrics, traceability gaps, reporting only

## 3. Audit Checklist Before Release

- [ ] No stale `constants` or `enum` examples in sub-agent documents.
- [ ] No conflicting validation-category names across analyzer, designer, and reviewer documents.
- [ ] No blanket wording that conflicts with the scope-driven SLA/Zod policy.
- [ ] Security payload policy matches the default-sampling plus deep-mode-sweep model.
- [ ] Import examples resolve against the current repository structure.
- [ ] Cross-agent references use current agent names and paths from `agent-manifest.md`.
- [ ] Dependency and endpoint registry contract keys are internally consistent.
- [ ] Coverage ownership language is consistent across requirements-analysis, test-design, test-case-reviewer and coverage-analyzer.
- [ ] SASP IDs and names match `automation-standard.md` §11.1 (Supported SASP Categories) everywhere (banners, titles, matrices, agents).
- [ ] No rule is defined in more than one standard (layer lists only in `automation-standard.md` §3).
- [ ] Reference specs conform to `coding-standard.md` §2.0-B.10 (reference specs).

## 4. Fast Audit Commands

Structural validation (links, front matter, manifest paths and versions, JSON schemas) is automated and also runs in CI:

```bash
node .github/scripts/validate-agent-config.mjs
```

Semantic drift searches (review hits manually; a match is a prompt to look, not a verdict):

```bash
rg -n "\\.constants|\\.enum" .github/agents .github/sub-agents
rg -n "SLA|Zod|schema validation" .github/agents .github/sub-agents .github/knowledge
rg -n "representative payload|full payload sweep|deep-security" .github/agents .github/sub-agents
rg -n "Validation Applicability Matrix|category IDs 1-13|Normalized categories" .github/agents .github/sub-agents
rg -n "probe[A-Z]|assertNoLeakedHeaders|expectedStatusCode.*actualStatusCode" .github
```

## 5. Change Control

- Update the policy owner file first.
- Re-scan all sub-agent documents after any standards edit.
- If a rule changes, update both generator and reviewer, never one side only.
- Record the governance version and date when policy changes are merged.

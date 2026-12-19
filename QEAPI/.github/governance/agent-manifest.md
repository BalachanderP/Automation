---
title: Agent Manifest
version: 3.18.0
lastReviewed: 2026-12-19
owner: REITSuite QE Automation
standard: EY Enterprise QA Automation Standard
status: Active
type: Configuration
ssotFor: Agent registry, paths, versions, dependencies, ownership boundaries
---

# Agent Manifest - REITSuite QA Copilot API Testing

> **Consistency authority:** Agent-ownership determinism and routing-boundary stability are governed by `.github/config/consistency-policy.md`. This manifest is the SSoT for agent registry facts; the policy is the SSoT for the requirement that ownership decisions never vary for equivalent inputs.

## 1. Purpose

This file is the canonical registry of all active agents, knowledge files, configuration files, schemas, and registries used by the REITSuite QA Copilot API Testing system.

This file is a registry only.

This file defines:

- Agent names
- Agent file paths
- Agent versions
- Agent responsibilities
- Agent dependencies
- Agent status
- Configuration file ownership
- Knowledge base file ownership
- Schema and registry ownership
- Deprecated agent status

This file does not define:

- Menu wording
- Menu order
- User-visible response format
- Workflow step logic
- Approval behavior
- Test-generation rules
- Script-generation rules
- REST compliance logic
- Coverage scoring logic

Those responsibilities belong to their specific Source of truth files.

---
## 2. Single Source of Truth Boundaries

| Decision Area / Truth | Source Of Truth |
|----------------------|-----------------|
| Agent registry, versions, paths, dependencies, lifecycle status | `.github/governance/agent-manifest.md` |
| Menus, navigation, quick commands, workflow routing | `.github/governance/routing-policy.md` |
| User-visible output formatting and silent-processing rules | `.github/config/output-behavior.md` |
| Master orchestration and global governance | `.github/agents/reitsuite-api-master-agent.agent.md` |
| Project architecture and folder responsibility | `.github/knowledge/architecture/architecture.md` |
| Coding standards and implementation rules | `.github/knowledge/standards/coding-standard.md` |
| Test standards, functional coverage, security coverage, SASP rules | `.github/knowledge/standards/test-standard.md` |
| Endpoint dependencies, entity setup, cleanup, builders | `.github/knowledge/registries/dependency-registry.json` |
| Validation taxonomy and input constraints | `.github/knowledge/registries/functional-validation-registry.json` |
| SASP applicability and security validation rules | `.github/knowledge/registries/security-validation-registry.json` |
| Handoff structure validation | `.github/knowledge/schemas/handoff.schema.json` |
| Stage-to-stage handoff artifacts | `.github/knowledge/handoffs/*.json` |

### Rules

- This manifest must not duplicate menu behavior from `routing-policy.md`.
- This manifest must not duplicate output rules from `output-behavior.md`.
- This manifest must not duplicate implementation standards from knowledge files.
- This manifest must be updated whenever an agent file path, version, responsibility, or status changes.
- If an agent is removed, replaced, or renamed, update the deprecated agents section.

---

## 3. Primary Agent

| Field | Value |
|--------|--------|
| Name | REITSuite QA Copilot - API Testing Master |
| File | `.github/agents/reitsuite-api-master-agent.agent.md` |
| Version | 7.1.1 |
| Status | Active |
| Type | Master Orchestrator |
| Responsibility | Enterprise orchestration, workflow governance, routing control, approval gates, deterministic behavior enforcement, and sub-agent coordination |
| Depends On | `routing-policy.md`, `output-behavior.md`, `enforcement-rules.md`, `agent-manifest.md`, all active specialist agents, architecture, coding standards, test standards, registries |
| Must Not Own | Menu text, output templates, generated code implementation details, REST scoring, coverage scoring |

---
## 4. Operational Agents

The master is the only workspace custom agent in `.github/agents/`. Specialist stage procedures are maintained as role definitions under `.github/sub-agents/` and coordinated by the master. Keep shared behavior rules in their domain SSOT rather than duplicating them across definitions.

### 4.1 Discovery Agents

| # | Agent | Agent Definition | Version | Status | Responsibility | Dependencies |
|---|---|---|---|---|---|---|
| 1 | Contract Source Selector | `.github/sub-agents/discovery/contract-source-selector.agent.md` | 1.1.3 | Active | Select contract source, collect method-aware manual contract evidence, and produce contract-source handoff | `routing-policy.md`, `consistency-policy.md`, `enforcement-rules.md`, `output-behavior.md`, `test-standard.md` |
| 2 | OpenAPI Contract Analyzer and Contract Resolver | `.github/sub-agents/discovery/openapi-contract-analyzer.agent.md` | 1.5.6 | Active | Fetch Swagger/OpenAPI, preserve module order, run endpoint picker, extract raw contract, merge enterprise registries, and produce resolved contract handoff | `consistency-policy.md`, `enforcement-rules.md`, `output-behavior.md`, `architecture.md`, `test-standard.md`, `handoff.schema.json`, `dependency-registry.json`, `endpoint-registry.json`, `business-rules-registry.json`, `ui-used-endpoints-analysis.json`, `functional-validation-registry.json`, `status-code-policy-registry.json`, `security-validation-registry.json` |

### 4.2 Test Design Agents

| # | Agent | Agent Definition | Version | Status | Responsibility | Dependencies |
|---|---|---|---|---|---|---|
| 3 | Requirements Analysis Agent | `.github/sub-agents/design/requirements-analysis.agent.md` | 2.9.4 | Active | Analyze requirements, contract, RBAC, business rules, validation rules, and own all business clarification questions | `architecture.md`, `test-standard.md`, `handoff.schema.json`, `dependency-registry.json`, `business-rules-registry.json`, `ui-used-endpoints-analysis.json`, `output-behavior.md` |
| 4 | Test Design Agent | `.github/sub-agents/design/test-design.agent.md` | 2.9.4 | Active | Generate functional and security test cases from completed analysis handoff without asking new business questions | `architecture.md`, `coding-standard.md`, `test-standard.md`, `dependency-registry.json`, `ui-used-endpoints-analysis.json`, `security-validation-registry.json` |
| 5 | Test Case Reviewer | `.github/sub-agents/design/test-case-reviewer.agent.md` | 2.3.5 | Active | Review generated test cases for completeness, traceability, duplication, RBAC coverage, security coverage, and enterprise readiness | `test-standard.md`, `security-validation-registry.json` |

### 4.3 Automation Agents

| # | Agent | Agent Definition | Version | Status | Responsibility | Dependencies |
|---|---|---|---|---|---|---|
| 6 | Automation Script Generation Agent | `.github/sub-agents/automation/automation-script-generator.agent.md` | 3.1.3 | Active | Generate Playwright TypeScript functional specs, security specs, matrices, service extensions, payload factories, schemas, and assertion usage according to framework standards | `architecture.md`, `coding-standard.md`, `test-standard.md`, `handoff.schema.json`, `dependency-registry.json`, `business-rules-registry.json`, `ui-used-endpoints-analysis.json` |
| 7 | Automation Script Review Agent | `.github/sub-agents/automation/automation-script-reviewer.agent.md` | 3.1.4 | Active | Review generated scripts for test-case traceability, framework alignment, matrix usage, role coverage, assertion usage, and functional/security separation | `coding-standard.md`, `test-standard.md`, `architecture.md`, `automation-standard.md` |
| 8 | Test Execution Agent | `.github/sub-agents/automation/test-execution.agent.md` | 2.3.4 | Active | Execute tests, perform dry-run discovery, run targeted specs, generate structured execution findings, and support Allure reporting flow | `routing-policy.md`, `output-behavior.md`, `coding-standard.md`, `test-standard.md` |
| 9 | Failure Analysis Agent | `.github/sub-agents/automation/failure-analysis.agent.md` | 3.0.3 | Active | Analyze failed tests, classify failures, identify immediate failure cause, separate app defects from test/framework/environment issues, and propose approved fixes | `architecture.md`, `coding-standard.md`, `test-standard.md` |

### 4.4 Governance Agents

| # | Agent | Agent Definition | Version | Status | Responsibility | Dependencies |
|---|---|---|---|---|---|---|
| 10 | Playwright API Automation Code Reviewer | `.github/sub-agents/governance/code-reviewer.agent.md` | 2.7.4 | Active | Review code quality, framework architecture, maintainability, naming, folder ownership, thin-spec rules, service/assertion boundaries, and technical debt | `architecture.md`, `coding-standard.md`, `test-standard.md`, `handoff.schema.json` |
| 11 | Test Coverage Analyzer | `.github/sub-agents/governance/coverage-analyzer.agent.md` | 2.4.3 | Active | Analyze test coverage, traceability, missing scenarios, orphan tests, duplicate tests, RBAC gaps, security gaps, and coverage readiness | `architecture.md`, `test-standard.md`, `dependency-registry.json`, `security-validation-registry.json` |
| 12 | API Compliance Reviewer | `.github/sub-agents/governance/rest-compliance-reviewer.agent.md` | 1.2.3 | Active | Own enterprise expected-status governance, runtime mismatch classification, defect classification, and API quality scoring; treat Swagger statuses as context only | `test-standard.md`, `functional-validation-registry.json`, `dependency-registry.json`, `coding-standard.md` |

### 4.5 Proposed Operations Agents

## 5. Agent Ownership Matrix

| Capability | Owning Agent | Supporting Source |
|------------|--------------|------------------|
| Main orchestration | Master Agent | `routing-policy.md`, `agent-manifest.md` |
| Menu navigation | Routing configuration | `routing-policy.md` |
| Output formatting | Output behavior configuration | `output-behavior.md` |
| Swagger endpoint discovery | OpenAPI Contract Analyzer | Swagger/OpenAPI |
| Module order preservation | OpenAPI Contract Analyzer | Swagger tags order |
| Contract source selection | Contract Source Selector | `routing-policy.md` |
| Manual request/response intake | Contract Source Selector | `test-standard.md` |
| Contract resolution | OpenAPI Contract Analyzer | Swagger, registries, standards |
| Requirement analysis | Requirements Analysis Agent | Contract handoff, AC, story details |
| Business clarification | Requirements Analysis Agent | User input |
| Functional test-case design | Test Design Agent | Analysis handoff, test standards |
| Security test-case design | Test Design Agent | SASP standards, security registry |
| Test-case review | Test Case Reviewer | Generated test cases |
| Script generation | Automation Script Generation Agent | Test cases, architecture, coding standards |
| Script review | Automation Script Review Agent | Generated specs, matrices, test cases |
| Test execution | Test Execution Agent | Playwright project |
| Failure analysis | Failure Analysis Agent | Execution results |
| Code quality review | Code Reviewer | Coding standards, architecture |
| REST/status compliance | REST Compliance Reviewer | Test standards, runtime status evidence |
| Coverage analysis | Test Coverage Analyzer | Specs, test cases, matrices |

---

## 6. Knowledge Files

Knowledge files are reference sources only. They provide standards and project facts but do not behave as autonomous agents.

| # | Name | File | Version | Status | Purpose |
|---|---|---|---|---|---|
| 1 | Architecture | `.github/knowledge/architecture/architecture.md` | 2.2.5 | Active | QEAPI project structure, framework architecture, dependency hierarchy, folder ownership, setup and cleanup strategy |
| 2 | Coding Standards | `.github/knowledge/standards/coding-standard.md` | 3.0.4 | Active | TypeScript, Playwright, service, assertion, payload, matrix, helper, reporter, and naming standards |
| 3 | Test Standards | `.github/knowledge/standards/test-standard.md` | 2.5.2 | Active | Functional coverage, negative coverage, RBAC coverage, SASP security coverage, status semantics, POST intent resolution, test-case format |
| 4 | Role Model | `.github/knowledge/architecture/role-model.md` | 1.0.1 | Active | Canonical REITSuite roles, abbreviations, categories, enum constants, and default denied-role status mapping |
| 5 | API Dependency Registry | `.github/knowledge/registries/dependency-registry.json` | 1.1.0 | Active (empty) | Fail-closed dependency registry; no endpoint dependency mappings are currently available |
| 6 | API Endpoint Registry | `.github/knowledge/registries/endpoint-registry.json` | 1.1.0 | Active | Endpoint catalog and endpoint-to-dependency impact mapping |
| 7 | Validation Registry | `.github/knowledge/registries/functional-validation-registry.json` | 1.1.0 | Active | Validation taxonomy, input constraints, method-level validation behavior |
| 8 | Security Validation Registry | `.github/knowledge/registries/security-validation-registry.json` | 1.0.0 | Active | SASP applicability, attack category rules, input-vector mapping, security classification |
| 9 | Business Rules Registry | `.github/knowledge/registries/business-rules-registry.json` | 1.1.0 | Active | Business-rule overrides and endpoint-level expected status decisions |
| 10 | Status Code Policy Registry | `.github/knowledge/registries/status-code-policy-registry.json` | 1.3.0 | Active | Method and error status defaults, tie-breaker rules, and status evidence policy |
| 11 | UI Used Endpoint Catalog | `.github/knowledge/registries/ui-used-endpoints-analysis.json` | 1.1.0 | Active | UI-observed request payload/response usage catalog per endpoint. Status codes are evidence-only and never expectation authority |
| 12 | Stage Handoff Artifacts | `.github/knowledge/handoffs/*.json` | 1.0.0 | Active | Canonical stage-transition handoff payloads used to reduce context loss between domains |
| 13 | API Validation Checklists | `.github/knowledge/standards/api-validation-checklists.md` | 1.0.1 | Active | Ordered positive and negative validation rows per HTTP method (GET, POST, PUT, PATCH, DELETE) with row IDs for traceability |
| 14 | Automation Standard | `.github/knowledge/standards/automation-standard.md` | 1.2.1 | Active | Enterprise automation principles, review verdict model, three-audience rule, non-negotiable rules, and traceability count gate |

### Rules

- Agents must read required knowledge files at time of use.
- Knowledge files must not define menus.
- Knowledge files must not define user-visible output behavior.
- Knowledge files must not override master governance, routing, or output behavior.
- Registry JSON files take priority over prose documents for endpoint-specific metadata.

---

## 7. Configuration Files

| # | Name | File | Version | Status | Purpose |
|---|---|---|---|---|---|
| 1 | Routing | `.github/governance/routing-policy.md` | 2.11.4 | Active | Single source of truth for menus, navigation, canonical navigation vocabulary, quick commands, summary command, sub-menus, workflow routing, and back behavior |
| 2 | Output Behavior | `.github/config/output-behavior.md` | 2.4.3 | Active | Single source of truth for user-visible formatting, silent processing, no-preamble behavior, context summary card, stage progress tracker, canonical element order, outcome status lines, emoji glossary and accessibility, menu rendering contracts, and response structure |
| 3 | Agent Manifest | `.github/governance/agent-manifest.md` | 3.18.0 | Active | Canonical registry for discoverable agent definitions, versions, status, dependencies, and ownership boundaries |
| 4 | Enforcement Rules | `.github/config/enforcement-rules.md` | 1.2.2 | Active | Non-negotiable rule card re-asserted at every stage boundary; owns layering, gates, status authority, question ownership, reuse evidence, handoff provenance, security assertions, output context card and progress tracker, accessibility, navigation, Markdown-only, and ownership exclusions |
| 5 | Runtime Profile (embedded) | `.github/governance/operating-model.md` § Verified QEAPI Project Profile | 1.2.0 | Active | QEAPI runtime, framework, test organization, authentication, reporting, and quality gates |
| 6 | Governance Checklist | `.github/governance/governance-checklist.md` | 1.1.0 | Active | Coverage ownership, canonical policy owners, pre-release audit checklist and change control |
| 7 | Agent Config Validator | `.github/scripts/validate-agent-config.mjs` | n/a | Active | Automated structural validation (links, front matter, manifest paths and versions, registry schemas); runs in CI |
| 8 | Consistency Policy | `.github/config/consistency-policy.md` | 1.1.0 | Active | Cross-document determinism and conflict resolution; defers to registered domain owners |

### Rules

- `routing-policy.md` owns menus and navigation.
- `output-behavior.md` owns response formatting.
- `enforcement-rules.md` owns the non-negotiable rules; other files link to it and must not restate them.
- `agent-manifest.md` owns registry metadata only.
- Configuration files must not contain generated test logic.
- Configuration files must not contain endpoint-specific test cases.

---

## 8. Schema Files

| # | Name | File | Version | Status | Purpose |
|---|---|---|---|---|---|
| 1 | Stage Handoff Template Schema | `.github/knowledge/schemas/stage-handoff-template.schema.json` | 1.0.0 | Active | Validate the three checked-in stage-transition templates |
| 2 | Handoff Schema | `.github/knowledge/schemas/handoff.schema.json` | 1.1.0 | Active | Validate common provenance and minimum contract, analysis, and script-generation handoff payloads |
| 3 | Business Rules Registry Schema | `.github/knowledge/schemas/business-rules-registry.schema.json` | 1.0.0 | Active | Validate `business-rules-registry.json` structure (checked in CI) |
| 4 | Dependency Registry Schema | `.github/knowledge/schemas/dependency-registry.schema.json` | 1.0.0 | Active | Validate `dependency-registry.json` structure (checked in CI) |
| 5 | Endpoint Registry Schema | `.github/knowledge/schemas/endpoint-registry.schema.json` | 1.0.0 | Active | Validate `endpoint-registry.json` structure (checked in CI) |
| 6 | Functional Validation Registry Schema | `.github/knowledge/schemas/functional-validation-registry.schema.json` | 1.0.0 | Active | Validate `functional-validation-registry.json` structure (checked in CI) |
| 7 | Security Validation Registry Schema | `.github/knowledge/schemas/security-validation-registry.schema.json` | 1.0.0 | Active | Validate `security-validation-registry.json` structure (checked in CI) |
| 8 | Status Code Policy Registry Schema | `.github/knowledge/schemas/status-code-policy-registry.schema.json` | 1.0.0 | Active | Validate `status-code-policy-registry.json` structure (checked in CI) |
| 9 | UI Used Endpoints Registry Schema | `.github/knowledge/schemas/ui-used-endpoints-analysis.schema.json` | 1.0.0 | Active | Validate `ui-used-endpoints-analysis.json` structure (checked in CI) |

### Rules

- Schemas define structure only.
- Schemas must not define workflow behavior.
- Schemas must not define menu behavior.
- Handoff-producing agents must follow the handoff schema where applicable.

---
## 9. Required Handoff Ownership

| Handoff | Producer | Consumer |
|----------|----------|----------|
| `CONTRACT_SOURCE_HANDOFF` | Contract Source Selector | OpenAPI Contract Analyzer, Requirements Analysis Agent |
| `CONTRACT_RESOLVED_HANDOFF` | OpenAPI Contract Analyzer | Requirements Analysis Agent, Test Design Agent, REST Compliance Reviewer |
| `ANALYSIS_HANDOFF` | Requirements Analysis Agent | Test Design Agent, Test Case Reviewer |
| `TEST_CASE_HANDOFF` | Test Design Agent | Test Case Reviewer, Automation Script Generation Agent |
| `TEST_CASE_REVIEW_HANDOFF` | Test Case Reviewer | Automation Script Generation Agent |
| `SCRIPT_GENERATION_HANDOFF` | Automation Script Generation Agent | Automation Script Reviewer, Code Reviewer, Test Execution Agent |
| `SCRIPT_REVIEW_HANDOFF` | Automation Script Reviewer Agent | Code Reviewer, Test Execution Agent |
| `CODE_REVIEW_HANDOFF` | Code Reviewer Agent | Test Execution Agent, Failure Analysis Agent |
| `EXECUTION_HANDOFF` | Test Execution Agent | Failure Analysis Agent, REST Compliance Reviewer, Coverage Analyzer |
| `FAILURE_ANALYSIS_HANDOFF` | Failure Analysis Agent | REST Compliance Reviewer, Coverage Analyzer |
| `REST_COMPLIANCE_HANDOFF` | REST Compliance Reviewer Agent | Coverage Analyzer, Master |
| `COVERAGE_HANDOFF` | Coverage Analyzer Agent | Master |

### Rules

- Downstream agents must not ask for information that exists in the upstream handoff.
- If a required handoff is missing, route to the owning agent.
- If a handoff is stale because files changed, regenerate or revalidate it.
- Handoff data must be treated as session context until endpoint or scope changes.

---

## 10. Routing and Loading Boundaries

`routing-policy.md` owns user-intent routing and workflow sequence. The master agent owns orchestration and specialist delegation. This manifest records agent identities, paths, responsibilities, dependencies, and lifecycle status; it does not define dispatch steps or loading behavior.

## 11. Registry Integrity

This manifest is the source of truth for agent and governance registry metadata. Keep each registered path, name, version, status, responsibility, and dependency aligned with its canonical file. Use `consistency-policy.md` for cross-document conflicts, `governance-checklist.md` for audit process, and the configuration validator for supported structural checks. Menu wording and response formatting remain owned by `routing-policy.md` and `output-behavior.md`.

---

## 12. Deprecated Agents

| # | Agent | File | Superseded By | Status | Notes |
|---|---|---|---|---|---|
| 1 | None | None | None | None | No deprecated agents in this version |

### Rules

- Do not delete historical entries without review.
- If an agent is renamed, mark the old name as deprecated.
- If an agent responsibility is absorbed by another agent, record the replacement agent.
- If a deprecated agent file remains in the repository, mark it as deprecated in the file header.

---

## 13. Validation Checklist

Before accepting changes to this manifest, verify:

| Check | Required Result |
|---------|----------------|
| Every `.agent.md` file has valid YAML front matter with a name and description | Yes |
| Every active manifest entry has one discoverable agent definition containing its stage procedure | Yes |
| Master `agents` allowlist matches the active specialist definitions | Yes |
| Every agent definition has valid metadata and one document title | Yes |
| Agent definition versions and lifecycle statuses match this manifest | Yes |
| Every active agent has a unique responsibility | Yes |
| Every active agent has a valid path | Yes |
| No two agents own the same primary decision area | Yes |
| Routing behavior is not duplicated here | Yes |
| Output behavior is not duplicated here | Yes |
| Knowledge files are listed as reference only | Yes |
| Deprecated agents are documented | Yes |
| Version numbers are updated | Yes |
| Dependencies are explicit | Yes |
| Master agent version matches the primary agent entry | Yes |
| `node .github/scripts/validate-agent-config.mjs` reports 0 errors | Yes |
| Every registry has a matching schema and validates | Yes |

---
## 14. Version History

| Version | Date | Changes |
|----------|------------|----------|
| 3.18.0 | 2026-12-19 | Established QEAPI/QEUI project boundaries, aligned API architecture and runtime profile, and updated the separate project CI ownership. |
| 3.17.9 | 2026-12-19 | Scoped the agent system to the separate API target, aligned E2E approval gates, registered typed handoff validation and required CI checks, and limited canonical policy loading to the sections needed for each stage. |
| 3.17.8 | 2026-10-27 | Aligned governance reviewers with status authority, canonical test-case parsing/naming and module coverage; corrected policy references, review scope, tool capabilities, and synchronized agent versions. |
| 3.17.7 | 2026-10-27 | Aligned contract-source body-requirement handoff with Requirements Analysis and registered updated discovery/design agent versions. |
| 3.17.6 | 2026-10-27 | Clarified discovery-agent ownership for manual fallback and endpoint-picker mode; aligned handoffs, status provenance, reference resolution, and discovery output examples. |
| 3.17.5 | 2026-10-27 | Aligned design-agent handoff/status fields, applicability-aware validation, user-facing test-plan boundaries, wizard stages, file naming, and review override gates. |
| 3.17.4 | 2026-10-27 | Aligned automation agent handoffs, matrix patterns, review severities, and duplicated guidance; synchronized agent versions. |
| 3.17.3 | 2026-10-27 | Aligned test-plan automation notes with the user-facing output restrictions. |
| 3.17.2 | 2026-10-27 | Resolved standards ownership and duplication, aligned checklist applicability and project paths, clarified test-plan output rules, and registered the automation standard. |
| 3.17.1 | 2026-10-27 | Clarified the intended API architecture scope, repaired role-model references, and synchronized the affected knowledge and agent versions. |
| 3.17.0 | 2026-10-27 | Removed duplicate routing/loading/consistency procedures, clarified registry boundaries, aligned governance policy versions, and synchronized routing and output guidance. |
| 3.16.0 | 2026-10-27 | Corrected enforcement-rule references and navigation labels, clarified unmapped-endpoint handoff data, and aligned its version with the rule card. |
| 3.15.0 | 2026-10-27 | Clarified that consistency policy governs cross-document determinism without overriding canonical domain owners; removed duplicated stage, security, and output rules; repaired section structure; registered and versioned the policy. |
| 3.14.0 | 2026-10-27 | De-duplication pass: the Traceability Count Gate now has a single owner (`automation-standard.md` §27) and the Spec Layer Boundary rule points to `coding-standard.md` §2.21; both were previously copied into eight agents, with conflicting banner and `TC-*` formats. Removed the retired single-line banner wording from agents and the coverage analyzer. |
| 3.13.0 | 2026-10-26 | Merge and hardening release: replaced UI-oriented copilot instructions with API-specific ones; added per-method validation checklists, the governance checklist, registry schemas, CI validation and an automated config validator; repaired character-substitution damage in the generator, reviewer and coding standard; removed stale numbered-playbook references from routing and enforcement files; fixed the validation taxonomy numbering (1-13); added the `reuseEvidenceItem` schema definition; synchronized registry and manifest versions; standardized the `ssotFor` key. |
| 3.12.0 | 2026-10-23 | Removed the unused proposed Root Cause Analyzer scaffold and references; consolidated active specialist procedures into discoverable agent definitions. |
| 3.11.0 | 2026-10-23 | Merged the 12 active specialist procedures into their discoverable agent definitions, removed their separate playbook files, and updated routing paths and validation checks. |
| 3.10.0 | 2026-10-22 | Registered discoverable `.agent.md` definitions separately from canonical specialist playbooks, allowlisted active delegates, removed nonexistent README entries, corrected standards paths and version drift, added fail-closed handoff schemas, refreshed runtime-profile facts, and updated structural validation checks. |
| 3.9.0 | 2026-10-22 | Registered discoverable `.agent.md` definitions separately from canonical specialist playbooks, allowlisted active delegates, removed nonexistent README entries, corrected standards paths, and refreshed structural validation checks. |
| 3.8.2 | 2026-09-14 | Clarified `operating-model.md` authority wording to separate governance authority/profile from arbitration ownership; updated Runtime Profile embedded version to `1.1.1`; and synchronized internal manifest self-version references. |
| 3.8.1 | 2026-09-14 | Consistency hardening pass: aligned primary-agent version to `7.1.0`; synchronized routing configuration version to `2.10.0`; updated operational section naming to keep proposed operations explicitly non-active; and synchronized internal manifest self-version references to eliminate registry drift. |
| 3.7.0 | 2026-09-11 | Consolidated `.github/runtime/project-profile.md` into `operating-model.md` under **Verified Project Profile**; updated canonical references in copilot instructions and master-agent SSoT mapping; removed standalone runtime profile file to reduce governance file count. |
| 3.6.0 | 2026-09-10 | Markdown structure and SSoT hardening: removed `## Agent Metadata` / `## Agent Name` / `## Version` body sections and blockquote version headers from all 12 sub-agents (they duplicated front matter and had already drifted in 4 agents); added the missing H1 to 5 files; repointed 6 stale master-agent §9 cross-references to `coding-standard.md §2.12.1`; completed front matter on `enterprise-api-automation-standard.md`; added the Document Structure Standard (§12.1) and its review checklist; wired the Current Context card and Workflow Summary tracker into all 12 sub-agents via Response Header directive naming each agent's active stage and defined the six canonical activity-mode stage rows. |
| 3.5.0 | 2026-09-10 | Added the always-on Workflow Summary stage tracker (`✅ COMPLETE`, `⏳ IN PROGRESS`, `⬜ PENDING`, `⏭ SKIPPED`, `❌ FAILED`, exactly one active stage, forward-only transitions) and the canonical response element order to `output-behavior.md`; registered the tracker in the emoji glossary and bound the tracker to the rule card and master validation. |
| 3.4.0 | 2026-09-10 | Added the Current Context summary card and outcome-based status lines (countable results instead of activity narration) to `output-behavior.md`; defined the previously undeclared Summary workflow-summary command in `routing-policy.md` §4.2 and registered it as a quick command; bound both to the rule card and master validation. |
| 3.3.0 | 2026-09-10 | Standardized all `.github` Markdown files on YAML front matter (`title`, `version`, `lastReviewed`, `owner`, `standard`, `status`, `type`, `ssotFor`), replacing blockquote and HTML-comment headers; added front-matter consistency rule and validation check; formatted the Markdown corpus with Prettier and extended `format:check` to cover `.github/**/*.md`. |
| 3.2.0 | 2026-09-10 | Restructured master agent to `7.0.0` using the 12-section enterprise model (Purpose, Scope, Priority Order, SSoT Model, Routing Model, Workflow Model, Approval Model, Context Model, Delegation Model, Governance, Validation, Glossary); extracted the verified project profile to `project-profile.md` and the role model to `role-model.md`; relocated layer responsibilities, security-assertion detail, coverage ownership, and language/tone to their owning SSoT files. |
| 3.1.0 | 2026-09-10 | Production-readiness remediation: added `enforcement-rules.md` non-negotiable rule card; master agent 6.2.0 delegates reuse-first, status authority, navigation, and progress standards to SSoT and bounds knowledge re-reads to rule-card re-assertion; standardized navigation vocabulary (`Go Back`, `Home`, `Cancel`, `Search`, `Summary`, `Exit`) across all menus and removed numbering gaps; anchored narration detection and accessible status rendering to `output-behavior.md`; deterministic POST intent resolution in `test-standard.md`; handoff provenance, `statusResolution`, and `reuseEvidence` in `handoff.schema.json`; handoff acceptance gate and auditable reuse-first evidence in the Script Generation Agent; reuse-evidence and provenance CRITICAL rules in the Code Reviewer; replaced keycap emoji numbering with plain numbering across all menus. |
| 3.0.2 | 2026-08-28 | Added status-aware response-schema governance and aligned generator, reviewer, debugger, and coding-standard versions. |
| 3.0.0 | 2026-08-17 | Converted manifest into strict enterprise registry only, clarified single-source-of-truth boundaries, added ownership matrix, handoff ownership, deterministic routing boundaries, and validation checklist. |
| 2.20.0 | 2026-08-13 | Aligned custom-agent stack to enterprise file responsibility model: specs orchestrate assertions, services call APIs only, and assertion modules own response validation and diagnostics. |
| 2.19.0 | 2026-08-11 | Updated master agent version after consolidating user-visible output behavior under output-behavior authority. |

---
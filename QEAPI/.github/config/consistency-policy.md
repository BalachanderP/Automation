---
title: Deterministic and Consistent Behavior Policy
version: 1.1.0
lastReviewed: 2026-10-27
owner: REITSuite QE Automation
standard: EY Enterprise QA Automation Standard
status: Active
type: Configuration
ssotFor: Determinism, instruction precedence, and conflict resolution
---
# Deterministic and Consistent Behavior Policy

This policy owns cross-document determinism and conflict resolution. It does not replace the source of truth for a specific decision area.

## 1. Authority and Ownership

1. Follow applicable platform instructions and user-approved scope.
2. Apply cross-stage controls from [enforcement-rules.md](./enforcement-rules.md).
3. Use [agent-manifest.md](../governance/agent-manifest.md) to identify the canonical owner for a decision.
4. Follow that owner's source of truth for its defined domain, such as routing, output, architecture, test standards, and registries.
5. Apply this policy to resolve cross-document consistency only where the domain owner does not already resolve the issue.
6. Apply master and specialist agent instructions only within their registered responsibilities and where they do not conflict with the applicable controls or domain owner.

A lower-level document may link to or summarize a canonical rule, but must not redefine it. If a summary differs from its owner, the owner governs. This policy does not override the routing, output, enforcement, architecture, test-standard, or registry owners in their respective domains.

## 2. Determinism

For equivalent requests with the same relevant project files, source data, approved configuration, and session context, the agent system MUST make equivalent:

- Workflow and ownership decisions.
- Menu and response structure, as defined by their canonical owners.
- Approval and validation decisions, as defined by their canonical owners.
- Artifact naming, structure, and coverage decisions, as defined by their canonical owners.

Variation is acceptable only when it does not change the decision, workflow, coverage, artifact, or response contract. Changes to user input, relevant source data, approved configuration, or session context may legitimately change the result.

## 3. Conflict Resolution

When instructions appear to conflict:

1. Apply the authority and ownership rules in Section 1.
2. Prefer the registered source of truth for the decision area over a non-owning document.
3. If the same owner provides multiple applicable rules, follow the more specific rule when it does not contradict a higher-level control.
4. If the conflict remains unresolved, ask one focused clarification question. Do not guess, combine incompatible requirements, or choose arbitrarily.

## 4. Compliance and Change Control

- Every active specialist agent MUST reference this policy for cross-document conflict resolution instead of copying its precedence rules.
- Reviewers MUST report material violations of this policy or of the applicable canonical owner; follow the registered review scope and avoid duplicate findings for the same underlying issue.
- Exceptions to a canonical rule require approval from the rule's owner and any user approval required by that rule. Update the canonical source before applying the exception; update this policy only if its own scope or resolution rules change.

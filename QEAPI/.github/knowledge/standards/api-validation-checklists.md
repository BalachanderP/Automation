---
title: API Validation Checklists (GET, POST, PUT, PATCH, DELETE)
version: 1.0.1
lastReviewed: 2026-10-27
owner: REITSuite QE Automation
standard: EY Enterprise QA Automation Standard
status: Active
type: Knowledge
ssotFor: Ordered positive and negative validation flows per HTTP method, with row IDs for traceability
---

# API Validation Checklists

This file owns the per-method validation rows. Every applicable row for the endpoint's HTTP method MUST be covered by a test case (design), an assertion (script), and a verdict line (review).

Statuses, layering, security routing and gates are owned elsewhere and are not restated here:

- Expected statuses and POST intent: [test-standard.md](./test-standard.md)
- Layers and security specs: [coding-standard.md](./coding-standard.md), [enforcement-rules.md](../../config/enforcement-rules.md)
- Assertion order and schema checks: [automation-standard.md](./automation-standard.md) §4.7
- SLA applicability: [automation-standard.md](./automation-standard.md) §4.9
- Role names and denied-role statuses: [role-model.md](../architecture/role-model.md)

## How rows are applied

| Rule | Behaviour |
| :--- | :--- |
| Exact status | Use the single status resolved by `test-standard.md` and the registered status authorities. Do not generate alternative-status arrays or infer an expected status from runtime evidence. |
| Schema | Zod schema through the assertion layer. `toMatchSchema` is not a Playwright matcher and is not used. |
| Response time | Conditional. Generate only when an SLA is defined (`automation-standard.md` §4.9). The SLA value comes from configuration, never a literal in a spec. A conditional timing row applies only when its SLA is defined. |
| Denied roles | Use the canonical role and denied-status mapping in `role-model.md`; keep authentication (`401`) separate from authorization (`403`). |
| Business validation | `422` where `test-standard.md` classifies the failure as business validation; `400` for malformed or missing input. |
| Conditional statuses | `406`, `413`, `415`, `429`, `409`, `412` are generated only when an authoritative status policy or business rule defines them; Swagger/OpenAPI status declarations alone do not set expected statuses. |
| Security rows | Listed for traceability. They live in `*.security.spec.ts` and route through `SecurityAssertions`, as defined by `coding-standard.md`. Inline `expect()` on status or body there is a CRITICAL finding. |
| One condition per test | Each negative test sends exactly one invalid condition. |
| Layer | Checks run in `assertions`; the spec calls them. The spec owns the flow order, the service owns the requests. |
| Row IDs | Findings, coverage reports and traceability use the IDs below (for example `PUT-P9`, `DEL-N5`). |

Columns: **Cat** is the canonical category in `test-standard.md` (Validation Taxonomy Authority). **Req** is `R` required, `C` conditional. Conditional rows appear in the flow maps for traceability but are executed only when their stated applicability condition holds; otherwise mark them Not Applicable.

## GET

### Positive

| ID | Check | Cat | Req |
| :--- | :--- | :-: | :-: |
| GET-P1 | Valid request for an existing resource, valid query parameters, valid authentication | 9 | R |
| GET-P2 | Status code | 10 | R |
| GET-P3 | Response time | 10 | C |
| GET-P4 | `content-type` is JSON | 11 | R |
| GET-P5 | Body not empty | 10 | R |
| GET-P6 | Schema validation | 10 | R |
| GET-P7 | Field values | 9 | R |
| GET-P8 | Data types | 5 | R |
| GET-P9 | Mandatory fields present and not null | 6 | R |
| GET-P10 | Business rule on returned data | 1 | C |
| GET-P11 | Query parameter effect (single, combined, none) | 9 | C |
| GET-P12 | Collection: pagination, sorting, filtering, item count, no duplicate records | 9 | C |

### Negative

| ID | Check | Cat | Req |
| :--- | :--- | :-: | :-: |
| GET-N1 | One invalid condition: invalid parameter `400`, bad or missing token `401`, denied role `403`/`401` (XT), not found `404`, unsupported format `406`, rate limit `429` | 2, 3, 4, 9 | R (`406`, `429` C) |
| GET-N2 | Status matches the resolved expectation; no `2xx`, no uncontrolled `500` | 10 | R |
| GET-N3 | Error response content type/schema when defined by the error contract | 10, 11 | C |
| GET-N4 | Error contract: stable `code` and `message` when defined | 10 | C |
| GET-N5 | Security: no unauthorized data, stack trace, secret, database detail or internal path | 12 | R (security suite) |
| GET-N6 | Repeat the request; status and error contract stay identical | 10 | C |
| GET-N7 | Error response time meets the configured SLA | 10 | C |

## POST

### Positive

| ID | Check | Cat | Req |
| :--- | :--- | :-: | :-: |
| POST-P1 | Valid request, all mandatory fields, valid authentication | 9 | R |
| POST-P2 | Status code (create `201`; action per POST intent) | 10 | R |
| POST-P3 | Response time | 10 | C |
| POST-P4 | Response `content-type` matches the contract when a response body is present | 11 | C |
| POST-P5 | Body presence matches the resolved operation contract | 10 | C |
| POST-P6 | Response schema validation when a response schema is defined | 10 | C |
| POST-P7 | Contract-required response fields are present and valid when a body is defined | 10 | C |
| POST-P8 | Returned business values match the request or resolved action outcome when represented in the response | 1, 9 | C |
| POST-P9 | Resource creation: response contains a valid generated identifier (CREATE intent only) | 9 | C |
| POST-P10 | Persistence: for a queryable CREATE operation, capture the ID, GET the resource, and verify persisted values | 9 | C |
| POST-P11 | `Location` identifies the created resource when the resolved status is `201` | 11 | C |

### Negative

| ID | Check | Cat | Req |
| :--- | :--- | :-: | :-: |
| POST-N1 | One invalid condition: missing field `400`, malformed JSON `400`, bad token `401`, denied role `403`/`401` (XT), duplicate `409`, too large `413`, content type `415`, rate limit `429` | 2, 3, 4, 6, 8 | R (`413`, `415`, `429` C) |
| POST-N2 | Status matches the resolved expectation; no `2xx`, no `500` for client errors | 10 | R |
| POST-N3 | Response time | 10 | C |
| POST-N4 | Error `content-type` matches the defined error contract | 11 | C |
| POST-N5 | Error body matches the defined error schema | 10 | C |
| POST-N6 | Error detail has stable code and useful message without stack-specific wording, when defined by the error contract | 10 | C |
| POST-N7 | Security: no stack trace, secret, database detail or internal path | 12 | R (security suite) |
| POST-N8 | No prohibited state change: capture relevant state, send the invalid POST, and verify no resource or side effect was created (when the operation can mutate state) | 9 | C |
| POST-N9 | Repeat the invalid request; status and error contract stay identical | 10 | C |

## PUT

### Positive

| ID | Check | Cat | Req |
| :--- | :--- | :-: | :-: |
| PUT-P1 | Create or provision a test-owned resource, GET it, then send a complete valid replacement with valid authentication | 9 | R |
| PUT-P2 | Status code (`200` with body, `204` without) | 10 | R |
| PUT-P3 | Response time | 10 | C |
| PUT-P4 | `content-type` JSON, only when a body exists | 11 | C |
| PUT-P5 | Body validation (`204` has an empty body) | 10 | R |
| PUT-P6 | Schema validation, only when a body exists | 10 | C |
| PUT-P7 | Updated data equals request (most important) | 9 | R |
| PUT-P8 | Immutable/server-managed fields remain contract-compliant; omitted mutable fields follow documented PUT replacement semantics | 9 | C |
| PUT-P9 | GET after PUT returns the updated values | 9 | R |
| PUT-P10 | Idempotency: repeat the same PUT; final state unchanged | 9 | R |

### Negative

| ID | Check | Cat | Req |
| :--- | :--- | :-: | :-: |
| PUT-N1 | Capture current resource, then one invalid condition: bad field `400`, bad token `401`, denied role `403`/`401` (XT), not found `404`, conflict `409`/`412`, content type `415`, rate limit `429` | 2, 3, 4, 6, 8, 9 | R (`412`, `415`, `429` C) |
| PUT-N2 | Status matches the resolved expectation; no `2xx`, no uncontrolled `500` | 10 | R |
| PUT-N3 | Error content type and body conform to the defined error contract, including stable code/message | 10, 11 | C |
| PUT-N4 | Security: no stack trace, secret, database detail or internal path | 12 | R (security suite) |
| PUT-N5 | No partial update: GET before, invalid PUT, GET after, every stored value unchanged | 9 | R |
| PUT-N6 | Error response time meets the configured SLA | 10 | C |

## PATCH

### Positive

| ID | Check | Cat | Req |
| :--- | :--- | :-: | :-: |
| PATCH-P1 | Create or provision a test-owned resource, GET it, then send only the fields that change | 9 | R |
| PATCH-P2 | Status code (`200` with body, `204` without) | 10 | R |
| PATCH-P3 | Response time | 10 | C |
| PATCH-P4 | `content-type` JSON, only when a body exists | 11 | C |
| PATCH-P5 | Body validation | 10 | R |
| PATCH-P6 | Schema validation | 10 | C |
| PATCH-P7 | Updated fields equal request (most important) | 9 | R |
| PATCH-P8 | Unchanged fields stay equal to the pre-patch values (critical for PATCH) | 9 | R |
| PATCH-P9 | GET after PATCH confirms persistence | 9 | R |
| PATCH-P10 | Repeat an idempotent field replacement; final state correct | 9 | C |

### Negative

| ID | Check | Cat | Req |
| :--- | :--- | :-: | :-: |
| PATCH-N1 | Capture current resource, then one invalid condition: invalid or immutable field `400`, malformed patch `400`, bad token `401`, denied role `403`/`401` (XT), not found `404`, conflict `409`/`412`, content type `415`, rate limit `429` | 2, 3, 4, 6, 8, 9 | R (`412`, `415`, `429` C) |
| PATCH-N2 | Status matches the resolved expectation; no `2xx`, no uncontrolled `500` | 10 | R |
| PATCH-N3 | Error content type and body conform to the defined error contract, including stable code/message | 10, 11 | C |
| PATCH-N4 | Security: no stack trace, secret, database detail or internal path | 12 | R (security suite) |
| PATCH-N5 | No partial update: GET before, invalid PATCH, GET after, every stored value unchanged | 9 | R |
| PATCH-N6 | Error response time meets the configured SLA | 10 | C |

## DELETE

### Positive

| ID | Check | Cat | Req |
| :--- | :--- | :-: | :-: |
| DEL-P1 | Create or provision a test-owned deletable resource and GET it to confirm it exists | 9 | R |
| DEL-P2 | Status code (`204` default, `200` with body) | 10 | R |
| DEL-P3 | Response time | 10 | C |
| DEL-P4 | `content-type` JSON, only when a body exists (`204` has none) | 11 | C |
| DEL-P5 | Body validation (`204` empty; `200` matches contract) | 10 | R |
| DEL-P6 | Resource deletion verification on the exact deleted ID | 9 | R |
| DEL-P7 | GET after DELETE returns `404` (create, GET, DELETE, GET) | 9 | R |
| DEL-P8 | Side effects follow the documented cascade, soft-delete, audit and event rules | 1 | C |

### Negative

| ID | Check | Cat | Req |
| :--- | :--- | :-: | :-: |
| DEL-N1 | One invalid condition: invalid ID `400`, bad token `401`, denied role `403`/`401` (XT), not found `404`, locked or dependent resource `409`, version conflict `409`/`412`, rate limit `429` | 2, 3, 4, 8, 9 | R (`412`, `429` C) |
| DEL-N2 | Status matches the resolved expectation; no `2xx`, no uncontrolled `500` | 10 | R |
| DEL-N3 | Error contract: stable code and message when defined | 10 | C |
| DEL-N4 | Security: no stack trace, secret, database detail, internal path or unauthorized resource information | 12 | R (security suite) |
| DEL-N5 | No deletion: GET before, invalid DELETE, GET after, resource and related data unchanged | 9 | R |
| DEL-N6 | Repeat the invalid request; status and error contract stay identical | 10 | C |
| DEL-N7 | Error response time meets the configured SLA | 10 | C |

## Script flow contract (MANDATORY for every generated test)

Follow the test-step sequencing rules in [automation-standard.md](./automation-standard.md) §5.1. The maps below assign this file's row IDs to those stages; they do not define a separate test lifecycle or cleanup policy.

For traceability, the method maps use: **Pre-condition -> Action -> Response Validation -> Business Validation -> Data Integrity Validation -> Cleanup**. Add only applicable conditional row IDs to step titles.

Flow rules:

1. The Action stage identifies the single operation under test; setup and read-back requests belong to their corresponding stages.
2. Response Validation uses the canonical order in `automation-standard.md` §4.7. Business validation does not precede schema validation.
3. Read-back checks compare against the captured precondition/request state and use the authorized verification role from the endpoint's test design.
4. Negative tests exercise one invalid condition and verify non-mutation when applicable.
5. Security rows are covered in `*.security.spec.ts` through `SecurityAssertions`, not asserted in functional specs.
6. Create test-owned data or use an explicitly isolated/resettable fixture. Never mutate or delete shared pre-existing data. Follow cleanup implementation requirements in `coding-standard.md` §2.11.
7. Step titles follow `Step X: <Action> <Purpose> [ROW-IDS]`, for example `Step 3: Verify the create response status, headers and schema [POST-P2, POST-P4, POST-P6]`.

### Positive flow per method

| Stage | GET | POST | PUT | PATCH | DELETE |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Pre-condition | P1 | P1 | P1 (test-owned resource; GET before and keep `beforeUpdate`) | P1 (test-owned resource; GET before and keep `beforeUpdate`) | P1 (create test-owned resource, GET to confirm) |
| Action | one GET | one POST | one PUT | one PATCH | one DELETE |
| Response Validation | P2, P3 (C), P4, P5, P6, P8, P9 | P2, P3 (C), P4-P7 (C), P11 (C) | P2, P3 (C), P4 (C), P5, P6 (C) | P2, P3 (C), P4 (C), P5, P6 (C) | P2, P3 (C), P4 (C), P5 |
| Business Validation | P7, P10 (C), P11 (C) | P8 (C) | P7 | P7 | P6 |
| Data Integrity Validation | P12 (C) | P9-P10 (C; CREATE only) | P8 (C), P9-P10 | P8-P10 | P7-P8 |
| Cleanup | created/isolated test data only | delete created resource if applicable | delete test-owned resource or reset approved fixture | delete test-owned resource or reset approved fixture | remove only test-created dependencies |

### Negative flow per method

| Stage | GET | POST | PUT | PATCH | DELETE |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Pre-condition | pick one condition (N1) | capture relevant state, pick one condition (N1) | GET test-owned resource before, pick one condition (N1) | GET test-owned resource before, pick one condition (N1) | use test-owned resource when required, pick one condition (N1) |
| Action | one invalid GET | one invalid POST | one invalid PUT | one invalid PATCH | one invalid DELETE |
| Response Validation | N2, N3 (C), N4 (C), N7 (C) | N2, N3 (C), N4-N6 (C) | N2, N3 (C), N6 (C) | N2, N3 (C), N6 (C) | N2, N3 (C), N7 (C) |
| Business Validation | skipped | skipped | skipped | skipped | skipped |
| Data Integrity Validation | none | N8 (C; state-changing operations) | N5 | N5 | N5 |
| Repeatability | N6 | N9 | not applicable | not applicable | N6 |
| Cleanup | none | none, or remove test-created stray data | delete test-owned resource or reset approved fixture | delete test-owned resource or reset approved fixture | none |
| Security (separate suite) | N5 | N7 | N4 | N4 | N4 |

## Agent responsibilities

| Stage | Agent | Obligation |
| :--- | :--- | :--- |
| Requirements | `requirements-analysis.agent.md` | Mark each row `Required`, `Conditional` or `Not Applicable` for the endpoint and method, with evidence. |
| Design | `test-design.agent.md` | Every Required row and every applicable Conditional row maps to a test case. Record the row IDs on the case. |
| Case review | `test-case-reviewer.agent.md` | Report any applicable row with no mapped case. |
| Generation | `automation-script-generator.agent.md` | Every mapped case has an assertion for each row ID, in the assertions layer, in the documented order. |
| Script review | `automation-script-reviewer.agent.md` | Report any row ID without an assertion or with the wrong layer. |
| Coverage | `coverage-analyzer.agent.md` | Report coverage per method as rows covered over rows applicable. |

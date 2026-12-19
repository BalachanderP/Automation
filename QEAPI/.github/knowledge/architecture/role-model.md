---
title: REITSuite Role Model
version: 1.0.1
lastReviewed: 2026-10-27
owner: REITSuite QE Automation
standard: EY Enterprise QA Automation Standard
status: Active
type: Knowledge
ssotFor: REITSuite roles, abbreviations, categories, denied-role status mapping
---

# REITSuite Role Model

| Role | Abbreviation | Category | Enum constant |
| :--- | :--- | :--- | :--- |
| System Administrator | SA | Internal | `UserRoles.SYSTEM_ADMIN` |
| Engagement Administrator | EA | Internal | `UserRoles.ENGAGEMENT_ADMIN` |
| Engagement User | EU | Internal | `UserRoles.ENGAGEMENT_USER` |
| External Checklist User | XR | External | `UserRoles.EXTERNAL_CHECKLIST_USER` |
| External Temp User | XT | External | `UserRoles.EXTERNAL_TEMP_USER` |

## Denied-Role Status Mapping

This is the default mapping. Apply an override only when required by the documented status authority order: Enterprise QA Standard, Business Rules Registry, then Status Code Policy Registry. Swagger/OpenAPI status codes alone do not override the expected status.

| Denial case | Expected status |
| :--- | :--- |
| Authenticated denied internal/external role (SA, EA, EU, XR) | `403 Forbidden` |
| External Temp User (XT) denial | `401 Unauthorized` |

Authentication failures (`401`) and authorization failures (`403`) are distinct classes and must never be merged in a matrix, test case, or assertion.

## Boundaries

- Matrix keys, enum usage, and role name formatting in generated code are owned by [`coding-standard.md`](../standards/coding-standard.md).
- XT functional-spec isolation rules are owned by [`coding-standard.md`](../standards/coding-standard.md) §2.10-A.
- Per-endpoint role coverage and status expectations are owned by [`test-standard.md`](../standards/test-standard.md) and its referenced status authorities.

This file owns only the canonical role list, abbreviations, categories, and the default denied-role status mapping. Do not restate it elsewhere.
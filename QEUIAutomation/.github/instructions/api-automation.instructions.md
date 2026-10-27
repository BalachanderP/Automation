---
name: API Automation Instructions
description: "Use when creating or editing Playwright TypeScript API tests, services, payload factories, assertions, schemas, matrices or helpers in this repository."
applyTo: "tests/**/*-api/**/*.ts,src/api-services/**/*.ts,src/assertions/**/*.ts,src/config/**/*.ts,src/constants/**/*.ts,src/fixtures/**/*.ts,src/framework/**/*.ts,src/helpers/**/*.ts,src/payload/**/*.ts,src/test-matrices/**/*.ts,src/utils/**/*.ts"
---
# API automation conventions

Detailed rules are owned by the standards files. This file only lists the conventions every edit must respect.

- Keep test code readable, deterministic, and explicit.
- Follow Reuse > Extend > Create. Search existing services, payload factories, assertions, enums and helpers first.
- Use the Playwright `test`/`expect` patterns and the project's service fixtures. Do not instantiate `ApiHelper` or build `Authorization` headers inside specs.
- Do not hardcode credentials, URLs, or environment-specific values. Read configuration through the existing `loadEnvFile()` and `getEnvValue()` utilities.
- Use `HttpStatus.*` constants. Numeric status literals are not allowed in specs.
- Keep test names descriptive and aligned with the endpoint behaviour being validated.
- Layering, naming, security-spec and status rules: see [coding-standard.md](../knowledge/standards/coding-standard.md), [test-standard.md](../knowledge/standards/test-standard.md) and [enforcement-rules.md](../config/enforcement-rules.md).

---
name: Playwright Automation Instructions
description: "Use only for the existing Playwright UI page objects and UI test spec; API code follows API Automation Instructions."
applyTo: "src/page/**/*.ts,tests/LoginTest.spec.ts"
---
# Automation Instructions

- Use the existing Playwright `page` fixture and UI patterns for the login spec.
- Keep page objects focused on UI interaction; reuse existing locators and helpers before adding abstractions.
- Prefer stable, user-facing locators and avoid timing-based waits.

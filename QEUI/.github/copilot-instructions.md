# QEUI project instructions

This project owns browser-based UI automation only. Keep UI page objects, browser fixtures, UI test data, and UI specs in this project.

- Use Playwright Test with TypeScript.
- Keep locators and browser interactions in page objects or shared UI helpers; keep test intent and assertions in specs.
- Do not add API-only services, API matrices, or API specs here. Those belong in the sibling `QEAPI` project.
- Keep credentials in environment variables or ignored local environment files. Never commit secrets.
- Run `npm run typecheck` and the relevant Playwright test before completing a change.

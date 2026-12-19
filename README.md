# Playwright Automation

This repository contains two independent Playwright projects:

| Project | Purpose | Working directory |
|---|---|---|
| QEAPI | API automation with Playwright `APIRequestContext` | `QEAPI/` |
| QEUI | Browser-based UI automation with Playwright pages and page objects | `QEUI/` |

Each project has its own `package.json`, lockfile, TypeScript configuration, Playwright configuration, environment setup, and CI workflow. Run `npm ci` and project commands from the corresponding directory.

Do not import source files across the two projects. Share behavior through an explicitly versioned package if cross-project reuse becomes necessary.

## GitHub Actions reports

The QEAPI and QEUI workflows run on pushes that change their project or workflow files, on pull requests targeting `main` or `master`, and when manually dispatched. QEUI also runs on its scheduled trigger. Each run adds the test outcome and an Allure report artifact link to its Actions summary; QEUI also publishes its report to GitHub Pages when Pages is configured. API and UI credentials and test data must be configured as GitHub Actions secrets or variables before their live tests can pass.

See [QEAPI/README.md](./QEAPI/README.md) and [QEUI/README.md](./QEUI/README.md) for setup and test commands.

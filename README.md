# Playwright Automation

This repository contains two independent Playwright projects:

| Project | Purpose | Working directory |
|---|---|---|
| QEAPI | API automation with Playwright `APIRequestContext` | `QEAPI/` |
| QEUI | Browser-based UI automation with Playwright pages and page objects | `QEUI/` |

Each project has its own `package.json`, lockfile, TypeScript configuration, Playwright configuration, environment setup, and CI workflow. Run `npm ci` and project commands from the corresponding directory.

Do not import source files across the two projects. Share behavior through an explicitly versioned package if cross-project reuse becomes necessary.

See [QEAPI/README.md](./QEAPI/README.md) and [QEUI/README.md](./QEUI/README.md) for setup and test commands.

# QEUI

QEUI is the browser-based Playwright UI automation project. API services, API matrices, and API specs are maintained separately in the sibling `QEAPI` project.

## Setup

```powershell
npm ci
Copy-Item env/local.QA.example.env env/local.QA.env
```

Set `BASE_URL`, `USERNAME`, `PASSWORD`, and `EXPECTED_ERROR` in the ignored `env/local.QA.env` file, or provide them through the environment.

## Commands

```powershell
npm run typecheck
npm test
npm run test:smoke
```

Playwright reports and test artifacts are written under `artifacts/`.

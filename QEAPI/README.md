# QEAPI

QEAPI is the Playwright API automation project. Browser UI page objects and UI specs are maintained separately in the sibling `QEUI` project.

## Setup

```powershell
npm ci
Copy-Item env/trial-balance-api.example.env env/local.QA.env
```

Populate `env/local.QA.env` from the approved test and secret sources. Do not commit credentials, authorization headers, or live test data.

## Commands

```powershell
npm run typecheck
npm run agent:validate
npm run test:api
```

API test results and Allure artifacts are written under `artifacts/`.

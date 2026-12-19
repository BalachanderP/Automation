import { test as base, expect } from '@playwright/test';

import { TrialBalanceApiService } from '@api-services/trial-balance/trial-balance-api-service';

type ApiFixtures = {
  trialBalanceApi: TrialBalanceApiService;
};

export const test = base.extend<ApiFixtures>({
  trialBalanceApi: async ({ request }, use) => {
    await use(new TrialBalanceApiService(request));
  },
});

export { expect };

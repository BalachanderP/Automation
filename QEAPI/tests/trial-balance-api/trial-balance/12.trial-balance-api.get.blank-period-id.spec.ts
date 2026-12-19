import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus } from '@assertions/api-response-assertions';

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_BLANK_PERIOD_ID_012
// Scenario    : Blank required PeriodId is rejected
// Requirement : OpenAPI
// Role        : System Administrator
// API         : GET /api/trialBalances
// Objective   : Verify blank required query validation
// Expected    : 400 Bad Request
// ========================================================================================
test('Blank required PeriodId is rejected', async ({ trialBalanceApi }) => {
  const response = await trialBalanceApi.getTrialBalances('SA', { PeriodId: '' });

  await assertExpectedStatus(response, HttpStatus.BAD_REQUEST, 'Blank PeriodId is invalid');
});

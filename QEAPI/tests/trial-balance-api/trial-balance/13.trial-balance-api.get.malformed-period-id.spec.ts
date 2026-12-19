import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus } from '@assertions/api-response-assertions';

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_MALFORMED_PERIOD_ID_013
// Scenario    : Non-integer PeriodId is rejected
// Requirement : OpenAPI
// Role        : System Administrator
// API         : GET /api/trialBalances
// Objective   : Verify PeriodId integer typing
// Expected    : 400 Bad Request
// ========================================================================================
test('Non-integer PeriodId is rejected', async ({ trialBalanceApi }) => {
  const response = await trialBalanceApi.getTrialBalances('SA', { PeriodId: 'not-an-integer' });

  await assertExpectedStatus(response, HttpStatus.BAD_REQUEST, 'PeriodId must be an integer');
});

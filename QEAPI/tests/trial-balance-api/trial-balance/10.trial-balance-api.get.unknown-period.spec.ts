import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus } from '@assertions/api-response-assertions';
import { getRequiredTestValue } from '@config/api-config';

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_UNKNOWN_PERIOD_010
// Scenario    : Unknown report period returns not found
// Requirement : BR-002
// Role        : System Administrator
// API         : GET /api/trialBalances
// Objective   : Verify confirmed unknown-period behavior
// Expected    : 404 Not Found
// ========================================================================================
test('Unknown PeriodId returns not found', async ({ trialBalanceApi }) => {
  const response = await trialBalanceApi.getTrialBalances('SA', {
    PeriodId: getRequiredTestValue('TRIAL_BALANCE_UNKNOWN_PERIOD_ID'),
  });

  await assertExpectedStatus(response, HttpStatus.NOT_FOUND, 'Unknown PeriodId should return 404');
});

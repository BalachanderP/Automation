import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus, assertResponseBodyPresent } from '@assertions/api-response-assertions';
import { getRequiredTestValue } from '@config/api-config';

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_FILTER_INCOMPLETE_TRUE_004
// Scenario    : System Administrator filters trial balances including incomplete records
// Requirement : OpenAPI
// Role        : System Administrator
// API         : GET /api/trialBalances
// Objective   : Verify IncludeIncomplete=true is accepted
// Expected    : 200 OK with a response body
// ========================================================================================
test('System Administrator can request incomplete trial balances', async ({ trialBalanceApi }) => {
  const response = await trialBalanceApi.getTrialBalances('SA', {
    PeriodId: getRequiredTestValue('TRIAL_BALANCE_VALID_PERIOD_ID'),
    IncludeIncomplete: true,
  });

  await assertExpectedStatus(response, HttpStatus.OK, 'IncludeIncomplete=true should be accepted');
  await assertResponseBodyPresent(response);
});

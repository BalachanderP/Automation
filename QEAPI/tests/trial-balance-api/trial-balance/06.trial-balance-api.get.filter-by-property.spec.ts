import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus, assertResponseBodyPresent } from '@assertions/api-response-assertions';
import { getRequiredTestValue } from '@config/api-config';

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_FILTER_PROPERTY_006
// Scenario    : System Administrator filters trial balances by property
// Requirement : OpenAPI
// Role        : System Administrator
// API         : GET /api/trialBalances
// Objective   : Verify the PropertyId filter is accepted
// Expected    : 200 OK with a response body
// ========================================================================================
test('System Administrator can filter trial balances by property', async ({ trialBalanceApi }) => {
  const response = await trialBalanceApi.getTrialBalances('SA', {
    PeriodId: getRequiredTestValue('TRIAL_BALANCE_VALID_PERIOD_ID'),
    PropertyId: getRequiredTestValue('TRIAL_BALANCE_VALID_PROPERTY_ID'),
  });

  await assertExpectedStatus(response, HttpStatus.OK, 'PropertyId filter should be accepted');
  await assertResponseBodyPresent(response);
});

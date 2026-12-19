import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus } from '@assertions/api-response-assertions';
import { getRequiredTestValue } from '@config/api-config';

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_PROPERTY_ID_INT64_OVERFLOW_016
// Scenario    : PropertyId outside int64 range is rejected
// Requirement : OpenAPI
// Role        : System Administrator
// API         : GET /api/trialBalances
// Objective   : Verify PropertyId int64 representation boundary
// Expected    : 400 Bad Request
// ========================================================================================
test('PropertyId beyond int64 range is rejected', async ({ trialBalanceApi }) => {
  const response = await trialBalanceApi.getTrialBalances('SA', {
    PeriodId: getRequiredTestValue('TRIAL_BALANCE_VALID_PERIOD_ID'),
    PropertyId: '9223372036854775808',
  });

  await assertExpectedStatus(response, HttpStatus.BAD_REQUEST, 'PropertyId must fit int64');
});

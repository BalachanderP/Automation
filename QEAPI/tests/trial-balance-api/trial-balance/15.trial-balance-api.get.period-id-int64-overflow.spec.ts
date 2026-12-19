import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus } from '@assertions/api-response-assertions';

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_PERIOD_ID_INT64_OVERFLOW_015
// Scenario    : PeriodId outside int64 range is rejected
// Requirement : OpenAPI
// Role        : System Administrator
// API         : GET /api/trialBalances
// Objective   : Verify PeriodId int64 representation boundary
// Expected    : 400 Bad Request
// ========================================================================================
test('PeriodId beyond int64 range is rejected', async ({ trialBalanceApi }) => {
  const response = await trialBalanceApi.getTrialBalances('SA', {
    PeriodId: '9223372036854775808',
  });

  await assertExpectedStatus(response, HttpStatus.BAD_REQUEST, 'PeriodId must fit int64');
});

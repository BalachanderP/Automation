import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus } from '@assertions/api-response-assertions';
import { TrialBalanceQueryFactory } from '@test-data/trial-balance-query.factory';

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_MISSING_PERIOD_ID_011
// Scenario    : Missing required PeriodId is rejected
// Requirement : OpenAPI
// Role        : System Administrator
// API         : GET /api/trialBalances
// Objective   : Verify required query validation
// Expected    : 400 Bad Request
// ========================================================================================
test('Missing required PeriodId is rejected', async ({ trialBalanceApi }) => {
  const response = await trialBalanceApi.getTrialBalances('SA', TrialBalanceQueryFactory.withoutPeriod());

  await assertExpectedStatus(response, HttpStatus.BAD_REQUEST, 'PeriodId is required');
});

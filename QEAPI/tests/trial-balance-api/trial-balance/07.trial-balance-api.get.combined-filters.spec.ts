import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus, assertResponseBodyPresent } from '@assertions/api-response-assertions';
import { TrialBalanceQueryFactory } from '@test-data/trial-balance-query.factory';

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_COMBINED_FILTERS_007
// Scenario    : System Administrator combines trial-balance list filters
// Requirement : OpenAPI
// Role        : System Administrator
// API         : GET /api/trialBalances
// Objective   : Verify optional filters can be combined
// Expected    : 200 OK with a response body
// ========================================================================================
test('System Administrator can combine trial-balance list filters', async ({ trialBalanceApi }) => {
  const response = await trialBalanceApi.getTrialBalances('SA', TrialBalanceQueryFactory.withProperty({
    IncludeIncomplete: false,
  }));

  await assertExpectedStatus(response, HttpStatus.OK, 'Combined filters should be accepted');
  await assertResponseBodyPresent(response);
});

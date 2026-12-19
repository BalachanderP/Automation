import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus } from '@assertions/api-response-assertions';
import { TrialBalanceQueryFactory } from '@test-data/trial-balance-query.factory';
import { MatrixLoader } from '@test-matrices/matrix-loader';
import { MATRIX_PATHS } from '@test-matrices/matrix-paths';
import type { TrialBalanceRoleMatrix } from '@test-matrices/trial-balance/trial-balance-matrix.types';

const matrix = MatrixLoader.loadMatrixFile<TrialBalanceRoleMatrix>(MATRIX_PATHS.TRIAL_BALANCE.GET_LIST);

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_INVALID_OPTIONAL_QUERY_014
// Scenario    : Malformed optional query values are rejected
// Requirement : OpenAPI
// Role        : System Administrator
// API         : GET /api/trialBalances
// Objective   : Verify optional query parameter types
// Expected    : 400 Bad Request for each malformed value
// ========================================================================================
test('Malformed optional query values are rejected', async ({ trialBalanceApi }) => {
  for (const item of matrix.invalidOptionalQueries) {
    const response = await trialBalanceApi.getTrialBalances('SA', TrialBalanceQueryFactory.build({
      [item.parameter]: item.value,
    }));

    await assertExpectedStatus(response, HttpStatus.BAD_REQUEST, `${item.parameter} must match its type`);
  }
});

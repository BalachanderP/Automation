import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus } from '@assertions/api-response-assertions';
import { getAuthenticationHeaderForState, getRequiredTestValue } from '@config/api-config';
import { MatrixLoader } from '@test-matrices/matrix-loader';
import { MATRIX_PATHS } from '@test-matrices/matrix-paths';
import type { TrialBalanceSecurityMatrix } from '@test-matrices/trial-balance/trial-balance-matrix.types';

const matrix = MatrixLoader.loadMatrixFile<TrialBalanceSecurityMatrix>(MATRIX_PATHS.TRIAL_BALANCE.GET_SECURITY);

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_AUTHENTICATION_FAILURES_017
// Scenario    : Missing and invalid authentication states are rejected
// Requirement : OpenAPI
// Role        : Unauthenticated request
// API         : GET /api/trialBalances
// Objective   : Verify authentication failures remain distinct from RBAC denials
// Expected    : 401 Unauthorized
// ========================================================================================
test('Missing and invalid authentication states are rejected', async ({ trialBalanceApi }) => {
  for (const item of matrix.authenticationFailures) {
    const authorizationHeader = getAuthenticationHeaderForState(item.state);
    const response = await trialBalanceApi.getWithAuthorizationHeader(authorizationHeader, {
      PeriodId: getRequiredTestValue('TRIAL_BALANCE_VALID_PERIOD_ID'),
    });

    await assertExpectedStatus(response, HttpStatus.UNAUTHORIZED, `${item.state} credentials must return 401`);
  }
});

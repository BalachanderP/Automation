import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedSecurityStatus, assertNoLeakage } from '@assertions/security-assertions';
import { getAuthenticationHeaderForState, getRequiredTestValue } from '@config/api-config';
import { MatrixLoader } from '@test-matrices/matrix-loader';
import { MATRIX_PATHS } from '@test-matrices/matrix-paths';
import type { TrialBalanceSecurityMatrix } from '@test-matrices/trial-balance/trial-balance-matrix.types';

const matrix = MatrixLoader.loadMatrixFile<TrialBalanceSecurityMatrix>(MATRIX_PATHS.TRIAL_BALANCE.GET_SECURITY);

// ========================================================================================
// Security Test Case TC_TRIALBALANCE_API_GET_AUTHENTICATION_FAILURES_006
// SASP ID    : SASP-08
// Category   : Authentication / Token Failures
// Role       : Unauthenticated request
// API        : GET /api/trialBalances
// Attack     : Missing, malformed, invalid, and expired credential states
// Objective  : Verify authentication failure handling without data leakage
// Expected   : 401 Unauthorized; no protected data or sensitive diagnostics
// ========================================================================================
test('SASP-08 rejects missing and invalid credentials without data leakage', async ({ trialBalanceApi }) => {
  for (const scenario of matrix.authenticationFailures) {
    const response = await trialBalanceApi.getWithAuthorizationHeader(
      getAuthenticationHeaderForState(scenario.state),
      { PeriodId: getRequiredTestValue('TRIAL_BALANCE_VALID_PERIOD_ID') }
    );
    const responseBody = await response.text();

    await assertExpectedSecurityStatus(
      response,
      [HttpStatus.UNAUTHORIZED],
      `${scenario.state} credentials must be rejected`
    );
    await assertNoLeakage(responseBody);
  }
});

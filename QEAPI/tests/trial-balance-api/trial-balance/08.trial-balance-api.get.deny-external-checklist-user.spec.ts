import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus } from '@assertions/api-response-assertions';
import { getRequiredTestValue } from '@config/api-config';
import { MatrixLoader } from '@test-matrices/matrix-loader';
import { MATRIX_PATHS } from '@test-matrices/matrix-paths';
import type { TrialBalanceRoleMatrix } from '@test-matrices/trial-balance/trial-balance-matrix.types';

const matrix = MatrixLoader.loadMatrixFile<TrialBalanceRoleMatrix>(MATRIX_PATHS.TRIAL_BALANCE.GET_LIST);

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_DENY_XR_008
// Scenario    : External Checklist User cannot list trial balances
// Requirement : AC-001
// Role        : External Checklist User
// API         : GET /api/trialBalances
// Objective   : Verify an excluded authenticated role is denied
// Expected    : 403 Forbidden
// ========================================================================================
test('External Checklist User is denied trial-balance list access', async ({ trialBalanceApi }) => {
  for (const role of matrix.deniedRoles) {
    const response = await trialBalanceApi.getTrialBalances(role.apiRole, {
      PeriodId: getRequiredTestValue('TRIAL_BALANCE_VALID_PERIOD_ID'),
    });

    await assertExpectedStatus(response, HttpStatus.FORBIDDEN, `${role.userRole} must be denied`);
  }
});

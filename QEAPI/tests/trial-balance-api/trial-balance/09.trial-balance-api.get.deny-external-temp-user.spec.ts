import { test } from '@base/base-test';
import { HttpStatus } from '@framework/http/http-status-enum';
import { assertExpectedStatus } from '@assertions/api-response-assertions';
import { getRequiredTestValue } from '@config/api-config';
import { MatrixLoader } from '@test-matrices/matrix-loader';
import { MATRIX_PATHS } from '@test-matrices/matrix-paths';
import type { TrialBalanceRoleMatrix } from '@test-matrices/trial-balance/trial-balance-matrix.types';

const matrix = MatrixLoader.loadMatrixFile<TrialBalanceRoleMatrix>(MATRIX_PATHS.TRIAL_BALANCE.GET_LIST);

// ========================================================================================
// Test Case TC_TRIALBALANCE_API_GET_DENY_XT_009
// Scenario    : External Temp User cannot list trial balances
// Requirement : AC-001
// Role        : External Temp User
// API         : GET /api/trialBalances
// Objective   : Verify External Temp User is denied using the checklist auth mechanism
// Expected    : 401 Unauthorized
// ========================================================================================
test('External Temp User is denied trial-balance list access', async ({ trialBalanceApi }) => {
  const role = matrix.externalTempUser;
  const response = await trialBalanceApi.getTrialBalances(role.apiRole, {
    PeriodId: getRequiredTestValue('TRIAL_BALANCE_VALID_PERIOD_ID'),
  });

  await assertExpectedStatus(response, HttpStatus.UNAUTHORIZED, `${role.userRole} denial uses 401`);
});

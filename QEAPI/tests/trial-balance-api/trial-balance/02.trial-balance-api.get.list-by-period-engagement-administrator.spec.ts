import { test } from '@base/base-test';
import { assertExpectedStatus, assertResponseBodyPresent } from '@assertions/api-response-assertions';
import { getRequiredTestValue } from '@config/api-config';
import { MatrixLoader } from '@test-matrices/matrix-loader';
import { MATRIX_PATHS } from '@test-matrices/matrix-paths';
import type { TrialBalanceRoleMatrix } from '@test-matrices/trial-balance/trial-balance-matrix.types';

const matrix = MatrixLoader.loadMatrixFile<TrialBalanceRoleMatrix>(MATRIX_PATHS.TRIAL_BALANCE.GET_LIST);

test.describe('TrialBalance API - GET list by period', () => {
  for (const role of matrix.authorizedRoles.filter((entry) => entry.apiRole === 'EA')) {
    // ========================================================================================
    // Test Case TC_TRIALBALANCE_API_GET_LIST_BY_PERIOD_EA_002
    // Scenario    : Engagement Administrator retrieves trial balances for a report period
    // Requirement : AC-001
    // Role        : Engagement Administrator
    // API         : GET /api/trialBalances
    // Objective   : Verify authorized period-based trial-balance retrieval
    // Expected    : 200 OK with a response body
    // ========================================================================================
    test(`${role.userRole} retrieves trial balances`, async ({ trialBalanceApi }) => {
      const response = await trialBalanceApi.getTrialBalances(role.apiRole, {
        PeriodId: getRequiredTestValue('TRIAL_BALANCE_VALID_PERIOD_ID'),
      });

      await assertExpectedStatus(response, role.expectedStatusCode, `${role.userRole} should be authorized`);
      await assertResponseBodyPresent(response);
    });
  }
});

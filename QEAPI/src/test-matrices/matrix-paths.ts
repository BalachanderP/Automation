import * as path from 'node:path';

const trialBalanceDirectory = path.resolve(__dirname, 'trial-balance');

export const MATRIX_PATHS = {
  TRIAL_BALANCE: {
    GET_LIST: path.join(trialBalanceDirectory, 'get-trial-balances-role-matrix.json'),
    GET_SECURITY: path.join(trialBalanceDirectory, 'get-trial-balances-security-matrix.json'),
  },
} as const;

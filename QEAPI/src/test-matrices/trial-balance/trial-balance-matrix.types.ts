export type RoleMatrixEntry = {
  userRole: string;
  apiRole: 'SA' | 'EA' | 'EU' | 'XR' | 'XT';
  expectedStatusCode: number;
};

export type TrialBalanceRoleMatrix = {
  authorizedRoles: RoleMatrixEntry[];
  deniedRoles: RoleMatrixEntry[];
  externalTempUser: RoleMatrixEntry;
  validationStatusCode: number;
  notFoundStatusCode: number;
  invalidOptionalQueries: Array<{ parameter: string; value: string }>;
  authenticationStates: Array<'missing' | 'empty' | 'malformed' | 'invalid' | 'expired'>;
};

export type TrialBalanceSecurityMatrix = {
  authenticationFailures: Array<{
    state: 'missing' | 'empty' | 'malformed' | 'invalid' | 'expired';
    headerEnv: string | null;
    expectedStatusCode: number;
  }>;
};

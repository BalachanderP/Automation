import { getEnvValue, loadEnvFile } from '../utils/env';

loadEnvFile();

export type ApiUserRole = 'SA' | 'EA' | 'EU' | 'XR' | 'XT';

export function getTrialBalanceBaseUrl(): string {
  const baseUrl = getEnvValue('TRIAL_BALANCE_API_BASE_URL');
  if (!baseUrl) {
    throw new Error('Set TRIAL_BALANCE_API_BASE_URL before running TrialBalance API tests.');
  }

  try {
    return new URL(baseUrl).toString().replace(/\/$/, '');
  } catch {
    throw new Error('TRIAL_BALANCE_API_BASE_URL must be an absolute URL.');
  }
}

export function getAuthorizationHeader(userRole: string): string {
  if (userRole === 'XT') {
    return getExternalTempUserHeader();
  }

  const token = getEnvValue(`TRIAL_BALANCE_TOKEN_${userRole}`);
  if (!token) {
    throw new Error(`Set TRIAL_BALANCE_TOKEN_${userRole} before running this role's API tests.`);
  }

  return `Bearer ${token}`;
}

export function getExternalTempUserHeader(): string {
  const header = getEnvValue('TRIAL_BALANCE_XT_AUTHORIZATION_HEADER');
  if (!header) {
    throw new Error('Set TRIAL_BALANCE_XT_AUTHORIZATION_HEADER to the complete checklist Authorization header.');
  }

  return header;
}

export function getAuthenticationHeaderForState(
  state: 'missing' | 'empty' | 'malformed' | 'invalid' | 'expired'
): string | undefined {
  if (state === 'missing') {
    return undefined;
  }
  if (state === 'empty') {
    return '';
  }

  const header = getEnvValue(`TRIAL_BALANCE_AUTH_HEADER_${state.toUpperCase()}`);
  if (!header) {
    throw new Error(`Set TRIAL_BALANCE_AUTH_HEADER_${state.toUpperCase()} for authentication-failure tests.`);
  }

  return header;
}

export function getRequiredTestValue(name: 'TRIAL_BALANCE_VALID_PERIOD_ID' | 'TRIAL_BALANCE_UNKNOWN_PERIOD_ID' | 'TRIAL_BALANCE_VALID_PROPERTY_ID'): string {
  const value = getEnvValue(name);
  if (!value) {
    throw new Error(`Set ${name} before running TrialBalance API tests.`);
  }

  return value;
}

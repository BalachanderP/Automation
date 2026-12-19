import { expect } from '@playwright/test';
import type { APIResponse } from '@playwright/test';

const SENSITIVE_ERROR_PATTERNS = [
  /stack trace/i,
  /sql syntax/i,
  /exception at/i,
  /system\.\w+/i,
  /connection string/i,
];

export async function assertExpectedSecurityStatus(
  response: APIResponse,
  allowedStatuses: number[],
  message: string
): Promise<void> {
  expect(allowedStatuses, message).toContain(response.status());
}

export async function assertSecurityProbeSafe(response: APIResponse, body: string): Promise<void> {
  expect(response.status(), 'Security probe must not cause a server error').toBeLessThan(500);
  await assertNoLeakage(body);
}

export async function assertNoLeakage(body: string): Promise<void> {
  for (const pattern of SENSITIVE_ERROR_PATTERNS) {
    expect(body, `Response must not match ${pattern}`).not.toMatch(pattern);
  }
}

export async function assertRequiredResponseHeaders(
  response: APIResponse,
  requiredHeaders: string[]
): Promise<void> {
  const headers = response.headers();
  for (const name of requiredHeaders) {
    expect(headers[name.toLowerCase()], `Required security header: ${name}`).toBeTruthy();
  }
}

export async function assertNoForbiddenResponseHeaders(
  response: APIResponse,
  forbiddenHeaders: string[]
): Promise<void> {
  const headers = response.headers();
  for (const name of forbiddenHeaders) {
    expect(headers[name.toLowerCase()], `Forbidden response header: ${name}`).toBeUndefined();
  }
}

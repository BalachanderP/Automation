import { expect } from '@playwright/test';
import type { APIResponse } from '@playwright/test';

export async function assertExpectedStatus(
  response: APIResponse,
  expectedStatus: number,
  message: string
): Promise<void> {
  expect(response.status(), message).toBe(expectedStatus);
}

export async function assertResponseBodyPresent(response: APIResponse): Promise<void> {
  expect(await response.text(), 'GET success response should include a body').not.toBe('');
}

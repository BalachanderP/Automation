import type { APIRequestContext, APIResponse } from '@playwright/test';

export type ApiRequestOptions = {
  data?: unknown;
  headers?: Record<string, string>;
  params?: Record<string, boolean | number | string>;
};

export class ApiHelper {
  constructor(
    private readonly request: APIRequestContext,
    private readonly getAuthorizationHeader: (userRole: string) => string
  ) {}

  async sendRequest(
    method: string,
    url: string,
    userRole: string,
    options: ApiRequestOptions = {}
  ): Promise<APIResponse> {
    return this.request.fetch(url, {
      ...options,
      method,
      headers: {
        ...options.headers,
        Authorization: this.getAuthorizationHeader(userRole),
      },
    });
  }

  async sendRequestWithToken(
    method: string,
    url: string,
    token: string,
    options: ApiRequestOptions = {}
  ): Promise<APIResponse> {
    return this.request.fetch(url, {
      ...options,
      method,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async sendWithHeaders(
    method: string,
    url: string,
    headers: Record<string, string>,
    options: Omit<ApiRequestOptions, 'headers'> = {}
  ): Promise<APIResponse> {
    return this.request.fetch(url, {
      ...options,
      method,
      headers,
    });
  }
}

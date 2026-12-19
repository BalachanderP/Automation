import type { APIRequestContext } from '@playwright/test';

import { ApiHelper } from '@helpers/api/api-helper';
import { getAuthorizationHeader, getTrialBalanceBaseUrl } from '@config/api-config';

export abstract class BaseApiService {
  protected readonly apiHelper: ApiHelper;
  protected readonly baseUrl: string;
  abstract readonly apiServiceName: string;

  protected constructor(request: APIRequestContext) {
    this.apiHelper = new ApiHelper(request, getAuthorizationHeader);
    this.baseUrl = getTrialBalanceBaseUrl();
  }

  protected getUrl(path: string): string {
    return `${this.baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
  }
}

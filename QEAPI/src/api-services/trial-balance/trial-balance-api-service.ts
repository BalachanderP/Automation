import type { APIRequestContext, APIResponse } from '@playwright/test';

import { BaseApiService } from '@api-services/core/base-api-service';
import { HttpMethod } from '@framework/http/http-method-enum';
import type { ApiRequestOptions } from '@helpers/api/api-helper';

export type TrialBalanceQuery = Record<string, boolean | number | string>;

export class TrialBalanceApiService extends BaseApiService {
  readonly apiServiceName = 'TrialBalance Api Service';
  private readonly endpoint = '/api/trialBalances';

  constructor(request: APIRequestContext) {
    super(request);
  }

  getTrialBalances(userRole: string, query: TrialBalanceQuery): Promise<APIResponse> {
    return this.apiHelper.sendRequest(HttpMethod.GET, this.getUrl(this.endpoint), userRole, { params: query });
  }

  getWithoutAuthorization(query: TrialBalanceQuery): Promise<APIResponse> {
    return this.apiHelper.sendWithHeaders(HttpMethod.GET, this.getUrl(this.endpoint), {}, { params: query });
  }

  getWithAuthorizationHeader(header: string | undefined, query: TrialBalanceQuery): Promise<APIResponse> {
    return this.apiHelper.sendWithHeaders(
      HttpMethod.GET,
      this.getUrl(this.endpoint),
      header === undefined ? {} : { Authorization: header },
      { params: query }
    );
  }

  getWithAdditionalHeaders(
    userRole: string,
    query: TrialBalanceQuery,
    headers: Record<string, string>
  ): Promise<APIResponse> {
    const options: ApiRequestOptions = { params: query, headers };
    return this.apiHelper.sendRequest(HttpMethod.GET, this.getUrl(this.endpoint), userRole, options);
  }

  probeUnsupportedMethod(userRole: string): Promise<APIResponse> {
    return this.apiHelper.sendRequest(HttpMethod.PATCH, this.getUrl(this.endpoint), userRole);
  }
}

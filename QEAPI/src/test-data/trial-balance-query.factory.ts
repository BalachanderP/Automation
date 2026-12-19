import type { TrialBalanceQuery } from '@api-services/trial-balance/trial-balance-api-service';
import { getRequiredTestValue } from '@config/api-config';

export class TrialBalanceQueryFactory {
  static build(overrides: Partial<TrialBalanceQuery> = {}): TrialBalanceQuery {
    return {
      PeriodId: getRequiredTestValue('TRIAL_BALANCE_VALID_PERIOD_ID'),
      ...overrides,
    };
  }

  static withoutPeriod(): TrialBalanceQuery {
    return {};
  }

  static unknownPeriod(): TrialBalanceQuery {
    return this.build({
      PeriodId: getRequiredTestValue('TRIAL_BALANCE_UNKNOWN_PERIOD_ID'),
    });
  }

  static withProperty(overrides: Partial<TrialBalanceQuery> = {}): TrialBalanceQuery {
    return this.build({
      PropertyId: getRequiredTestValue('TRIAL_BALANCE_VALID_PROPERTY_ID'),
      ...overrides,
    });
  }
}

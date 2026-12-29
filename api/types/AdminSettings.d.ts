import type * as TrophyApi from "../index";
/**
 * The organization's experimentation, aggregation and currency settings.
 */
export interface AdminSettings {
    experimentation: TrophyApi.AdminSettingsExperimentation;
    aggregationPeriod: TrophyApi.AdminAggregationPeriod;
    currency: TrophyApi.AdminCurrency;
}

import type * as TrophyApi from "../index";
/**
 * The organization's branding, experimentation, aggregation and currency settings.
 */
export interface AdminSettings {
    branding: TrophyApi.AdminSettingsBranding;
    experimentation: TrophyApi.AdminSettingsExperimentation;
    aggregationPeriod: TrophyApi.AdminAggregationPeriod;
    currency: TrophyApi.AdminCurrency;
}

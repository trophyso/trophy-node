import type * as TrophyApi from "../../../../../../index";
/**
 * @example
 *     {
 *         experimentation: {
 *             controlRatio: 10,
 *             userActivationWindow: 14
 *         },
 *         aggregationPeriod: "weekly",
 *         currency: "USD"
 *     }
 */
export interface UpdateAdminSettingsRequest {
    experimentation?: TrophyApi.UpdateAdminSettingsExperimentation;
    aggregationPeriod?: TrophyApi.AdminAggregationPeriod;
    currency?: TrophyApi.AdminCurrency;
}

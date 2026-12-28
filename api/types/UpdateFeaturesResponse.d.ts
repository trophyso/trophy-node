import type * as TrophyApi from "../index";
/**
 * Response containing updated features and any per-item issues identified by feature ID.
 */
export interface UpdateFeaturesResponse {
    /** Array of successfully updated features. */
    updated: TrophyApi.AdminFeature[];
    /** Array of issues encountered during feature update. */
    issues: TrophyApi.AdminIssue[];
}

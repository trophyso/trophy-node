import type * as TrophyApi from "../index";
/**
 * Response containing created features and any per-item issues.
 */
export interface CreateFeaturesResponse {
    /** Array of successfully created features. */
    created: TrophyApi.AdminFeature[];
    /** Array of issues encountered during feature creation. */
    issues: TrophyApi.AdminIssue[];
}

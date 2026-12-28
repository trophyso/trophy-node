import type * as TrophyApi from "../index";
/**
 * Response containing deleted features represented by ID and any per-item issues.
 */
export interface DeleteFeaturesResponse {
    /** Array of deleted features represented by ID. */
    deleted: TrophyApi.DeletedResource[];
    /** Array of issues encountered during feature deletion. */
    issues: TrophyApi.AdminIssue[];
}

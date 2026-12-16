import type * as TrophyApi from "../index";
/**
 * Response containing deleted entitlements represented by ID and any per-item issues.
 */
export interface DeleteEntitlementsResponse {
    /** Array of deleted entitlements represented by ID. */
    deleted: TrophyApi.DeletedResource[];
    /** Array of issues encountered during entitlement deletion. */
    issues: TrophyApi.AdminIssue[];
}

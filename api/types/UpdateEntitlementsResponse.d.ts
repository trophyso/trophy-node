import type * as TrophyApi from "../index";
/**
 * Response containing updated entitlements and any per-item issues identified by entitlement ID.
 */
export interface UpdateEntitlementsResponse {
    /** Array of successfully updated entitlements. */
    updated: TrophyApi.AdminEntitlement[];
    /** Array of issues encountered during entitlement update. */
    issues: TrophyApi.AdminIssue[];
}

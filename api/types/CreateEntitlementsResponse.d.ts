import type * as TrophyApi from "../index";
/**
 * Response containing created entitlements and any per-item issues.
 */
export interface CreateEntitlementsResponse {
    /** Array of successfully created entitlements. */
    created: TrophyApi.AdminEntitlement[];
    /** Array of issues encountered during entitlement creation. */
    issues: TrophyApi.AdminIssue[];
}

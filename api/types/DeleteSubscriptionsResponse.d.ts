import type * as TrophyApi from "../index";
/**
 * Response containing deleted subscriptions represented by ID and any per-item issues, including invalid or missing subscription IDs.
 */
export interface DeleteSubscriptionsResponse {
    /** Array of deleted subscriptions represented by ID. */
    deleted: TrophyApi.DeletedResource[];
    /** Array of issues encountered during subscription deletion. */
    issues: TrophyApi.AdminIssue[];
}

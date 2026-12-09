import type * as TrophyApi from "../index";
/**
 * Response containing deleted plans represented by ID and any per-item issues, including invalid or missing plan IDs.
 */
export interface DeletePlansResponse {
    /** Array of deleted plans represented by ID. */
    deleted: TrophyApi.DeletedResource[];
    /** Array of issues encountered during plan deletion. */
    issues: TrophyApi.AdminIssue[];
}

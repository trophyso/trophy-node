import type * as TrophyApi from "../index";
/**
 * Response containing updated plans and any per-item issues identified by plan ID.
 */
export interface UpdatePlansResponse {
    /** Array of successfully updated plans. */
    updated: TrophyApi.AdminPlan[];
    /** Array of issues encountered during plan update. */
    issues: TrophyApi.AdminIssue[];
}

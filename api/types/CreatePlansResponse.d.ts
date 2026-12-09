import type * as TrophyApi from "../index";
/**
 * Response containing created plans and any per-item issues.
 */
export interface CreatePlansResponse {
    /** Array of successfully created plans. */
    created: TrophyApi.AdminPlan[];
    /** Array of issues encountered during plan creation. */
    issues: TrophyApi.AdminIssue[];
}

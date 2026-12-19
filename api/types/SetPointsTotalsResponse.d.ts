import type * as TrophyApi from "../index";
/**
 * Response containing the totals set and any issues encountered.
 */
export interface SetPointsTotalsResponse {
    /** The totals that were set. */
    totals: TrophyApi.PointsTotal[];
    /** Any issues encountered while setting totals. */
    issues: TrophyApi.AdminIssue[];
}

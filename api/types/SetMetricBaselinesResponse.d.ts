import type * as TrophyApi from "../index";
/**
 * Response containing the baselines set and any issues encountered.
 */
export interface SetMetricBaselinesResponse {
    /** The baselines that were set. */
    baselines: TrophyApi.MetricBaseline[];
    /** Any issues encountered while setting baselines. */
    issues: TrophyApi.AdminIssue[];
}

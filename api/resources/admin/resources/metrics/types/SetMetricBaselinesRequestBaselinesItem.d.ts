import type * as TrophyApi from "../../../../../index";
export interface SetMetricBaselinesRequestBaselinesItem {
    /** The user to set the baseline for. */
    user: TrophyApi.AdminUpsertedUser;
    /** The UUID of the metric. */
    metricId: string;
    /** The user's pre-Trophy total for this metric. Replaces any existing baseline. */
    value: number;
}

import type * as TrophyApi from "../../../../../index";
export interface SetMetricBaselinesRequestBaselinesItem {
    /** The user to set the baseline for. */
    user: TrophyApi.AdminUpsertedUser;
    /** The UUID of the metric. */
    metricId: string;
    /** An event attribute value. The baseline is then the user's pre-Trophy total for events with that value, and counts toward achievements filtered on it. Without it, the baseline is the user's total for the metric. Set both to count toward both. */
    eventAttribute?: TrophyApi.MetricBaselineEventAttribute;
    /** The user's pre-Trophy total for this metric, or for the event attribute value. Replaces any existing baseline for the same metric and event attribute value. */
    value: number;
}

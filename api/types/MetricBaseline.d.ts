import type * as TrophyApi from "../index";
/**
 * A user's metric baseline.
 */
export interface MetricBaseline {
    /** The ID of the user in your database. */
    userId: string;
    /** The UUID of the metric. */
    metricId: string;
    /** The event attribute value the baseline is for, or null for the metric's baseline. */
    eventAttribute?: TrophyApi.MetricBaselineEventAttribute;
    /** The baseline value set. */
    value: number;
    /** The user's lifetime total for this metric, or for the event attribute value, including the baseline. */
    total: number;
    /** IDs of achievements completed by setting this baseline. */
    completedAchievementIds: string[];
}

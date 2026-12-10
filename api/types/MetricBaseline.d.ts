/**
 * A user's metric baseline.
 */
export interface MetricBaseline {
    /** The ID of the user in your database. */
    userId: string;
    /** The UUID of the metric. */
    metricId: string;
    /** The baseline value set for this metric. */
    value: number;
    /** The user's lifetime total for this metric, including the baseline. */
    total: number;
    /** IDs of achievements completed by setting this baseline. */
    completedAchievementIds: string[];
}

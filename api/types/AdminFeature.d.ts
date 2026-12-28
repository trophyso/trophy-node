/**
 * A part of the app people use, with the metrics that track it.
 */
export interface AdminFeature {
    /** The feature's ID. */
    id: string;
    /** The feature's name. */
    name: string;
    /** What the feature is and what users do in it. */
    description: string;
    /** IDs of the feature's metrics. */
    metricIds: string[];
    /** ID of the metric that means the user used the feature, or `null` without metrics. */
    primaryMetricId?: string;
}

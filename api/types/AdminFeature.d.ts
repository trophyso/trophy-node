/**
 * A part of the app people use, with the metrics that track it.
 */
export interface AdminFeature {
    /** A unique key for the feature. A different key is a different feature. */
    key: string;
    /** The feature's name. */
    name: string;
    /** What the feature is and what users do in it. */
    description: string;
    /** IDs of the feature's metrics. A metric can be in one feature. */
    metricIds: string[];
    /** ID of the metric that means the user used the feature, or `null` without metrics. */
    primaryMetricId?: string;
}

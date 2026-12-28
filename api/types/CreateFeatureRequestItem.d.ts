/**
 * A feature to create.
 */
export interface CreateFeatureRequestItem {
    /** The feature name. */
    name: string;
    /** What the feature is and what users do in it. */
    description: string;
    /** IDs of the feature's metrics. A metric can be in one feature. */
    metricIds?: string[];
    /** ID of the metric that means the user used the feature. Required when `metricIds` isn't empty. */
    primaryMetricId?: string;
}

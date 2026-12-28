/**
 * Changes to a feature. Fields you leave out don't change.
 */
export interface UpdateFeatureRequestItem {
    /** The feature's ID. */
    id: string;
    /** The new name. */
    name?: string;
    /** The new description. */
    description?: string;
    /** The new metric IDs, replacing the current ones. A metric can be in one feature. */
    metricIds?: string[];
    /** ID of the metric that means the user used the feature. Send `null` with an empty `metricIds`. */
    primaryMetricId?: string;
}

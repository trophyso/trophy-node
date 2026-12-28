import type * as TrophyApi from "../../../../index";
/**
 * @example
 *     {
 *         aggregation: "daily",
 *         startDate: "2024-01-01",
 *         endDate: "2024-01-31",
 *         eventAttributes: "source:mobile"
 *     }
 */
export interface UsersMetricEventSummaryRequest {
    /** The time period over which to aggregate the event data. */
    aggregation: TrophyApi.UsersMetricEventSummaryRequestAggregation;
    /** The start date for the data range in YYYY-MM-DD format. The startDate must be before the endDate, and the date range must not exceed 400 days. */
    startDate: string;
    /** The end date for the data range in YYYY-MM-DD format. The endDate must be after the startDate, and the date range must not exceed 400 days. */
    endDate: string;
    /** Optional event attribute key and value to filter the events by, separated by a colon. For example, `source:mobile`. Only one event attribute is supported. */
    eventAttributes?: string;
}

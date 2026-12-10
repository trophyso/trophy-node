import type * as TrophyApi from "../../../../../../index";
/**
 * @example
 *     {
 *         baselines: [{
 *                 user: {
 *                     id: "user-123",
 *                     email: "user@example.com",
 *                     tz: "Europe/London"
 *                 },
 *                 metricId: "d01dcbcb-d51e-4c12-b054-dc811dcdc623",
 *                 value: 48000
 *             }, {
 *                 user: {
 *                     id: "user-456"
 *                 },
 *                 metricId: "d01dcbcb-d51e-4c12-b054-dc811dcdc623",
 *                 value: 1200
 *             }]
 *     }
 */
export interface SetMetricBaselinesRequest {
    /** Baselines to set. Maximum 100 per request. */
    baselines: TrophyApi.admin.SetMetricBaselinesRequestBaselinesItem[];
    /** Send achievement emails, push notifications, and webhooks for any achievements completed. Defaults to false. */
    notify?: boolean;
}

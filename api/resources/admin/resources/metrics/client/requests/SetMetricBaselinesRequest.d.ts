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
 *             }, {
 *                 user: {
 *                     id: "user-456"
 *                 },
 *                 metricId: "d01dcbcb-d51e-4c12-b054-dc811dcdc623",
 *                 eventAttribute: {
 *                     attributeId: "4f1c2a9e-7b3d-4e9a-9c51-0d2e5f7b8c34",
 *                     attributeValue: "web"
 *                 },
 *                 value: 800
 *             }]
 *     }
 */
export interface SetMetricBaselinesRequest {
    /** Baselines to set. Maximum 100 per request. */
    baselines: TrophyApi.admin.SetMetricBaselinesRequestBaselinesItem[];
    /** Send achievement emails, push notifications, and webhooks for any achievements completed. Defaults to false. */
    notify?: boolean;
}

import type * as TrophyApi from "../../../../../../index";
/**
 * @example
 *     {
 *         totals: [{
 *                 user: {
 *                     id: "user-123",
 *                     email: "user@example.com",
 *                     tz: "Europe/London"
 *                 },
 *                 systemId: "0040fe51-6bce-4b44-b0ad-bddc4e123534",
 *                 total: 1200
 *             }, {
 *                 user: {
 *                     id: "user-456"
 *                 },
 *                 systemId: "0040fe51-6bce-4b44-b0ad-bddc4e123534",
 *                 total: 300
 *             }]
 *     }
 */
export interface SetPointsTotalsRequest {
    /** Totals to set. Maximum 100 per request. */
    totals: TrophyApi.admin.SetPointsTotalsRequestTotalsItem[];
    /** Send points webhooks for the changes. Defaults to false. */
    notify?: boolean;
}

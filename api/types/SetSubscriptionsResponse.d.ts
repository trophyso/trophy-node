import type * as TrophyApi from "../index";
/**
 * Response containing the subscriptions written and any per-item issues.
 */
export interface SetSubscriptionsResponse {
    /** Array of subscriptions created or replaced, in the request's order. */
    subscriptions: TrophyApi.AdminSubscription[];
    /** Array of issues for subscriptions that couldn't be saved, by index. */
    issues: TrophyApi.AdminIssue[];
}

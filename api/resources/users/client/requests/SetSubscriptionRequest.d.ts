import type * as TrophyApi from "../../../../index";
/**
 * @example
 *     {
 *         plan: "pro",
 *         status: "trialing",
 *         product: "pro_monthly",
 *         startedAt: "2026-09-10T09:00:00Z",
 *         trialEndsAt: "2026-09-17T09:00:00Z",
 *         periodEndsAt: "2026-09-17T09:00:00Z"
 *     }
 *
 * @example
 *     {
 *         plan: "pro",
 *         status: "active",
 *         product: "pro_monthly",
 *         currency: "USD",
 *         startedAt: "2026-09-10T09:00:00Z",
 *         trialEndsAt: "2026-09-17T09:00:00Z",
 *         periodEndsAt: "2026-12-17T09:00:00Z",
 *         amount: 9.99
 *     }
 *
 * @example
 *     {
 *         plan: "pro",
 *         status: "active",
 *         willRenew: false,
 *         periodEndsAt: "2026-12-17T09:00:00Z"
 *     }
 *
 * @example
 *     {
 *         plan: "pro",
 *         status: "active",
 *         price: 199,
 *         currency: "USD",
 *         amount: 199
 *     }
 */
export interface SetSubscriptionRequest {
    /** The key of the plan it's for, one of your plans. */
    plan: string;
    status: TrophyApi.SubscriptionStatus;
    /** Your product's ID, like your payment provider's. */
    product?: string;
    /** Whether it renews at the end of its period: false once the user cancels. Defaults to true, or false for an expired or lifetime subscription, which can't renew. */
    willRenew?: boolean;
    /** The unit of its billing period. Defaults to the plan's; null makes it a lifetime purchase, which can't have a `periodEndsAt`, be `trialing` or renew. */
    interval?: TrophyApi.SubscriptionInterval;
    /** How many intervals each period is, like 3 for quarterly. Only with `interval`; defaults to 1. */
    intervalCount?: number;
    /** Its price per period. Needs a `currency`. Defaults to the plan's price, in your settings' currency, so a `currency` other than your settings' needs a `price` when the plan has one. */
    price?: number;
    /** The ISO 4217 code of `price` and `amount`. */
    currency?: TrophyApi.Currency;
    /** When it started. Defaults to when it was first set. */
    startedAt?: string;
    /** When its trial ends. Not before startedAt. */
    trialEndsAt?: string;
    /** When it renews or ends. Not before startedAt. */
    periodEndsAt?: string;
    /** When it ended. Only for an expired subscription, and not before startedAt; defaults to when it became expired. */
    endedAt?: string;
    /** The payment this change records, like a renewal's, in `currency`, which it needs. */
    amount?: number;
}

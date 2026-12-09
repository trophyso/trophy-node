import type * as TrophyApi from "../index";
/**
 * The subscription's current state. Fields you leave out reset to their defaults. Times are ISO 8601; without an offset, they're in the user's timezone.
 */
export interface SetSubscriptionRequestItem {
    /** The user's ID in your database. */
    userId: string;
    /** The subscription's key, unique per user, like your payment provider's subscription ID. 1–100 letters, numbers, hyphens or underscores. */
    key: string;
    /** The plan's key. */
    plan: string;
    status: TrophyApi.AdminSubscriptionStatus;
    /** The product ID, usually from your billing provider. */
    product?: string;
    /** Whether the subscription will renew at the end of the billing period. */
    willRenew?: boolean;
    /** How often the subscription renews. Defaults to the plan's. `null` makes the subscription lifetime, which can't have a `periodEndsAt`, be `trialing` or renew. */
    interval?: TrophyApi.AdminPlanInterval;
    /** How many intervals make one billing period. Needs an `interval`; defaults to 1. */
    intervalCount?: number;
    /** The price per billing period, with a `currency`. Defaults to the plan's price in your settings' currency, so send a `price` with any other currency. */
    price?: number;
    /** The currency of `price` and `amount`, as an ISO 4217 code. */
    currency?: TrophyApi.AdminCurrency;
    /** When the subscription started. Defaults to when the subscription was first set. */
    startedAt?: string;
    /** When the trial ends. Can't be before `startedAt`. */
    trialEndsAt?: string;
    /** When the current billing period ends. Can't be before `startedAt`. */
    periodEndsAt?: string;
    /** When the subscription ended. Only for expired subscriptions. Defaults to when the subscription became expired. */
    endedAt?: string;
    /** A payment to record with this change, like a renewal, in `currency`. */
    amount?: number;
}

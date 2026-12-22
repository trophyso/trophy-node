import type * as TrophyApi from "../index";
/**
 * A user's subscription to one of your plans.
 */
export interface AdminSubscription {
    /** The subscription's ID. */
    id: string;
    /** The user's ID in your database. */
    userId: string;
    /** The subscription's key, unique per user and source. A Stripe subscription's is its ID, and a Stripe one-time purchase's is its Checkout Session ID. A RevenueCat subscription's or one-time purchase's is its ID. */
    key: string;
    /** Where the subscription comes from. Only `api` subscriptions can be written and deleted through the Admin API; those from Stripe or RevenueCat are read-only. */
    source: TrophyApi.AdminSubscriptionSource;
    /** The plan's key, or `null` if the plan was deleted, or the subscription's product grants no plan. */
    plan?: string;
    /** The product ID, usually from your billing provider. */
    product?: string;
    status: TrophyApi.AdminSubscriptionStatus;
    /** Whether the subscription will renew at the end of the billing period. */
    willRenew: boolean;
    /** How often the subscription renews; `null` for lifetime. */
    interval?: TrophyApi.AdminPlanInterval;
    /** How many intervals make one billing period; `null` for lifetime. */
    intervalCount?: number;
    /** The price per billing period, in `currency`. */
    price?: number;
    /** The currency of `price`, as an ISO 4217 code. */
    currency?: string;
    /** When the subscription started. */
    startedAt: Date;
    /** When the trial ends. */
    trialEndsAt?: Date;
    /** When the current billing period ends. */
    periodEndsAt?: Date;
    /** When the subscription ended. Only set for expired subscriptions. */
    endedAt?: Date;
    /** When the subscription was created. */
    created: Date;
    /** When the subscription was last changed. */
    updated: Date;
}

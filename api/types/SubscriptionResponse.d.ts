import type * as TrophyApi from "../index";
/**
 * A user's subscription to one of your plans.
 */
export interface SubscriptionResponse {
    /** The subscription's unique ID. A subscription deleted and created again with the same key gets a new one. */
    id: string;
    /** The subscription's key, unique per user. */
    key: string;
    /** The key of the plan it's for, or null if the plan was deleted. */
    plan?: string;
    /** Your product's ID, like your payment provider's, or null. */
    product?: string;
    status: TrophyApi.SubscriptionStatus;
    /** Whether it renews at the end of its period; false once the user cancels. */
    willRenew: boolean;
    /** The unit of its billing period, or null for a lifetime purchase. */
    interval?: TrophyApi.SubscriptionInterval;
    /** How many intervals each period is, like 3 for quarterly, or null for a lifetime purchase. */
    intervalCount?: number;
    /** Its price per period, in `currency`, or null. */
    price?: number;
    /** The ISO 4217 code of its price. */
    currency?: string;
    /** When it started. */
    startedAt: Date;
    /** When its trial ends, or null. */
    trialEndsAt?: Date;
    /** When it renews or ends, or null. */
    periodEndsAt?: Date;
    /** When it ended, for an expired subscription; null otherwise. */
    endedAt?: Date;
    /** When the subscription was created. */
    created: Date;
    /** When the subscription was last changed. */
    updated: Date;
}

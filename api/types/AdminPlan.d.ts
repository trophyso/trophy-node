import type * as TrophyApi from "../index";
/**
 * A plan: a tier users pay for, like Pro, whatever their billing period. Its price and interval are its usual price, which subscriptions default to; each subscription keeps its own. Amounts are in your settings' `currency`.
 */
export interface AdminPlan {
    /** The plan's ID. */
    id: string;
    /** The plan's key. */
    key: string;
    /** The plan's name. */
    name: string;
    /** The plan's usual price per billing period, or its one-time price when it has no interval. */
    price?: number;
    /** How often the usual price renews; `null` when it's one-time. */
    interval?: TrophyApi.AdminPlanInterval;
    /** How many intervals make the usual price's billing period; `null` when it's one-time. */
    intervalCount?: number;
    /** What a subscriber to the plan is worth to you, like their lifetime value (LTV). */
    worth: number;
    /** Entitlement IDs attached to this plan. */
    entitlementIds: string[];
}

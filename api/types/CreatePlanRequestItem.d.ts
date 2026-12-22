import type * as TrophyApi from "../index";
/**
 * A plan to create. Amounts are in your settings' `currency`.
 */
export interface CreatePlanRequestItem {
    /** A unique key for the plan, used when setting subscriptions. 1–100 letters, numbers, hyphens or underscores, except `plural` and `singular`. Can't be changed. */
    key: string;
    /** The plan name. */
    name: string;
    /** The plan's usual price per billing period, or its one-time price when it has no interval. */
    price?: number;
    /** How often the usual price renews. Leave out, or set to `null`, when it's one-time. */
    interval?: TrophyApi.AdminPlanInterval;
    /** How many intervals make the usual price's billing period, like 3 with `interval: month` for a quarterly price. Defaults to 1. Needs an `interval`. */
    intervalCount?: number;
    /** What a subscriber to the plan is worth to you, like their lifetime value (LTV). */
    worth: number;
    /** Optional list of entitlement IDs to attach to this plan. */
    entitlementIds?: string[];
}

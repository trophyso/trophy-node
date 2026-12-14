import type * as TrophyApi from "../index";
/**
 * A plan to create. Amounts are in your settings' `currency`.
 */
export interface CreatePlanRequestItem {
    /** A unique key for the plan, used when setting subscriptions. 1–100 letters, numbers, hyphens or underscores, except `plural` and `singular`. Can't be changed. */
    key: string;
    /** The plan name. */
    name: string;
    /** The price per billing period, or the one-time price of a lifetime plan. */
    price?: number;
    /** How often the plan renews. Leave out, or set to `null`, for a lifetime plan. */
    interval?: TrophyApi.AdminPlanInterval;
    /** How many intervals make one billing period, like 3 with `interval: month` for a quarterly plan. Defaults to 1. Needs an `interval`. */
    intervalCount?: number;
    /** What a subscriber to the plan is worth to you, like their lifetime value (LTV). */
    worth: number;
    /** Optional list of entitlement IDs to attach to this plan. */
    entitlementIds?: string[];
}

import type * as TrophyApi from "../index";
/**
 * A plan. Amounts are in your settings' `currency`.
 */
export interface AdminPlan {
    /** The plan's ID. */
    id: string;
    /** The plan's key. */
    key: string;
    /** The plan's name. */
    name: string;
    /** The price per billing period, or the one-time price of a lifetime plan. */
    price?: number;
    /** How often the plan renews; `null` for a lifetime plan. */
    interval?: TrophyApi.AdminPlanInterval;
    /** How many intervals make one billing period; `null` for a lifetime plan. */
    intervalCount?: number;
    /** What a subscriber to the plan is worth to you, like their lifetime value (LTV). */
    worth: number;
    /** Entitlement IDs attached to this plan. */
    entitlementIds: string[];
}

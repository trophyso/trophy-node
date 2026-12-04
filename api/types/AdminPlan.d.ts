import type * as TrophyApi from "../index";
/**
 * A plan. Prices and worths are in the settings' `currency`.
 */
export interface AdminPlan {
    /** The UUID of the plan. */
    id: string;
    /** The plan key. */
    key: string;
    /** The plan name. */
    name: string;
    /** The price per `intervalCount` intervals, or per lifetime purchase without an interval. */
    price?: number;
    /** The unit of the billing period; `null` for a lifetime plan. */
    interval?: TrophyApi.AdminPlanInterval;
    /** How many intervals a billing period is; `null` for a lifetime plan. */
    intervalCount?: number;
    /** What a user subscribing to the plan is worth; `null` for a year of its price. */
    worth?: number;
}

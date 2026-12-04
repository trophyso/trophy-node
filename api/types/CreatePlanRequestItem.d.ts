import type * as TrophyApi from "../index";
/**
 * A plan to create. Prices and worths are in the settings' `currency`.
 */
export interface CreatePlanRequestItem {
    /** The plan key, unique among plans that aren't archived. 1-100 letters, numbers, hyphens or underscores; not `plural` or `singular`. It can't be changed. */
    key: string;
    /** The plan name. */
    name: string;
    /** The price per `intervalCount` intervals, or per lifetime purchase without an interval. */
    price?: number;
    /** The unit of the billing period. Leave it out, or `null`, for a lifetime plan. */
    interval?: TrophyApi.AdminPlanInterval;
    /** How many intervals a billing period is, like 3 months for a quarterly plan. Defaults to 1 with an interval; needs an interval. */
    intervalCount?: number;
    /** What a user subscribing to the plan is worth, like its lifetime value. Without one, its worth is a year of its price. */
    worth?: number;
}

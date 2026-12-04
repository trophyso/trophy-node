import type * as TrophyApi from "../index";
/**
 * A plan update. `id` is required; fields left out stay as they are. `key` cannot be changed through this endpoint.
 */
export interface UpdatePlanRequestItem {
    /** The UUID of the plan to update. */
    id: string;
    /** The updated plan name. */
    name?: string;
    /** The updated price, or `null` to clear it. */
    price?: number;
    /** The updated interval, which sets `intervalCount` to 1 unless it's given, or `null` to make the plan lifetime and clear `intervalCount`. */
    interval?: TrophyApi.AdminPlanInterval;
    /** The updated interval count. Needs an interval; `null` only with `interval` set to `null`. */
    intervalCount?: number;
    /** The updated worth, or `null` to clear it. */
    worth?: number;
}

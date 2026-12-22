import type * as TrophyApi from "../index";
/**
 * Changes to a plan. Fields you leave out don't change.
 */
export interface UpdatePlanRequestItem {
    /** The plan's ID. */
    id: string;
    /** The new name. */
    name?: string;
    /** The new price, or `null` to clear the price. */
    price?: number;
    /** The new interval, which resets `intervalCount` to 1 unless you send one. `null` makes the usual price one-time. */
    interval?: TrophyApi.AdminPlanInterval;
    /** The new interval count. Needs an interval. */
    intervalCount?: number;
    /** The new worth (LTV). */
    worth?: number;
    /** Replaces the plan's attached entitlements with these entitlement IDs. Leave out to keep existing attachments; pass `[]` to clear them. */
    entitlementIds?: string[];
}

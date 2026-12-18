import type * as TrophyApi from "../../../../../index";
export interface SetPointsTotalsRequestTotalsItem {
    /** The user to set the total for. */
    user: TrophyApi.AdminUpsertedUser;
    /** The UUID of the points system. */
    systemId: string;
    /** The user's total in the points system. Replaces their current total. */
    total: number;
}

/**
 * A user's points total.
 */
export interface PointsTotal {
    /** The ID of the user in your database. */
    userId: string;
    /** The UUID of the points system. */
    systemId: string;
    /** The user's total in the points system. */
    total: number;
    /** The points added to reach the total. Negative if the total went down. */
    added: number;
}

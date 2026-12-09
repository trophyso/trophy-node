/**
 * @example
 *     {
 *         userId: "user-123",
 *         limit: 1,
 *         skip: 1
 *     }
 */
export interface SubscriptionsListRequest {
    /** The user's ID in your database. */
    userId: string;
    /** Number of records to return. */
    limit?: number;
    /** Number of records to skip from the start of the list. */
    skip?: number;
}

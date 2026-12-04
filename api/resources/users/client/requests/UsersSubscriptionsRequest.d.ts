/**
 * @example
 *     {
 *         skip: 1,
 *         limit: 1
 *     }
 */
export interface UsersSubscriptionsRequest {
    /** Number of subscriptions to skip. Defaults to 0. */
    skip?: number;
    /** Maximum number of subscriptions to return. Defaults to 100 and cannot exceed 100. */
    limit?: number;
}

/**
 * @example
 *     {
 *         ids: ["3c2b1a0f-9e8d-4c7b-a6f5-e4d3c2b1a0f9", "550e8400-e29b-41d4-a716-446655440001"]
 *     }
 */
export interface SubscriptionsDeleteRequest {
    /** Subscription IDs to delete. Repeat the query param or provide a comma-separated list. */
    ids?: string | string[];
}

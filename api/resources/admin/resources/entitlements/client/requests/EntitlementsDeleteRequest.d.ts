/**
 * @example
 *     {
 *         ids: ["660e8400-e29b-41d4-a716-446655440000", "660e8400-e29b-41d4-a716-446655440001"]
 *     }
 */
export interface EntitlementsDeleteRequest {
    /** Entitlement IDs to delete. Repeat the query param or provide a comma-separated list. */
    ids?: string | string[];
}

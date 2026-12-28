/**
 * @example
 *     {
 *         ids: ["880e8400-e29b-41d4-a716-446655440000", "880e8400-e29b-41d4-a716-446655440001"]
 *     }
 */
export interface FeaturesDeleteRequest {
    /** Feature IDs to delete. Repeat the query param or provide a comma-separated list. */
    ids?: string | string[];
}

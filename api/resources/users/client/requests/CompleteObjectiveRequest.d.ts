/**
 * @example
 *     {}
 *
 * @example
 *     {
 *         completedAt: "2026-12-01T09:30:00Z"
 *     }
 */
export interface CompleteObjectiveRequest {
    /** When the user completed the objective, in ISO 8601. */
    completedAt?: string;
}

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
    /** When the user completed it, as an ISO 8601 date and time, for completions that happened before you report them. Not in the future. Without an offset, it's in the user's timezone. Now when left out. */
    completedAt?: string;
}

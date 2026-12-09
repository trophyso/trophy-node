/**
 * @example
 *     {
 *         offset: 1,
 *         limit: 1,
 *         run: "2025-01-15",
 *         userId: "user-123",
 *         userAttributes: "city:London"
 *     }
 */
export interface LeaderboardsGetRequest {
    /** Number of rankings to skip for pagination. */
    offset?: number;
    /** Maximum number of rankings to return. Cannot be greater than the size of the leaderboard. */
    limit?: number;
    /** Specific run date in YYYY-MM-DD format, on or before today in any timezone. If not provided, returns the current run, in the timezone of the user given by userId, or in UTC without one, or the last run once the leaderboard has ended. */
    run?: string;
    /** When provided, offset is relative to this user's position on the leaderboard. If the user is not found in the leaderboard, returns empty rankings array. */
    userId?: string;
    /** Attribute key and value to filter the rankings by, separated by a colon. For example, `city:London`. This parameter is required, and only valid for leaderboards with a breakdown attribute. */
    userAttributes?: string;
}

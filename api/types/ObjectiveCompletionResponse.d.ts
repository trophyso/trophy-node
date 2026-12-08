/**
 * An activation objective completed for a user.
 */
export interface ObjectiveCompletionResponse {
    /** The objective's key. */
    key: string;
    /** The objective's name. */
    name: string;
    /** When the user completed it. */
    completedAt: Date;
}

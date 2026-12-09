export interface ObjectiveCompletionResponse {
    /** The objective's key. */
    key: string;
    /** The objective's name. */
    name: string;
    /** When the user completed the objective. */
    completedAt: Date;
}

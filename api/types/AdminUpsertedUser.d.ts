/**
 * A user to identify inline. Created if not found, or updated with any fields provided.
 */
export interface AdminUpsertedUser {
    /** The ID of the user in your database. */
    id: string;
    /** The user's email address. Required if subscribeToEmails is true. */
    email?: string;
    /** The name to refer to the user by in emails. */
    name?: string;
    /** The user's IANA timezone name. */
    tz?: string;
    /** The date the user signed up, as YYYY-MM-DD. */
    signUpDate?: string;
    /** Device tokens for push notifications. */
    deviceTokens?: string[];
    /** Whether the user receives Trophy emails. If false, no email address is stored. */
    subscribeToEmails?: boolean;
    /** User attributes as key-value pairs. */
    attributes?: Record<string, string>;
}

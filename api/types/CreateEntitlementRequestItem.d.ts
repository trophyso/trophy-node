/**
 * An entitlement to create.
 */
export interface CreateEntitlementRequestItem {
    /** A unique key for the entitlement. 1–100 letters, numbers, hyphens or underscores, except `plural` and `singular`. Can't be changed. */
    key: string;
    /** The entitlement name. */
    name: string;
    /** Optional description of what this entitlement unlocks. */
    description?: string;
}

/**
 * An entitlement unlocked by one or more plans.
 */
export interface AdminEntitlement {
    /** The entitlement's ID. */
    id: string;
    /** The entitlement's key. */
    key: string;
    /** The entitlement's name. */
    name: string;
    /** Description of what this entitlement unlocks, or `null`. */
    description?: string;
}

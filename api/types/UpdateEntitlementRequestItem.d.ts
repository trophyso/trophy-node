/**
 * Changes to an entitlement. Fields you leave out don't change.
 */
export interface UpdateEntitlementRequestItem {
    /** The entitlement's ID. */
    id: string;
    /** The new name. */
    name?: string;
    /** The new description, or `null` to clear it. */
    description?: string;
}

/**
 * @example
 *     {
 *         refundedAt: "2026-10-04T10:00:00Z"
 *     }
 *
 * @example
 *     {}
 */
export interface UpdatePurchaseRequest {
    /** When it was refunded, as an ISO 8601 date and time, or null if it wasn't. Not before purchasedAt. Without an offset, it's in the user's timezone. */
    refundedAt?: string;
}

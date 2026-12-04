/**
 * A user's one-time purchase, like of credits.
 */
export interface PurchaseResponse {
    /** The purchase's unique ID. */
    id: string;
    /** The purchase's key, unique per user. */
    key: string;
    /** Your product's ID. */
    product: string;
    /** What the user paid, in `currency`. */
    amount: number;
    /** The ISO 4217 code of `amount`. */
    currency: string;
    /** When the user made the purchase. */
    purchasedAt: Date;
    /** When it was refunded, or null if it wasn't. */
    refundedAt?: Date;
    /** When the purchase was recorded. */
    created: Date;
    /** When the purchase was last changed. */
    updated: Date;
}

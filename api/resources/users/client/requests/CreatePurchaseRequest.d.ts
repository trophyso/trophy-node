import type * as TrophyApi from "../../../../index";
/**
 * @example
 *     {
 *         key: "pi_3PqRs",
 *         product: "credits_500",
 *         amount: 19.99,
 *         currency: "USD"
 *     }
 *
 * @example
 *     {
 *         key: "pi_2LmNo",
 *         product: "credits_100",
 *         amount: 4.99,
 *         currency: "USD",
 *         purchasedAt: "2026-10-02T08:05:33Z"
 *     }
 */
export interface CreatePurchaseRequest {
    /** The purchase's key, unique per user, like your payment provider's payment ID. 1–100 letters, numbers, hyphens or underscores. */
    key: string;
    /** Your product's ID. */
    product: string;
    /** What the user paid, in `currency`. */
    amount: number;
    /** The ISO 4217 code of `amount`. */
    currency: TrophyApi.Currency;
    /** When the user made the purchase, as an ISO 8601 date and time. Without an offset, it's in the user's timezone. Defaults to now. */
    purchasedAt?: string;
}

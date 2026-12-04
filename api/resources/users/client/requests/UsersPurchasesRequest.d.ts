/**
 * @example
 *     {
 *         skip: 1,
 *         limit: 1
 *     }
 */
export interface UsersPurchasesRequest {
    /** Number of purchases to skip. Defaults to 0. */
    skip?: number;
    /** Maximum number of purchases to return. Defaults to 100 and cannot exceed 100. */
    limit?: number;
}

/** Where the subscription comes from. Only `api` subscriptions can be written and deleted through the Admin API; those from Stripe or RevenueCat are read-only. */
export declare const AdminSubscriptionSource: {
    readonly Api: "api";
    readonly Stripe: "stripe";
    readonly Revenuecat: "revenuecat";
};
export type AdminSubscriptionSource = (typeof AdminSubscriptionSource)[keyof typeof AdminSubscriptionSource];

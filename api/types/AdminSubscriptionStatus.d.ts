export declare const AdminSubscriptionStatus: {
    readonly Trialing: "trialing";
    readonly Active: "active";
    readonly PastDue: "past_due";
    readonly Paused: "paused";
    readonly Expired: "expired";
};
export type AdminSubscriptionStatus = (typeof AdminSubscriptionStatus)[keyof typeof AdminSubscriptionStatus];

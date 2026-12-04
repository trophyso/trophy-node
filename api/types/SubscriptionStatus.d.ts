/** `trialing`: in a free trial. `active`: paid and current, or a lifetime purchase. `past_due`: a payment failed and is being retried, and access continues. `paused`: payments are paused. `expired`: ended, so the user no longer has the plan. */
export declare const SubscriptionStatus: {
    readonly Trialing: "trialing";
    readonly Active: "active";
    readonly PastDue: "past_due";
    readonly Paused: "paused";
    readonly Expired: "expired";
};
export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus];

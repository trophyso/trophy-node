/** The unit of a plan's billing period. */
export declare const AdminPlanInterval: {
    readonly Day: "day";
    readonly Week: "week";
    readonly Month: "month";
    readonly Year: "year";
};
export type AdminPlanInterval = (typeof AdminPlanInterval)[keyof typeof AdminPlanInterval];

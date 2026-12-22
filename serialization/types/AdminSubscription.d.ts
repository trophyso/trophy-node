import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminPlanInterval } from "./AdminPlanInterval";
import { AdminSubscriptionSource } from "./AdminSubscriptionSource";
import { AdminSubscriptionStatus } from "./AdminSubscriptionStatus";
export declare const AdminSubscription: core.serialization.ObjectSchema<serializers.AdminSubscription.Raw, TrophyApi.AdminSubscription>;
export declare namespace AdminSubscription {
    interface Raw {
        id: string;
        userId: string;
        key: string;
        source: AdminSubscriptionSource.Raw;
        plan?: string | null;
        product?: string | null;
        status: AdminSubscriptionStatus.Raw;
        willRenew: boolean;
        interval?: AdminPlanInterval.Raw | null;
        intervalCount?: number | null;
        price?: number | null;
        currency?: string | null;
        startedAt: string;
        trialEndsAt?: string | null;
        periodEndsAt?: string | null;
        endedAt?: string | null;
        created: string;
        updated: string;
    }
}

import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminCurrency } from "./AdminCurrency";
import { AdminPlanInterval } from "./AdminPlanInterval";
import { AdminSubscriptionStatus } from "./AdminSubscriptionStatus";
export declare const SetSubscriptionRequestItem: core.serialization.ObjectSchema<serializers.SetSubscriptionRequestItem.Raw, TrophyApi.SetSubscriptionRequestItem>;
export declare namespace SetSubscriptionRequestItem {
    interface Raw {
        userId: string;
        key: string;
        plan: string;
        status: AdminSubscriptionStatus.Raw;
        product?: string | null;
        willRenew?: boolean | null;
        interval?: AdminPlanInterval.Raw | null;
        intervalCount?: number | null;
        price?: number | null;
        currency?: AdminCurrency.Raw | null;
        startedAt?: string | null;
        trialEndsAt?: string | null;
        periodEndsAt?: string | null;
        endedAt?: string | null;
        amount?: number | null;
    }
}

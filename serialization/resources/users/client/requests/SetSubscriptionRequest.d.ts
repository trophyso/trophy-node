import type * as TrophyApi from "../../../../../api/index";
import * as core from "../../../../../core";
import type * as serializers from "../../../../index";
import { Currency } from "../../../../types/Currency";
import { SubscriptionInterval } from "../../../../types/SubscriptionInterval";
import { SubscriptionStatus } from "../../../../types/SubscriptionStatus";
export declare const SetSubscriptionRequest: core.serialization.Schema<serializers.SetSubscriptionRequest.Raw, TrophyApi.SetSubscriptionRequest>;
export declare namespace SetSubscriptionRequest {
    interface Raw {
        plan: string;
        status: SubscriptionStatus.Raw;
        product?: string | null;
        willRenew?: boolean | null;
        interval?: SubscriptionInterval.Raw | null;
        intervalCount?: number | null;
        price?: number | null;
        currency?: Currency.Raw | null;
        startedAt?: string | null;
        trialEndsAt?: string | null;
        periodEndsAt?: string | null;
        endedAt?: string | null;
        amount?: number | null;
    }
}

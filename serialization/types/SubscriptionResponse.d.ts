import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { SubscriptionInterval } from "./SubscriptionInterval";
import { SubscriptionStatus } from "./SubscriptionStatus";
export declare const SubscriptionResponse: core.serialization.ObjectSchema<serializers.SubscriptionResponse.Raw, TrophyApi.SubscriptionResponse>;
export declare namespace SubscriptionResponse {
    interface Raw {
        id: string;
        key: string;
        plan?: string | null;
        product?: string | null;
        status: SubscriptionStatus.Raw;
        willRenew: boolean;
        interval?: SubscriptionInterval.Raw | null;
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

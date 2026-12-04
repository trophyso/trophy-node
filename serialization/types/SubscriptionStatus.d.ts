import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const SubscriptionStatus: core.serialization.Schema<serializers.SubscriptionStatus.Raw, TrophyApi.SubscriptionStatus>;
export declare namespace SubscriptionStatus {
    type Raw = "trialing" | "active" | "past_due" | "paused" | "expired";
}

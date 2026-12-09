import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const AdminSubscriptionStatus: core.serialization.Schema<serializers.AdminSubscriptionStatus.Raw, TrophyApi.AdminSubscriptionStatus>;
export declare namespace AdminSubscriptionStatus {
    type Raw = "trialing" | "active" | "past_due" | "paused" | "expired";
}

import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const AdminSubscriptionSource: core.serialization.Schema<serializers.AdminSubscriptionSource.Raw, TrophyApi.AdminSubscriptionSource>;
export declare namespace AdminSubscriptionSource {
    type Raw = "api" | "stripe" | "revenuecat";
}

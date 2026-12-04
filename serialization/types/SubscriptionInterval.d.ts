import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const SubscriptionInterval: core.serialization.Schema<serializers.SubscriptionInterval.Raw, TrophyApi.SubscriptionInterval>;
export declare namespace SubscriptionInterval {
    type Raw = "day" | "week" | "month" | "year";
}

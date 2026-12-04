import type * as TrophyApi from "../../../../api/index";
import * as core from "../../../../core";
import type * as serializers from "../../../index";
import { SubscriptionResponse } from "../../../types/SubscriptionResponse";
export declare const Response: core.serialization.Schema<serializers.users.subscriptions.Response.Raw, TrophyApi.SubscriptionResponse[]>;
export declare namespace Response {
    type Raw = SubscriptionResponse.Raw[];
}

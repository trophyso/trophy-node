import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { SetSubscriptionRequestItem } from "./SetSubscriptionRequestItem";
export declare const SetSubscriptionsRequest: core.serialization.Schema<serializers.SetSubscriptionsRequest.Raw, TrophyApi.SetSubscriptionsRequest>;
export declare namespace SetSubscriptionsRequest {
    type Raw = SetSubscriptionRequestItem.Raw[];
}

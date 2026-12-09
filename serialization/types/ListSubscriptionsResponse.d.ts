import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminSubscription } from "./AdminSubscription";
export declare const ListSubscriptionsResponse: core.serialization.Schema<serializers.ListSubscriptionsResponse.Raw, TrophyApi.ListSubscriptionsResponse>;
export declare namespace ListSubscriptionsResponse {
    type Raw = AdminSubscription.Raw[];
}

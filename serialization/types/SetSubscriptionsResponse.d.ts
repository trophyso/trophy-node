import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminIssue } from "./AdminIssue";
import { AdminSubscription } from "./AdminSubscription";
export declare const SetSubscriptionsResponse: core.serialization.ObjectSchema<serializers.SetSubscriptionsResponse.Raw, TrophyApi.SetSubscriptionsResponse>;
export declare namespace SetSubscriptionsResponse {
    interface Raw {
        subscriptions: AdminSubscription.Raw[];
        issues: AdminIssue.Raw[];
    }
}

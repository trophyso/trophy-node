import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminIssue } from "./AdminIssue";
import { DeletedResource } from "./DeletedResource";
export declare const DeleteSubscriptionsResponse: core.serialization.ObjectSchema<serializers.DeleteSubscriptionsResponse.Raw, TrophyApi.DeleteSubscriptionsResponse>;
export declare namespace DeleteSubscriptionsResponse {
    interface Raw {
        deleted: DeletedResource.Raw[];
        issues: AdminIssue.Raw[];
    }
}

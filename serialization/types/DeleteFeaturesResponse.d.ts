import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminIssue } from "./AdminIssue";
import { DeletedResource } from "./DeletedResource";
export declare const DeleteFeaturesResponse: core.serialization.ObjectSchema<serializers.DeleteFeaturesResponse.Raw, TrophyApi.DeleteFeaturesResponse>;
export declare namespace DeleteFeaturesResponse {
    interface Raw {
        deleted: DeletedResource.Raw[];
        issues: AdminIssue.Raw[];
    }
}

import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminIssue } from "./AdminIssue";
import { DeletedResource } from "./DeletedResource";
export declare const DeletePlansResponse: core.serialization.ObjectSchema<serializers.DeletePlansResponse.Raw, TrophyApi.DeletePlansResponse>;
export declare namespace DeletePlansResponse {
    interface Raw {
        deleted: DeletedResource.Raw[];
        issues: AdminIssue.Raw[];
    }
}

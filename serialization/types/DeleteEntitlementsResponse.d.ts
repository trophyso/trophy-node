import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminIssue } from "./AdminIssue";
import { DeletedResource } from "./DeletedResource";
export declare const DeleteEntitlementsResponse: core.serialization.ObjectSchema<serializers.DeleteEntitlementsResponse.Raw, TrophyApi.DeleteEntitlementsResponse>;
export declare namespace DeleteEntitlementsResponse {
    interface Raw {
        deleted: DeletedResource.Raw[];
        issues: AdminIssue.Raw[];
    }
}

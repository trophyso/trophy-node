import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminEntitlement } from "./AdminEntitlement";
import { AdminIssue } from "./AdminIssue";
export declare const UpdateEntitlementsResponse: core.serialization.ObjectSchema<serializers.UpdateEntitlementsResponse.Raw, TrophyApi.UpdateEntitlementsResponse>;
export declare namespace UpdateEntitlementsResponse {
    interface Raw {
        updated: AdminEntitlement.Raw[];
        issues: AdminIssue.Raw[];
    }
}

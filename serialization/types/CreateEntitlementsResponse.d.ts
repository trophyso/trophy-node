import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminEntitlement } from "./AdminEntitlement";
import { AdminIssue } from "./AdminIssue";
export declare const CreateEntitlementsResponse: core.serialization.ObjectSchema<serializers.CreateEntitlementsResponse.Raw, TrophyApi.CreateEntitlementsResponse>;
export declare namespace CreateEntitlementsResponse {
    interface Raw {
        created: AdminEntitlement.Raw[];
        issues: AdminIssue.Raw[];
    }
}

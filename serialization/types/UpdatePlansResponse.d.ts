import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminIssue } from "./AdminIssue";
import { AdminPlan } from "./AdminPlan";
export declare const UpdatePlansResponse: core.serialization.ObjectSchema<serializers.UpdatePlansResponse.Raw, TrophyApi.UpdatePlansResponse>;
export declare namespace UpdatePlansResponse {
    interface Raw {
        updated: AdminPlan.Raw[];
        issues: AdminIssue.Raw[];
    }
}

import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminIssue } from "./AdminIssue";
import { AdminPlan } from "./AdminPlan";
export declare const CreatePlansResponse: core.serialization.ObjectSchema<serializers.CreatePlansResponse.Raw, TrophyApi.CreatePlansResponse>;
export declare namespace CreatePlansResponse {
    interface Raw {
        created: AdminPlan.Raw[];
        issues: AdminIssue.Raw[];
    }
}

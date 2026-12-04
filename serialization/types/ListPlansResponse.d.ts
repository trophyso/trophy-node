import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminPlan } from "./AdminPlan";
export declare const ListPlansResponse: core.serialization.Schema<serializers.ListPlansResponse.Raw, TrophyApi.ListPlansResponse>;
export declare namespace ListPlansResponse {
    type Raw = AdminPlan.Raw[];
}

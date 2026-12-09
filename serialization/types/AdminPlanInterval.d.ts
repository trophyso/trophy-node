import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const AdminPlanInterval: core.serialization.Schema<serializers.AdminPlanInterval.Raw, TrophyApi.AdminPlanInterval>;
export declare namespace AdminPlanInterval {
    type Raw = "day" | "week" | "month" | "year";
}

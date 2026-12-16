import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminPlanInterval } from "./AdminPlanInterval";
export declare const AdminPlan: core.serialization.ObjectSchema<serializers.AdminPlan.Raw, TrophyApi.AdminPlan>;
export declare namespace AdminPlan {
    interface Raw {
        id: string;
        key: string;
        name: string;
        price?: number | null;
        interval?: AdminPlanInterval.Raw | null;
        intervalCount?: number | null;
        worth: number;
        entitlementIds: string[];
    }
}

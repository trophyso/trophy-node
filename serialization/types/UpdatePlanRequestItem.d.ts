import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminPlanInterval } from "./AdminPlanInterval";
export declare const UpdatePlanRequestItem: core.serialization.ObjectSchema<serializers.UpdatePlanRequestItem.Raw, TrophyApi.UpdatePlanRequestItem>;
export declare namespace UpdatePlanRequestItem {
    interface Raw {
        id: string;
        name?: string | null;
        price?: number | null;
        interval?: AdminPlanInterval.Raw | null;
        intervalCount?: number | null;
        worth?: number | null;
        entitlementIds?: string[] | null;
    }
}

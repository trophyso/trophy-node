import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminPlanInterval } from "./AdminPlanInterval";
export declare const CreatePlanRequestItem: core.serialization.ObjectSchema<serializers.CreatePlanRequestItem.Raw, TrophyApi.CreatePlanRequestItem>;
export declare namespace CreatePlanRequestItem {
    interface Raw {
        key: string;
        name: string;
        price?: number | null;
        interval?: AdminPlanInterval.Raw | null;
        intervalCount?: number | null;
        worth: number;
        entitlementIds?: string[] | null;
    }
}

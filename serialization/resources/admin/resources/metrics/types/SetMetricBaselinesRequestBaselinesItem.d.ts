import type * as TrophyApi from "../../../../../../api/index";
import * as core from "../../../../../../core";
import type * as serializers from "../../../../../index";
import { AdminUpsertedUser } from "../../../../../types/AdminUpsertedUser";
export declare const SetMetricBaselinesRequestBaselinesItem: core.serialization.ObjectSchema<serializers.admin.SetMetricBaselinesRequestBaselinesItem.Raw, TrophyApi.admin.SetMetricBaselinesRequestBaselinesItem>;
export declare namespace SetMetricBaselinesRequestBaselinesItem {
    interface Raw {
        user: AdminUpsertedUser.Raw;
        metricId: string;
        value: number;
    }
}

import type * as TrophyApi from "../../../../../../api/index";
import * as core from "../../../../../../core";
import type * as serializers from "../../../../../index";
import { AdminUpsertedUser } from "../../../../../types/AdminUpsertedUser";
import { MetricBaselineEventAttribute } from "../../../../../types/MetricBaselineEventAttribute";
export declare const SetMetricBaselinesRequestBaselinesItem: core.serialization.ObjectSchema<serializers.admin.SetMetricBaselinesRequestBaselinesItem.Raw, TrophyApi.admin.SetMetricBaselinesRequestBaselinesItem>;
export declare namespace SetMetricBaselinesRequestBaselinesItem {
    interface Raw {
        user: AdminUpsertedUser.Raw;
        metricId: string;
        eventAttribute?: MetricBaselineEventAttribute.Raw | null;
        value: number;
    }
}

import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const UpdateFeatureRequestItem: core.serialization.ObjectSchema<serializers.UpdateFeatureRequestItem.Raw, TrophyApi.UpdateFeatureRequestItem>;
export declare namespace UpdateFeatureRequestItem {
    interface Raw {
        id: string;
        name?: string | null;
        description?: string | null;
        metricIds?: string[] | null;
        primaryMetricId?: string | null;
    }
}

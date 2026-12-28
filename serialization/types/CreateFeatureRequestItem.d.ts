import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const CreateFeatureRequestItem: core.serialization.ObjectSchema<serializers.CreateFeatureRequestItem.Raw, TrophyApi.CreateFeatureRequestItem>;
export declare namespace CreateFeatureRequestItem {
    interface Raw {
        name: string;
        description: string;
        metricIds?: string[] | null;
        primaryMetricId?: string | null;
    }
}

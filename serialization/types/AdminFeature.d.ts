import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const AdminFeature: core.serialization.ObjectSchema<serializers.AdminFeature.Raw, TrophyApi.AdminFeature>;
export declare namespace AdminFeature {
    interface Raw {
        key: string;
        name: string;
        description: string;
        metricIds: string[];
        primaryMetricId?: string | null;
    }
}

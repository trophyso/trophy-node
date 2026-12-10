import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const MetricBaseline: core.serialization.ObjectSchema<serializers.MetricBaseline.Raw, TrophyApi.MetricBaseline>;
export declare namespace MetricBaseline {
    interface Raw {
        userId: string;
        metricId: string;
        value: number;
        total: number;
        completedAchievementIds: string[];
    }
}

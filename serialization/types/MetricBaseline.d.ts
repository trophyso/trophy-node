import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { MetricBaselineEventAttribute } from "./MetricBaselineEventAttribute";
export declare const MetricBaseline: core.serialization.ObjectSchema<serializers.MetricBaseline.Raw, TrophyApi.MetricBaseline>;
export declare namespace MetricBaseline {
    interface Raw {
        userId: string;
        metricId: string;
        eventAttribute?: MetricBaselineEventAttribute.Raw | null;
        value: number;
        total: number;
        completedAchievementIds: string[];
    }
}

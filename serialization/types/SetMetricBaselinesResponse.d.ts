import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminIssue } from "./AdminIssue";
import { MetricBaseline } from "./MetricBaseline";
export declare const SetMetricBaselinesResponse: core.serialization.ObjectSchema<serializers.SetMetricBaselinesResponse.Raw, TrophyApi.SetMetricBaselinesResponse>;
export declare namespace SetMetricBaselinesResponse {
    interface Raw {
        baselines: MetricBaseline.Raw[];
        issues: AdminIssue.Raw[];
    }
}

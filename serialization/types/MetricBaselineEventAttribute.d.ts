import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const MetricBaselineEventAttribute: core.serialization.ObjectSchema<serializers.MetricBaselineEventAttribute.Raw, TrophyApi.MetricBaselineEventAttribute>;
export declare namespace MetricBaselineEventAttribute {
    interface Raw {
        attributeId: string;
        attributeValue: string;
    }
}

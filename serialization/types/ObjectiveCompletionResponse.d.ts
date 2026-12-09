import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const ObjectiveCompletionResponse: core.serialization.ObjectSchema<serializers.ObjectiveCompletionResponse.Raw, TrophyApi.ObjectiveCompletionResponse>;
export declare namespace ObjectiveCompletionResponse {
    interface Raw {
        key: string;
        name: string;
        completedAt: string;
    }
}

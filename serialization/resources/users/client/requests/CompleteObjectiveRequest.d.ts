import type * as TrophyApi from "../../../../../api/index";
import * as core from "../../../../../core";
import type * as serializers from "../../../../index";
export declare const CompleteObjectiveRequest: core.serialization.Schema<serializers.CompleteObjectiveRequest.Raw, TrophyApi.CompleteObjectiveRequest>;
export declare namespace CompleteObjectiveRequest {
    interface Raw {
        completedAt?: string | null;
    }
}

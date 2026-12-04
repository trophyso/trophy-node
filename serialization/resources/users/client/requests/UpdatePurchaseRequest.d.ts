import type * as TrophyApi from "../../../../../api/index";
import * as core from "../../../../../core";
import type * as serializers from "../../../../index";
export declare const UpdatePurchaseRequest: core.serialization.Schema<serializers.UpdatePurchaseRequest.Raw, TrophyApi.UpdatePurchaseRequest>;
export declare namespace UpdatePurchaseRequest {
    interface Raw {
        refundedAt?: string | null;
    }
}

import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const PurchaseResponse: core.serialization.ObjectSchema<serializers.PurchaseResponse.Raw, TrophyApi.PurchaseResponse>;
export declare namespace PurchaseResponse {
    interface Raw {
        id: string;
        key: string;
        product: string;
        amount: number;
        currency: string;
        purchasedAt: string;
        refundedAt?: string | null;
        created: string;
        updated: string;
    }
}

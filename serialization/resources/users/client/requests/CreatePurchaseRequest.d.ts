import type * as TrophyApi from "../../../../../api/index";
import * as core from "../../../../../core";
import type * as serializers from "../../../../index";
import { Currency } from "../../../../types/Currency";
export declare const CreatePurchaseRequest: core.serialization.Schema<serializers.CreatePurchaseRequest.Raw, TrophyApi.CreatePurchaseRequest>;
export declare namespace CreatePurchaseRequest {
    interface Raw {
        key: string;
        product: string;
        amount: number;
        currency: Currency.Raw;
        purchasedAt?: string | null;
    }
}

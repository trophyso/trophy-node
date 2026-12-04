import type * as TrophyApi from "../../../../api/index";
import * as core from "../../../../core";
import type * as serializers from "../../../index";
import { PurchaseResponse } from "../../../types/PurchaseResponse";
export declare const Response: core.serialization.Schema<serializers.users.purchases.Response.Raw, TrophyApi.PurchaseResponse[]>;
export declare namespace Response {
    type Raw = PurchaseResponse.Raw[];
}

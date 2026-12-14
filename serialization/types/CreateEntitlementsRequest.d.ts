import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { CreateEntitlementRequestItem } from "./CreateEntitlementRequestItem";
export declare const CreateEntitlementsRequest: core.serialization.Schema<serializers.CreateEntitlementsRequest.Raw, TrophyApi.CreateEntitlementsRequest>;
export declare namespace CreateEntitlementsRequest {
    type Raw = CreateEntitlementRequestItem.Raw[];
}

import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { UpdateEntitlementRequestItem } from "./UpdateEntitlementRequestItem";
export declare const UpdateEntitlementsRequest: core.serialization.Schema<serializers.UpdateEntitlementsRequest.Raw, TrophyApi.UpdateEntitlementsRequest>;
export declare namespace UpdateEntitlementsRequest {
    type Raw = UpdateEntitlementRequestItem.Raw[];
}

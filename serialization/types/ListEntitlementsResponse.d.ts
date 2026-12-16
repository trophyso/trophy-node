import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminEntitlement } from "./AdminEntitlement";
export declare const ListEntitlementsResponse: core.serialization.Schema<serializers.ListEntitlementsResponse.Raw, TrophyApi.ListEntitlementsResponse>;
export declare namespace ListEntitlementsResponse {
    type Raw = AdminEntitlement.Raw[];
}

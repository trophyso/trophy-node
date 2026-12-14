import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const UpdateEntitlementRequestItem: core.serialization.ObjectSchema<serializers.UpdateEntitlementRequestItem.Raw, TrophyApi.UpdateEntitlementRequestItem>;
export declare namespace UpdateEntitlementRequestItem {
    interface Raw {
        id: string;
        name?: string | null;
        description?: string | null;
    }
}

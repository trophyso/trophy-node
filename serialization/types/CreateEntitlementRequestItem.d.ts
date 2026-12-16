import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const CreateEntitlementRequestItem: core.serialization.ObjectSchema<serializers.CreateEntitlementRequestItem.Raw, TrophyApi.CreateEntitlementRequestItem>;
export declare namespace CreateEntitlementRequestItem {
    interface Raw {
        key: string;
        name: string;
        description?: string | null;
    }
}

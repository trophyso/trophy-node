import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const AdminEntitlement: core.serialization.ObjectSchema<serializers.AdminEntitlement.Raw, TrophyApi.AdminEntitlement>;
export declare namespace AdminEntitlement {
    interface Raw {
        id: string;
        key: string;
        name: string;
        description?: string | null;
    }
}

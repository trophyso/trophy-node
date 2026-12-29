import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const AdminDestination: core.serialization.ObjectSchema<serializers.AdminDestination.Raw, TrophyApi.AdminDestination>;
export declare namespace AdminDestination {
    interface Raw {
        url: string;
        description: string;
    }
}

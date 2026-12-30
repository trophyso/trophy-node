import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const AdminAsset: core.serialization.ObjectSchema<serializers.AdminAsset.Raw, TrophyApi.AdminAsset>;
export declare namespace AdminAsset {
    interface Raw {
        url: string;
        description: string;
    }
}

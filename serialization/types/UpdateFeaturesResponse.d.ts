import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminFeature } from "./AdminFeature";
import { AdminIssue } from "./AdminIssue";
export declare const UpdateFeaturesResponse: core.serialization.ObjectSchema<serializers.UpdateFeaturesResponse.Raw, TrophyApi.UpdateFeaturesResponse>;
export declare namespace UpdateFeaturesResponse {
    interface Raw {
        updated: AdminFeature.Raw[];
        issues: AdminIssue.Raw[];
    }
}

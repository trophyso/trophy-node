import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminFeature } from "./AdminFeature";
import { AdminIssue } from "./AdminIssue";
export declare const CreateFeaturesResponse: core.serialization.ObjectSchema<serializers.CreateFeaturesResponse.Raw, TrophyApi.CreateFeaturesResponse>;
export declare namespace CreateFeaturesResponse {
    interface Raw {
        created: AdminFeature.Raw[];
        issues: AdminIssue.Raw[];
    }
}

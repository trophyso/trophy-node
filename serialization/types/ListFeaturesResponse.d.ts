import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminFeature } from "./AdminFeature";
export declare const ListFeaturesResponse: core.serialization.Schema<serializers.ListFeaturesResponse.Raw, TrophyApi.ListFeaturesResponse>;
export declare namespace ListFeaturesResponse {
    type Raw = AdminFeature.Raw[];
}

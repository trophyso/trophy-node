import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { UpdateFeatureRequestItem } from "./UpdateFeatureRequestItem";
export declare const UpdateFeaturesRequest: core.serialization.Schema<serializers.UpdateFeaturesRequest.Raw, TrophyApi.UpdateFeaturesRequest>;
export declare namespace UpdateFeaturesRequest {
    type Raw = UpdateFeatureRequestItem.Raw[];
}

import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { CreateFeatureRequestItem } from "./CreateFeatureRequestItem";
export declare const CreateFeaturesRequest: core.serialization.Schema<serializers.CreateFeaturesRequest.Raw, TrophyApi.CreateFeaturesRequest>;
export declare namespace CreateFeaturesRequest {
    type Raw = CreateFeatureRequestItem.Raw[];
}

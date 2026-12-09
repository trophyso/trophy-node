import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { CreatePlanRequestItem } from "./CreatePlanRequestItem";
export declare const CreatePlansRequest: core.serialization.Schema<serializers.CreatePlansRequest.Raw, TrophyApi.CreatePlansRequest>;
export declare namespace CreatePlansRequest {
    type Raw = CreatePlanRequestItem.Raw[];
}

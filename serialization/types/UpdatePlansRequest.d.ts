import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { UpdatePlanRequestItem } from "./UpdatePlanRequestItem";
export declare const UpdatePlansRequest: core.serialization.Schema<serializers.UpdatePlansRequest.Raw, TrophyApi.UpdatePlansRequest>;
export declare namespace UpdatePlansRequest {
    type Raw = UpdatePlanRequestItem.Raw[];
}

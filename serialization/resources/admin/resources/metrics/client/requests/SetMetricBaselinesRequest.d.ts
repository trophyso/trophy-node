import type * as TrophyApi from "../../../../../../../api/index";
import * as core from "../../../../../../../core";
import type * as serializers from "../../../../../../index";
import { SetMetricBaselinesRequestBaselinesItem } from "../../types/SetMetricBaselinesRequestBaselinesItem";
export declare const SetMetricBaselinesRequest: core.serialization.Schema<serializers.admin.SetMetricBaselinesRequest.Raw, TrophyApi.admin.SetMetricBaselinesRequest>;
export declare namespace SetMetricBaselinesRequest {
    interface Raw {
        baselines: SetMetricBaselinesRequestBaselinesItem.Raw[];
        notify?: boolean | null;
    }
}

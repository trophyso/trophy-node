import type * as TrophyApi from "../../../../../../../api/index";
import * as core from "../../../../../../../core";
import type * as serializers from "../../../../../../index";
import { SetPointsTotalsRequestTotalsItem } from "../../types/SetPointsTotalsRequestTotalsItem";
export declare const SetPointsTotalsRequest: core.serialization.Schema<serializers.admin.SetPointsTotalsRequest.Raw, TrophyApi.admin.SetPointsTotalsRequest>;
export declare namespace SetPointsTotalsRequest {
    interface Raw {
        totals: SetPointsTotalsRequestTotalsItem.Raw[];
        notify?: boolean | null;
    }
}

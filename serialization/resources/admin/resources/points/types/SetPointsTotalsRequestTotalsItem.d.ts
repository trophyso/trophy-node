import type * as TrophyApi from "../../../../../../api/index";
import * as core from "../../../../../../core";
import type * as serializers from "../../../../../index";
import { AdminUpsertedUser } from "../../../../../types/AdminUpsertedUser";
export declare const SetPointsTotalsRequestTotalsItem: core.serialization.ObjectSchema<serializers.admin.SetPointsTotalsRequestTotalsItem.Raw, TrophyApi.admin.SetPointsTotalsRequestTotalsItem>;
export declare namespace SetPointsTotalsRequestTotalsItem {
    interface Raw {
        user: AdminUpsertedUser.Raw;
        systemId: string;
        total: number;
    }
}

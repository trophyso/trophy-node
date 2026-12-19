import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminIssue } from "./AdminIssue";
import { PointsTotal } from "./PointsTotal";
export declare const SetPointsTotalsResponse: core.serialization.ObjectSchema<serializers.SetPointsTotalsResponse.Raw, TrophyApi.SetPointsTotalsResponse>;
export declare namespace SetPointsTotalsResponse {
    interface Raw {
        totals: PointsTotal.Raw[];
        issues: AdminIssue.Raw[];
    }
}

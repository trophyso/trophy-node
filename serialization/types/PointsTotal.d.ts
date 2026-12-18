import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const PointsTotal: core.serialization.ObjectSchema<serializers.PointsTotal.Raw, TrophyApi.PointsTotal>;
export declare namespace PointsTotal {
    interface Raw {
        userId: string;
        systemId: string;
        total: number;
        added: number;
    }
}

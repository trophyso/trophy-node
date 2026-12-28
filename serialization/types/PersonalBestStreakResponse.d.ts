import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { StreakFrequency } from "./StreakFrequency";
export declare const PersonalBestStreakResponse: core.serialization.ObjectSchema<serializers.PersonalBestStreakResponse.Raw, TrophyApi.PersonalBestStreakResponse>;
export declare namespace PersonalBestStreakResponse {
    interface Raw {
        length: number;
        frequency: StreakFrequency.Raw;
        started?: string | null;
        periodStart?: string | null;
        periodEnd?: string | null;
        extended?: string | null;
    }
}

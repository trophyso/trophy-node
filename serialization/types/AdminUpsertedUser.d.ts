import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const AdminUpsertedUser: core.serialization.ObjectSchema<serializers.AdminUpsertedUser.Raw, TrophyApi.AdminUpsertedUser>;
export declare namespace AdminUpsertedUser {
    interface Raw {
        id: string;
        email?: string | null;
        name?: string | null;
        tz?: string | null;
        signUpDate?: string | null;
        deviceTokens?: string[] | null;
        subscribeToEmails?: boolean | null;
        attributes?: Record<string, string | null> | null;
    }
}

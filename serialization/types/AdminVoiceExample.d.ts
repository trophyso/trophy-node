import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminVoiceExampleChannel } from "./AdminVoiceExampleChannel";
export declare const AdminVoiceExample: core.serialization.ObjectSchema<serializers.AdminVoiceExample.Raw, TrophyApi.AdminVoiceExample>;
export declare namespace AdminVoiceExample {
    interface Raw {
        channel: AdminVoiceExampleChannel.Raw;
        text: string;
    }
}

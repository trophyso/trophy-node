import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
export declare const AdminVoiceExampleChannel: core.serialization.Schema<serializers.AdminVoiceExampleChannel.Raw, TrophyApi.AdminVoiceExampleChannel>;
export declare namespace AdminVoiceExampleChannel {
    type Raw = "email" | "push";
}

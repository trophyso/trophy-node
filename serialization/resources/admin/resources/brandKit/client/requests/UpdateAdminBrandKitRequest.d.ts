import type * as TrophyApi from "../../../../../../../api/index";
import * as core from "../../../../../../../core";
import type * as serializers from "../../../../../../index";
import { AdminAsset } from "../../../../../../types/AdminAsset";
import { AdminDestination } from "../../../../../../types/AdminDestination";
import { AdminFontFamily } from "../../../../../../types/AdminFontFamily";
import { AdminVoiceExample } from "../../../../../../types/AdminVoiceExample";
import { UpdateAdminBrandKitRequestAppIcon } from "../../types/UpdateAdminBrandKitRequestAppIcon";
import { UpdateAdminBrandKitRequestLogo } from "../../types/UpdateAdminBrandKitRequestLogo";
export declare const UpdateAdminBrandKitRequest: core.serialization.Schema<serializers.admin.UpdateAdminBrandKitRequest.Raw, TrophyApi.admin.UpdateAdminBrandKitRequest>;
export declare namespace UpdateAdminBrandKitRequest {
    interface Raw {
        appName?: string | null;
        appUrl?: string | null;
        appDescription?: string | null;
        logo?: UpdateAdminBrandKitRequestLogo.Raw | null;
        appIcon?: UpdateAdminBrandKitRequestAppIcon.Raw | null;
        brandColor?: string | null;
        font?: AdminFontFamily.Raw | null;
        voiceExamples?: AdminVoiceExample.Raw[] | null;
        emoji?: boolean | null;
        neverSay?: string[] | null;
        userAttributes?: Record<string, string> | null;
        destinations?: AdminDestination.Raw[] | null;
        assets?: AdminAsset.Raw[] | null;
        billingUrl?: string | null;
    }
}

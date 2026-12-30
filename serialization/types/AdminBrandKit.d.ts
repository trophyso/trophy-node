import type * as TrophyApi from "../../api/index";
import * as core from "../../core";
import type * as serializers from "../index";
import { AdminAsset } from "./AdminAsset";
import { AdminBrandKitAppIcon } from "./AdminBrandKitAppIcon";
import { AdminBrandKitLogo } from "./AdminBrandKitLogo";
import { AdminDestination } from "./AdminDestination";
import { AdminFeature } from "./AdminFeature";
import { AdminFontFamily } from "./AdminFontFamily";
import { AdminVoiceExample } from "./AdminVoiceExample";
export declare const AdminBrandKit: core.serialization.ObjectSchema<serializers.AdminBrandKit.Raw, TrophyApi.AdminBrandKit>;
export declare namespace AdminBrandKit {
    interface Raw {
        appName: string;
        websiteUrl: string;
        appStoreUrl?: string | null;
        playStoreUrl?: string | null;
        appDescription?: string | null;
        logo?: AdminBrandKitLogo.Raw | null;
        appIcon?: AdminBrandKitAppIcon.Raw | null;
        brandColor: string;
        font: AdminFontFamily.Raw;
        voiceExamples: AdminVoiceExample.Raw[];
        emoji: boolean;
        additionalGuardrails?: string | null;
        features: AdminFeature.Raw[];
        userAttributes: Record<string, string>;
        destinations: AdminDestination.Raw[];
        assets: AdminAsset.Raw[];
        billingUrl?: string | null;
    }
}

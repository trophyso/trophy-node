import type * as TrophyApi from "../index";
/**
 * The organization's brand kit.
 */
export interface AdminBrandKit {
    /** The name of the app or platform. */
    appName: string;
    /** The URL of the app's website. */
    websiteUrl: string;
    /** The app's App Store URL, or `null` if not set. */
    appStoreUrl?: string;
    /** The app's Play Store URL, or `null` if not set. */
    playStoreUrl?: string;
    /** What the app is and who uses it, or `null` if not set. */
    appDescription?: string;
    /** Company logo used in emails, or `null` if none is set. */
    logo?: TrophyApi.AdminBrandKitLogo;
    /** App icon used in push notification previews, or `null` if none is set. */
    appIcon?: TrophyApi.AdminBrandKitAppIcon;
    /** Primary brand color as hex (`#RGB` or `#RRGGBB`), `rgb(r,g,b)`, or `rgba(r,g,b,a)`. */
    brandColor: string;
    font: TrophyApi.AdminFontFamily;
    /** Messages whose tone agents match. */
    voiceExamples: TrophyApi.AdminVoiceExample[];
    /** Whether agents can use emoji. */
    emoji: boolean;
    /** Limits on what agents can say, or `null` if not set. */
    additionalGuardrails?: string;
    /** The parts of the app people use. */
    features: TrophyApi.AdminFeature[];
    /** What user attributes mean, keyed by attribute key. */
    userAttributes: Record<string, string>;
    /** Pages agents can link to. */
    destinations: TrophyApi.AdminDestination[];
    /** Images agents can show in emails. */
    assets: TrophyApi.AdminAsset[];
    /** The URL where users manage their subscription, or `null` if not set. */
    billingUrl?: string;
}

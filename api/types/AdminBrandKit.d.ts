import type * as TrophyApi from "../index";
/**
 * The organization's brand kit.
 */
export interface AdminBrandKit {
    /** The name of the app or platform. */
    appName: string;
    /** The URL of the app or platform. */
    appUrl: string;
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
    /** Phrases agents never use. */
    neverSay: string[];
    /** What user attributes mean, keyed by attribute key. */
    userAttributes: Record<string, string>;
    /** Pages agents can link to. */
    destinations: TrophyApi.AdminDestination[];
    /** Images agents can show in emails. */
    assets: TrophyApi.AdminAsset[];
    /** The URL where users manage their subscription, or `null` if not set. */
    billingUrl?: string;
}

import type * as TrophyApi from "../../../../../../index";
/**
 * @example
 *     {
 *         appDescription: "A language learning app for adults.",
 *         neverSay: ["cheat"],
 *         destinations: [{
 *                 url: "https://app.example.com/lessons",
 *                 description: "Every lesson, for messages about learning."
 *             }]
 *     }
 *
 * @example
 *     {}
 */
export interface UpdateAdminBrandKitRequest {
    /** The name of the app or platform. */
    appName?: string;
    /** The URL of the app or platform. */
    appUrl?: string;
    /** What the app is and who uses it, or `null` to clear it. */
    appDescription?: string;
    /** Company logo, or `null` to clear it. */
    logo?: TrophyApi.admin.UpdateAdminBrandKitRequestLogo;
    /** App icon, or `null` to clear it. */
    appIcon?: TrophyApi.admin.UpdateAdminBrandKitRequestAppIcon;
    /** Primary brand color as hex (`#RGB` or `#RRGGBB`), `rgb(r,g,b)`, or `rgba(r,g,b,a)`. */
    brandColor?: string;
    font?: TrophyApi.AdminFontFamily;
    /** Messages whose tone agents match, replacing the current ones. */
    voiceExamples?: TrophyApi.AdminVoiceExample[];
    /** Whether agents can use emoji. */
    emoji?: boolean;
    /** Phrases agents never use, replacing the current ones. */
    neverSay?: string[];
    /** What user attributes mean, keyed by attribute key, replacing the current ones. */
    userAttributes?: Record<string, string>;
    /** Pages agents can link to, replacing the current ones. */
    destinations?: TrophyApi.AdminDestination[];
    /** Images agents can show in emails, replacing the current ones. */
    assets?: TrophyApi.AdminAsset[];
    /** The URL where users manage their subscription, or `null` to clear it. */
    billingUrl?: string;
}

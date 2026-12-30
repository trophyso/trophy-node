import type * as TrophyApi from "../index";
/**
 * A message that sounds like the app.
 */
export interface AdminVoiceExample {
    /** The channel the message is for. */
    channel: TrophyApi.AdminVoiceExampleChannel;
    /** The message. */
    text: string;
}

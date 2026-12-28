import type * as TrophyApi from "../index";
/**
 * The user's longest streak.
 */
export interface PersonalBestStreakResponse {
    /** The length of the streak. 0 if the user has never had one. */
    length: number;
    /** The frequency of the streak. */
    frequency: TrophyApi.StreakFrequency;
    /** The start date of the first period of the streak. */
    started?: string;
    /** The start date of the period the streak reached its length in. */
    periodStart?: string;
    /** The end date of the period the streak reached its length in. */
    periodEnd?: string;
    /** The timestamp the streak reached its length. Null for periods before 2025-11-25. */
    extended?: Date;
}

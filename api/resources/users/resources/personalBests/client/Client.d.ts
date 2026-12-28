import type { BaseClientOptions, BaseRequestOptions } from "../../../../../../BaseClient";
import { type NormalizedClientOptionsWithAuth } from "../../../../../../BaseClient";
import * as core from "../../../../../../core";
import * as TrophyApi from "../../../../../index";
export declare namespace PersonalBestsClient {
    type Options = BaseClientOptions;
    interface RequestOptions extends BaseRequestOptions {
    }
}
export declare class PersonalBestsClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<PersonalBestsClient.Options>;
    constructor(options: PersonalBestsClient.Options);
    /**
     * Get a user's longest streak.
     *
     * @param {string} id - ID of the user.
     * @param {PersonalBestsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.ForbiddenError}
     * @throws {@link TrophyApi.NotFoundError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.users.personalBests.streak("userId")
     */
    streak(id: string, requestOptions?: PersonalBestsClient.RequestOptions): core.HttpResponsePromise<TrophyApi.PersonalBestStreakResponse>;
    private __streak;
}

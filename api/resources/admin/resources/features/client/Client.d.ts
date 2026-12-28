import type { BaseClientOptions, BaseRequestOptions } from "../../../../../../BaseClient";
import { type NormalizedClientOptionsWithAuth } from "../../../../../../BaseClient";
import * as core from "../../../../../../core";
import * as TrophyApi from "../../../../../index";
export declare namespace FeaturesClient {
    type Options = BaseClientOptions;
    interface RequestOptions extends BaseRequestOptions {
    }
}
export declare class FeaturesClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<FeaturesClient.Options>;
    constructor(options: FeaturesClient.Options);
    /**
     * List features.
     *
     * @param {TrophyApi.admin.FeaturesListRequest} request
     * @param {FeaturesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.features.list({
     *         limit: 1,
     *         skip: 1
     *     })
     */
    list(request?: TrophyApi.admin.FeaturesListRequest, requestOptions?: FeaturesClient.RequestOptions): core.HttpResponsePromise<TrophyApi.ListFeaturesResponse>;
    private __list;
    /**
     * Create features.
     *
     * @param {TrophyApi.CreateFeaturesRequest} request
     * @param {FeaturesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.features.create([{
     *             name: "Quizzes",
     *             description: "Short quizzes that test what the user has learned.",
     *             metricIds: ["550e8400-e29b-41d4-a716-446655440000", "550e8400-e29b-41d4-a716-446655440001"],
     *             primaryMetricId: "550e8400-e29b-41d4-a716-446655440001"
     *         }, {
     *             name: "Study groups",
     *             description: "Groups where users study together."
     *         }])
     */
    create(request: TrophyApi.CreateFeaturesRequest, requestOptions?: FeaturesClient.RequestOptions): core.HttpResponsePromise<TrophyApi.CreateFeaturesResponse>;
    private __create;
    /**
     * Delete features by ID.
     *
     * @param {TrophyApi.admin.FeaturesDeleteRequest} request
     * @param {FeaturesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.features.delete({
     *         ids: ["880e8400-e29b-41d4-a716-446655440000", "880e8400-e29b-41d4-a716-446655440001"]
     *     })
     */
    delete(request?: TrophyApi.admin.FeaturesDeleteRequest, requestOptions?: FeaturesClient.RequestOptions): core.HttpResponsePromise<TrophyApi.DeleteFeaturesResponse>;
    private __delete;
    /**
     * Update features by ID. Fields you leave out don't change.
     *
     * @param {TrophyApi.UpdateFeaturesRequest} request
     * @param {FeaturesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.features.update([{
     *             id: "880e8400-e29b-41d4-a716-446655440000",
     *             description: "Five-question quizzes on each topic."
     *         }, {
     *             id: "880e8400-e29b-41d4-a716-446655440001",
     *             name: "Study circles"
     *         }])
     */
    update(request: TrophyApi.UpdateFeaturesRequest, requestOptions?: FeaturesClient.RequestOptions): core.HttpResponsePromise<TrophyApi.UpdateFeaturesResponse>;
    private __update;
    /**
     * Get a feature by ID.
     *
     * @param {string} id - The UUID of the feature to retrieve.
     * @param {FeaturesClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.NotFoundError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.features.get("880e8400-e29b-41d4-a716-446655440000")
     */
    get(id: string, requestOptions?: FeaturesClient.RequestOptions): core.HttpResponsePromise<TrophyApi.AdminFeature>;
    private __get;
}

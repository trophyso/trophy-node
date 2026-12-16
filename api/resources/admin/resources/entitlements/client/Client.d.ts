import type { BaseClientOptions, BaseRequestOptions } from "../../../../../../BaseClient";
import { type NormalizedClientOptionsWithAuth } from "../../../../../../BaseClient";
import * as core from "../../../../../../core";
import * as TrophyApi from "../../../../../index";
export declare namespace EntitlementsClient {
    type Options = BaseClientOptions;
    interface RequestOptions extends BaseRequestOptions {
    }
}
export declare class EntitlementsClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<EntitlementsClient.Options>;
    constructor(options: EntitlementsClient.Options);
    /**
     * List entitlements.
     *
     * @param {TrophyApi.admin.EntitlementsListRequest} request
     * @param {EntitlementsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.entitlements.list({
     *         limit: 1,
     *         skip: 1
     *     })
     */
    list(request?: TrophyApi.admin.EntitlementsListRequest, requestOptions?: EntitlementsClient.RequestOptions): core.HttpResponsePromise<TrophyApi.ListEntitlementsResponse>;
    private __list;
    /**
     * Create entitlements.
     *
     * @param {TrophyApi.CreateEntitlementsRequest} request
     * @param {EntitlementsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.entitlements.create([{
     *             key: "unlimited-exports",
     *             name: "Unlimited exports",
     *             description: "Export reports to CSV and PDF without monthly limits."
     *         }, {
     *             key: "priority-support",
     *             name: "Priority support"
     *         }])
     */
    create(request: TrophyApi.CreateEntitlementsRequest, requestOptions?: EntitlementsClient.RequestOptions): core.HttpResponsePromise<TrophyApi.CreateEntitlementsResponse>;
    private __create;
    /**
     * Delete entitlements by ID. Deleted entitlements are removed from any plans they were attached to.
     *
     * @param {TrophyApi.admin.EntitlementsDeleteRequest} request
     * @param {EntitlementsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.entitlements.delete({
     *         ids: ["660e8400-e29b-41d4-a716-446655440000", "660e8400-e29b-41d4-a716-446655440001"]
     *     })
     */
    delete(request?: TrophyApi.admin.EntitlementsDeleteRequest, requestOptions?: EntitlementsClient.RequestOptions): core.HttpResponsePromise<TrophyApi.DeleteEntitlementsResponse>;
    private __delete;
    /**
     * Update entitlements by ID. Fields you leave out don't change.
     *
     * @param {TrophyApi.UpdateEntitlementsRequest} request
     * @param {EntitlementsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.entitlements.update([{
     *             id: "660e8400-e29b-41d4-a716-446655440000",
     *             name: "Unlimited data exports",
     *             description: "Export CSV, PDF, and JSON reports."
     *         }, {
     *             id: "660e8400-e29b-41d4-a716-446655440001"
     *         }])
     */
    update(request: TrophyApi.UpdateEntitlementsRequest, requestOptions?: EntitlementsClient.RequestOptions): core.HttpResponsePromise<TrophyApi.UpdateEntitlementsResponse>;
    private __update;
    /**
     * Get an entitlement by ID.
     *
     * @param {string} id - The UUID of the entitlement to retrieve.
     * @param {EntitlementsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.NotFoundError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.entitlements.get("660e8400-e29b-41d4-a716-446655440000")
     */
    get(id: string, requestOptions?: EntitlementsClient.RequestOptions): core.HttpResponsePromise<TrophyApi.AdminEntitlement>;
    private __get;
}

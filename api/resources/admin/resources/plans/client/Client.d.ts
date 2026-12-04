import type { BaseClientOptions, BaseRequestOptions } from "../../../../../../BaseClient";
import { type NormalizedClientOptionsWithAuth } from "../../../../../../BaseClient";
import * as core from "../../../../../../core";
import * as TrophyApi from "../../../../../index";
export declare namespace PlansClient {
    type Options = BaseClientOptions;
    interface RequestOptions extends BaseRequestOptions {
    }
}
export declare class PlansClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<PlansClient.Options>;
    constructor(options: PlansClient.Options);
    /**
     * List plans that aren't archived, oldest first.
     *
     * @param {TrophyApi.admin.PlansListRequest} request
     * @param {PlansClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.plans.list({
     *         limit: 1,
     *         skip: 1
     *     })
     */
    list(request?: TrophyApi.admin.PlansListRequest, requestOptions?: PlansClient.RequestOptions): core.HttpResponsePromise<TrophyApi.ListPlansResponse>;
    private __list;
    /**
     * Create plans. A key that a plan that isn't archived has is an issue.
     *
     * @param {TrophyApi.CreatePlansRequest} request
     * @param {PlansClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.plans.create([{
     *             key: "pro",
     *             name: "Pro",
     *             price: 10,
     *             interval: "month"
     *         }, {
     *             key: "quarterly",
     *             name: "Quarterly",
     *             price: 25,
     *             interval: "month",
     *             intervalCount: 3,
     *             worth: 120
     *         }])
     */
    create(request: TrophyApi.CreatePlansRequest, requestOptions?: PlansClient.RequestOptions): core.HttpResponsePromise<TrophyApi.CreatePlansResponse>;
    private __create;
    /**
     * Delete plans by ID. A deleted plan is archived: its key can be used by a new plan, and subscriptions to it have no plan.
     *
     * @param {TrophyApi.admin.PlansDeleteRequest} request
     * @param {PlansClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.plans.delete({
     *         ids: ["550e8400-e29b-41d4-a716-446655440000", "550e8400-e29b-41d4-a716-446655440001"]
     *     })
     */
    delete(request?: TrophyApi.admin.PlansDeleteRequest, requestOptions?: PlansClient.RequestOptions): core.HttpResponsePromise<TrophyApi.DeletePlansResponse>;
    private __delete;
    /**
     * Update plans by ID. Fields left out stay as they are. `null` clears `price` or `worth`, or `interval` with its `intervalCount`. Setting an interval sets `intervalCount` to 1 unless it's given. `key` can't be changed.
     *
     * @param {TrophyApi.UpdatePlansRequest} request
     * @param {PlansClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.plans.update([{
     *             id: "550e8400-e29b-41d4-a716-446655440000",
     *             name: "Pro (annual)",
     *             price: 100,
     *             interval: "year"
     *         }, {
     *             id: "550e8400-e29b-41d4-a716-446655440001"
     *         }])
     *
     * @example
     *     await client.admin.plans.update([{
     *             id: "550e8400-e29b-41d4-a716-446655440000"
     *         }])
     */
    update(request: TrophyApi.UpdatePlansRequest, requestOptions?: PlansClient.RequestOptions): core.HttpResponsePromise<TrophyApi.UpdatePlansResponse>;
    private __update;
    /**
     * Get a plan by ID.
     *
     * @param {string} id - The UUID of the plan to retrieve.
     * @param {PlansClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.NotFoundError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.plans.get("550e8400-e29b-41d4-a716-446655440000")
     */
    get(id: string, requestOptions?: PlansClient.RequestOptions): core.HttpResponsePromise<TrophyApi.AdminPlan>;
    private __get;
}

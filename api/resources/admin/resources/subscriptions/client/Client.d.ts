import type { BaseClientOptions, BaseRequestOptions } from "../../../../../../BaseClient";
import { type NormalizedClientOptionsWithAuth } from "../../../../../../BaseClient";
import * as core from "../../../../../../core";
import * as TrophyApi from "../../../../../index";
export declare namespace SubscriptionsClient {
    type Options = BaseClientOptions;
    interface RequestOptions extends BaseRequestOptions {
    }
}
export declare class SubscriptionsClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<SubscriptionsClient.Options>;
    constructor(options: SubscriptionsClient.Options);
    /**
     * List a user's subscriptions.
     *
     * @param {TrophyApi.admin.SubscriptionsListRequest} request
     * @param {SubscriptionsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.NotFoundError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.subscriptions.list({
     *         userId: "user-123",
     *         limit: 1,
     *         skip: 1
     *     })
     */
    list(request: TrophyApi.admin.SubscriptionsListRequest, requestOptions?: SubscriptionsClient.RequestOptions): core.HttpResponsePromise<TrophyApi.ListSubscriptionsResponse>;
    private __list;
    /**
     * Create or replace subscriptions, each matched by `userId` and `key`. Send the whole subscription each time: fields you leave out reset to their defaults.
     *
     * @param {TrophyApi.SetSubscriptionsRequest} request
     * @param {SubscriptionsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.subscriptions.set([{
     *             userId: "user-123",
     *             key: "sub_1QxYz",
     *             plan: "pro",
     *             status: "trialing",
     *             product: "pro_monthly",
     *             startedAt: "2026-09-10T09:00:00Z",
     *             trialEndsAt: "2026-09-17T09:00:00Z",
     *             periodEndsAt: "2026-09-17T09:00:00Z"
     *         }])
     *
     * @example
     *     await client.admin.subscriptions.set([{
     *             userId: "user-123",
     *             key: "sub_1QxYz",
     *             plan: "pro",
     *             status: "active",
     *             product: "pro_monthly",
     *             currency: "USD",
     *             startedAt: "2026-09-10T09:00:00Z",
     *             trialEndsAt: "2026-09-17T09:00:00Z",
     *             periodEndsAt: "2026-12-17T09:00:00Z",
     *             amount: 9.99
     *         }])
     *
     * @example
     *     await client.admin.subscriptions.set([{
     *             userId: "user-123",
     *             key: "sub_1QxYz",
     *             plan: "pro",
     *             status: "active",
     *             willRenew: false,
     *             periodEndsAt: "2026-12-17T09:00:00Z"
     *         }])
     *
     * @example
     *     await client.admin.subscriptions.set([{
     *             userId: "user-123",
     *             key: "order_8812",
     *             plan: "lifetime",
     *             status: "active",
     *             currency: "USD",
     *             amount: 199
     *         }])
     */
    set(request: TrophyApi.SetSubscriptionsRequest, requestOptions?: SubscriptionsClient.RequestOptions): core.HttpResponsePromise<TrophyApi.SetSubscriptionsResponse>;
    private __set;
    /**
     * Delete subscriptions by ID. Subscriptions from Stripe or RevenueCat are read-only, so each of their IDs is returned as an issue.
     *
     * @param {TrophyApi.admin.SubscriptionsDeleteRequest} request
     * @param {SubscriptionsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.subscriptions.delete({
     *         ids: ["3c2b1a0f-9e8d-4c7b-a6f5-e4d3c2b1a0f9", "550e8400-e29b-41d4-a716-446655440001"]
     *     })
     */
    delete(request?: TrophyApi.admin.SubscriptionsDeleteRequest, requestOptions?: SubscriptionsClient.RequestOptions): core.HttpResponsePromise<TrophyApi.DeleteSubscriptionsResponse>;
    private __delete;
}

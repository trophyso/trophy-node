import type { BaseClientOptions, BaseRequestOptions } from "../../../../../../BaseClient";
import { type NormalizedClientOptionsWithAuth } from "../../../../../../BaseClient";
import * as core from "../../../../../../core";
import * as TrophyApi from "../../../../../index";
export declare namespace BrandKitClient {
    type Options = BaseClientOptions;
    interface RequestOptions extends BaseRequestOptions {
    }
}
export declare class BrandKitClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<BrandKitClient.Options>;
    constructor(options: BrandKitClient.Options);
    /**
     * Get the brand kit.
     *
     * @param {BrandKitClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.brandKit.get()
     */
    get(requestOptions?: BrandKitClient.RequestOptions): core.HttpResponsePromise<TrophyApi.AdminBrandKit>;
    private __get;
    /**
     * Update the brand kit.
     *
     * @param {TrophyApi.admin.UpdateAdminBrandKitRequest} request
     * @param {BrandKitClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.brandKit.update({
     *         appDescription: "A language learning app for adults.",
     *         additionalGuardrails: "Never compare us to other language apps.",
     *         destinations: [{
     *                 url: "https://app.example.com/lessons",
     *                 description: "Every lesson, for messages about learning."
     *             }]
     *     })
     *
     * @example
     *     await client.admin.brandKit.update()
     */
    update(request?: TrophyApi.admin.UpdateAdminBrandKitRequest, requestOptions?: BrandKitClient.RequestOptions): core.HttpResponsePromise<TrophyApi.AdminBrandKit>;
    private __update;
}

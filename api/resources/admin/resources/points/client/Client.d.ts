import type { BaseClientOptions, BaseRequestOptions } from "../../../../../../BaseClient";
import { type NormalizedClientOptionsWithAuth } from "../../../../../../BaseClient";
import * as core from "../../../../../../core";
import * as TrophyApi from "../../../../../index";
import { BoostsClient } from "../resources/boosts/client/Client";
import { LevelsClient } from "../resources/levels/client/Client";
import { SystemsClient } from "../resources/systems/client/Client";
import { TriggersClient } from "../resources/triggers/client/Client";
export declare namespace PointsClient {
    type Options = BaseClientOptions;
    interface RequestOptions extends BaseRequestOptions {
    }
}
export declare class PointsClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<PointsClient.Options>;
    protected _systems: SystemsClient | undefined;
    protected _boosts: BoostsClient | undefined;
    protected _levels: LevelsClient | undefined;
    protected _triggers: TriggersClient | undefined;
    constructor(options: PointsClient.Options);
    get systems(): SystemsClient;
    get boosts(): BoostsClient;
    get levels(): LevelsClient;
    get triggers(): TriggersClient;
    /**
     * Set users' totals in points systems.
     *
     * @param {TrophyApi.admin.SetPointsTotalsRequest} request
     * @param {PointsClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link TrophyApi.UnauthorizedError}
     * @throws {@link TrophyApi.UnprocessableEntityError}
     *
     * @example
     *     await client.admin.points.setTotals({
     *         totals: [{
     *                 user: {
     *                     id: "user-123",
     *                     email: "user@example.com",
     *                     tz: "Europe/London"
     *                 },
     *                 systemId: "0040fe51-6bce-4b44-b0ad-bddc4e123534",
     *                 total: 1200
     *             }, {
     *                 user: {
     *                     id: "user-456"
     *                 },
     *                 systemId: "0040fe51-6bce-4b44-b0ad-bddc4e123534",
     *                 total: 300
     *             }]
     *     })
     */
    setTotals(request: TrophyApi.admin.SetPointsTotalsRequest, requestOptions?: PointsClient.RequestOptions): core.HttpResponsePromise<TrophyApi.SetPointsTotalsResponse>;
    private __setTotals;
}

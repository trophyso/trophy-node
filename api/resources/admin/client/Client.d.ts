import type { BaseClientOptions } from "../../../../BaseClient";
import { type NormalizedClientOptionsWithAuth } from "../../../../BaseClient";
import { AchievementsClient } from "../resources/achievements/client/Client";
import { ApplicationApiKeysClient } from "../resources/applicationApiKeys/client/Client";
import { AttributesClient } from "../resources/attributes/client/Client";
import { EnvironmentsClient } from "../resources/environments/client/Client";
import { LeaderboardsClient } from "../resources/leaderboards/client/Client";
import { MetricsClient } from "../resources/metrics/client/Client";
import { PlansClient } from "../resources/plans/client/Client";
import { PointsClient } from "../resources/points/client/Client";
import { RewardsClient } from "../resources/rewards/client/Client";
import { SettingsClient } from "../resources/settings/client/Client";
import { StreaksClient } from "../resources/streaks/client/Client";
import { SubscriptionsClient } from "../resources/subscriptions/client/Client";
import { TenantsClient } from "../resources/tenants/client/Client";
export declare namespace AdminClient {
    type Options = BaseClientOptions;
}
export declare class AdminClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<AdminClient.Options>;
    protected _attributes: AttributesClient | undefined;
    protected _achievements: AchievementsClient | undefined;
    protected _rewards: RewardsClient | undefined;
    protected _metrics: MetricsClient | undefined;
    protected _plans: PlansClient | undefined;
    protected _subscriptions: SubscriptionsClient | undefined;
    protected _leaderboards: LeaderboardsClient | undefined;
    protected _streaks: StreaksClient | undefined;
    protected _settings: SettingsClient | undefined;
    protected _applicationApiKeys: ApplicationApiKeysClient | undefined;
    protected _environments: EnvironmentsClient | undefined;
    protected _tenants: TenantsClient | undefined;
    protected _points: PointsClient | undefined;
    constructor(options: AdminClient.Options);
    get attributes(): AttributesClient;
    get achievements(): AchievementsClient;
    get rewards(): RewardsClient;
    get metrics(): MetricsClient;
    get plans(): PlansClient;
    get subscriptions(): SubscriptionsClient;
    get leaderboards(): LeaderboardsClient;
    get streaks(): StreaksClient;
    get settings(): SettingsClient;
    get applicationApiKeys(): ApplicationApiKeysClient;
    get environments(): EnvironmentsClient;
    get tenants(): TenantsClient;
    get points(): PointsClient;
}

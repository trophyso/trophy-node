"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tenants = exports.subscriptions = exports.streaks = exports.settings = exports.rewards = exports.points = exports.plans = exports.metrics = exports.leaderboards = exports.features = exports.environments = exports.entitlements = exports.brandKit = exports.attributes = exports.applicationApiKeys = exports.achievements = void 0;
exports.achievements = __importStar(require("./achievements"));
__exportStar(require("./achievements/client/requests"), exports);
exports.applicationApiKeys = __importStar(require("./applicationApiKeys"));
__exportStar(require("./applicationApiKeys/client/requests"), exports);
exports.attributes = __importStar(require("./attributes"));
__exportStar(require("./attributes/client/requests"), exports);
exports.brandKit = __importStar(require("./brandKit"));
__exportStar(require("./brandKit/client/requests"), exports);
__exportStar(require("./brandKit/types"), exports);
exports.entitlements = __importStar(require("./entitlements"));
__exportStar(require("./entitlements/client/requests"), exports);
exports.environments = __importStar(require("./environments"));
exports.features = __importStar(require("./features"));
__exportStar(require("./features/client/requests"), exports);
exports.leaderboards = __importStar(require("./leaderboards"));
__exportStar(require("./leaderboards/client/requests"), exports);
exports.metrics = __importStar(require("./metrics"));
__exportStar(require("./metrics/client/requests"), exports);
__exportStar(require("./metrics/types"), exports);
exports.plans = __importStar(require("./plans"));
__exportStar(require("./plans/client/requests"), exports);
exports.points = __importStar(require("./points"));
__exportStar(require("./points/client/requests"), exports);
__exportStar(require("./points/types"), exports);
exports.rewards = __importStar(require("./rewards"));
__exportStar(require("./rewards/client/requests"), exports);
exports.settings = __importStar(require("./settings"));
__exportStar(require("./settings/client/requests"), exports);
exports.streaks = __importStar(require("./streaks"));
__exportStar(require("./streaks/client/requests"), exports);
__exportStar(require("./streaks/types"), exports);
exports.subscriptions = __importStar(require("./subscriptions"));
__exportStar(require("./subscriptions/client/requests"), exports);
exports.tenants = __importStar(require("./tenants"));
__exportStar(require("./tenants/client/requests"), exports);

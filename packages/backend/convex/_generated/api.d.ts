/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as env from "../env.js";
import type * as healthCheck from "../healthCheck.js";
import type * as http from "../http.js";
import type * as imageLifecycle from "../imageLifecycle.js";
import type * as lib_demoProjects from "../lib/demoProjects.js";
import type * as lib_imagePolicy from "../lib/imagePolicy.js";
import type * as lib_projectFields from "../lib/projectFields.js";
import type * as lib_rateLimits from "../lib/rateLimits.js";
import type * as lib_storage from "../lib/storage.js";
import type * as notifications from "../notifications.js";
import type * as privateData from "../privateData.js";
import type * as projects from "../projects.js";
import type * as r2 from "../r2.js";
import type * as sendEmails from "../sendEmails.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  env: typeof env;
  healthCheck: typeof healthCheck;
  http: typeof http;
  imageLifecycle: typeof imageLifecycle;
  "lib/demoProjects": typeof lib_demoProjects;
  "lib/imagePolicy": typeof lib_imagePolicy;
  "lib/projectFields": typeof lib_projectFields;
  "lib/rateLimits": typeof lib_rateLimits;
  "lib/storage": typeof lib_storage;
  notifications: typeof notifications;
  privateData: typeof privateData;
  projects: typeof projects;
  r2: typeof r2;
  sendEmails: typeof sendEmails;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  betterAuth: import("@convex-dev/better-auth/_generated/component.js").ComponentApi<"betterAuth">;
  resend: import("@convex-dev/resend/_generated/component.js").ComponentApi<"resend">;
  r2: import("@convex-dev/r2/_generated/component.js").ComponentApi<"r2">;
  rateLimiter: import("@convex-dev/rate-limiter/_generated/component.js").ComponentApi<"rateLimiter">;
};

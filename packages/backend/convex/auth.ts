import {
  createClient,
  type AuthFunctions,
  type GenericCtx,
} from "@convex-dev/better-auth";
import { requireActionCtx } from "@convex-dev/better-auth/utils";
import { convex } from "@convex-dev/better-auth/plugins";
import { appConfig } from "@my-better-t-app/config/app";
import { betterAuth } from "better-auth";

import type { DataModel } from "./_generated/dataModel";

import { components, internal } from "./_generated/api";
import { query } from "./_generated/server";
import { authRateLimits } from "./lib/rateLimits";
import authConfig from "./auth.config";
import { authEnv, socialProviders } from "./env";

const authFunctions: AuthFunctions = internal.auth;
export const authComponent = createClient<DataModel>(components.betterAuth, {
  authFunctions,
  triggers: {
    user: {
      onDelete: async (ctx, user) => {
        await ctx.scheduler.runAfter(0, internal.projects.purgeAccount, {
          ownerId: user._id,
        });
        await ctx.scheduler.runAfter(0, internal.imageLifecycle.purgeAccount, {
          ownerId: user._id,
          avatar: user.image ?? undefined,
        });
      },
    },
  },
});

export const { onDelete } = authComponent.triggersApi();

function createAuth(ctx: GenericCtx<DataModel>) {
  const env = authEnv();
  return betterAuth({
    appName: appConfig.name,
    baseURL: env.BETTER_AUTH_URL ?? env.SITE_URL,
    secret: env.BETTER_AUTH_SECRET,
    trustedOrigins: [env.SITE_URL],
    database: authComponent.adapter(ctx),
    hooks: { before: authRateLimits(ctx) },
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) => {
        const actionCtx = requireActionCtx(ctx);
        await actionCtx.runAction(internal.sendEmails.sendResetPasswordEmail, {
          to: user.email,
          url,
        });
      },
    },
    emailVerification: {
      sendVerificationEmail: async ({ user, url }) => {
        const actionCtx = requireActionCtx(ctx);
        await actionCtx.runAction(internal.sendEmails.sendVerificationEmail, {
          to: user.email,
          url,
        });
      },
    },
    user: {
      changeEmail: {
        enabled: true,
        updateEmailWithoutVerification: true,
      },
      deleteUser: {
        enabled: true,
      },
    },
    socialProviders: socialProviders(),
    plugins: [
      convex({
        authConfig,
        jwksRotateOnTokenGenerationError: true,
      }),
    ],
  });
}

export { createAuth };

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    return await authComponent.safeGetAuthUser(ctx);
  },
});

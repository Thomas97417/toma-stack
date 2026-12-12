import {
  createClient,
  type AuthFunctions,
  type GenericCtx,
} from "@convex-dev/better-auth";
import { requireActionCtx } from "@convex-dev/better-auth/utils";
import { convex } from "@convex-dev/better-auth/plugins";
import { betterAuth } from "better-auth";

import type { DataModel } from "./_generated/dataModel";

import { components, internal } from "./_generated/api";
import { query } from "./_generated/server";
import { authRateLimits } from "./lib/rateLimits";
import authConfig from "./auth.config";
import {
  SITE_URL,
  EMAIL_FROM,
  GITHUB_CLIENT_ID,
  GITHUB_CLIENT_SECRET,
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  BETTER_AUTH_URL,
} from "./env";

const authFunctions: AuthFunctions = internal.auth;
export const authComponent = createClient<DataModel>(components.betterAuth, {
  authFunctions,
  triggers: {
    user: {
      onDelete: async (ctx, user) => {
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
  return betterAuth({
    baseURL: BETTER_AUTH_URL,
    trustedOrigins: [SITE_URL],
    database: authComponent.adapter(ctx),
    hooks: { before: authRateLimits(ctx) },
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      sendResetPassword: async ({ user, url }) => {
        const actionCtx = requireActionCtx(ctx);
        await actionCtx.runAction(internal.sendEmails.sendResetPasswordEmail, {
          from: EMAIL_FROM,
          to: user.email,
          url,
        });
      },
    },
    emailVerification: {
      sendVerificationEmail: async ({ user, url }) => {
        const actionCtx = requireActionCtx(ctx);
        await actionCtx.runAction(internal.sendEmails.sendVerificationEmail, {
          from: EMAIL_FROM,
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
    socialProviders: {
      github: {
        clientId: GITHUB_CLIENT_ID,
        clientSecret: GITHUB_CLIENT_SECRET,
      },
      google: {
        prompt: "select_account",
        clientId: GOOGLE_CLIENT_ID,
        clientSecret: GOOGLE_CLIENT_SECRET,
      },
    },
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

import { appConfig } from "@my-better-t-app/config/app";
import {
  authSchema,
  emailSchema,
  providerSchema,
  storageSchema,
} from "@my-better-t-app/env/backend";
import { ConvexError } from "convex/values";
import type { z } from "zod";
import { query } from "./_generated/server";

// Convex resolves process.env[key] even when `key in process.env` is false.
// Give Zod a plain object containing only the fields for this service.
function parseEnv<T extends z.ZodObject>(schema: T) {
  const entries = Object.keys(schema.shape).map((key) => [key, process.env[key]]);
  return schema.safeParse(Object.fromEntries(entries));
}

// Validate at point of use so an empty deployment can run dev:setup.
function required<T extends z.ZodObject>(schema: T): z.output<T> {
  const result = parseEnv(schema);
  if (result.success) return result.data;
  const fields = result.error.issues.map((issue) => issue.path.join("."));
  throw new Error(`Missing or invalid Convex variables: ${fields.join(", ")}`);
}

export function authEnv() {
  const env = required(authSchema);
  return { ...env, SITE_URL: new URL(env.SITE_URL).origin };
}

export function emailEnv() {
  return required(emailSchema);
}

export function socialProviders() {
  const github = providerSchema.safeParse({
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
  });
  const google = providerSchema.safeParse({
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  });
  return {
    ...(appConfig.features.githubAuth &&
      github.success && { github: github.data }),
    ...(appConfig.features.googleAuth &&
      google.success && {
        google: { ...google.data, prompt: "select_account" as const },
      }),
  };
}

function uploadsEnabled() {
  return appConfig.features.uploads && parseEnv(storageSchema).success;
}

export function requireUploads() {
  if (!uploadsEnabled()) throw new ConvexError("UploadsDisabled");
}

// The only information about deployment configuration sent to the browser.
export const getFeatures = query({
  args: {},
  handler: () => {
    const providers = socialProviders();
    return {
      googleAuth: Boolean(providers.google),
      githubAuth: Boolean(providers.github),
      uploads: uploadsEnabled(),
    };
  },
});

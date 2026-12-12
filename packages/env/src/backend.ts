import { z } from "zod";
import { httpUrl } from "./url";

const value = z.string().trim().min(1);

export const authSchema = z.object({
  SITE_URL: httpUrl,
  BETTER_AUTH_URL: z.preprocess(
    (url) => (url === "" ? undefined : url),
    httpUrl.optional(),
  ),
  BETTER_AUTH_SECRET: z.string().min(32),
});

export const emailSchema = z.object({
  RESEND_API_KEY: value,
  EMAIL_FROM: value,
});

export const providerSchema = z.object({
  clientId: value,
  clientSecret: value,
});

export const storageSchema = z.object({
  R2_BUCKET: value,
  R2_ENDPOINT: httpUrl,
  R2_ACCESS_KEY_ID: value,
  R2_SECRET_ACCESS_KEY: value,
});

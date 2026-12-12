import { z } from "zod";
import { httpUrl } from "./url";

const value = z.string().trim().min(1);
const emailAddress = z.email();

export const authSchema = z.object({
  SITE_URL: httpUrl,
  BETTER_AUTH_URL: z.preprocess(
    (url) => (url === "" ? undefined : url),
    httpUrl.optional(),
  ),
  BETTER_AUTH_SECRET: z.string().refine((secret) => secret.trim().length >= 32),
});

export const emailSchema = z.object({
  SITE_URL: httpUrl.optional(),
  RESEND_API_KEY: value,
  // Resend accepts either a mailbox or a name followed by <mailbox>.
  EMAIL_FROM: value.refine((sender) => {
    const mailbox = /^[^<>\r\n]+<([^<>\r\n]+)>$/.exec(sender)?.[1];
    return emailAddress.safeParse(mailbox ?? sender).success;
  }),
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

"use node";

import { Resend } from "@convex-dev/resend";
import { v } from "convex/values";
import { renderAccountEmail, type AccountEmailKind } from "../emails/account";
import { components } from "./_generated/api";
import { internalAction } from "./_generated/server";
import { emailEnv } from "./env";

function accountEmail(kind: AccountEmailKind) {
  return internalAction({
    args: { to: v.string(), url: v.string() },
    handler: async (ctx, { to, url }) => {
      const { RESEND_API_KEY, EMAIL_FROM, SITE_URL } = emailEnv();
      const resend = new Resend(components.resend, {
        apiKey: RESEND_API_KEY,
        testMode: false,
      });
      const message = await renderAccountEmail(kind, url, SITE_URL);
      await resend.sendEmail(ctx, { from: EMAIL_FROM, to, ...message });
    },
  });
}

export const sendVerificationEmail = accountEmail("verify");
export const sendResetPasswordEmail = accountEmail("reset");

import { MINUTE, RateLimiter } from "@convex-dev/rate-limiter";
import { requireRunMutationCtx } from "@convex-dev/better-auth/utils";
import type { GenericCtx } from "@convex-dev/better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { components } from "../_generated/api";
import type { DataModel } from "../_generated/dataModel";

export const rateLimiter = new RateLimiter(components.rateLimiter, {
  upload: { kind: "token bucket", rate: 10, period: MINUTE, capacity: 5 },
  signIn: { kind: "token bucket", rate: 10, period: MINUTE, capacity: 10 },
  email: { kind: "token bucket", rate: 3, period: 15 * MINUTE, capacity: 3 },
  emailGlobal: { kind: "token bucket", rate: 60, period: MINUTE, capacity: 20 },
});

const emailPaths = new Set([
  "/sign-up/email",
  "/send-verification-email",
  "/request-password-reset",
  "/change-email",
]);

async function addressKey(email: string) {
  const bytes = new TextEncoder().encode(email.trim().toLowerCase());
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

function tooManyRequests(retryAfter: number): never {
  const seconds = Math.max(1, Math.ceil(retryAfter / 1000));
  throw new APIError(
    "TOO_MANY_REQUESTS",
    {
      message: `Too many requests. Try again in ${seconds} seconds.`,
    },
    { "Retry-After": String(seconds) },
  );
}

export function authRateLimits(ctx: GenericCtx<DataModel>) {
  return createAuthMiddleware(async ({ path, body }) => {
    const signIn = path === "/sign-in/email";
    if (!signIn && !emailPaths.has(path)) return;
    const email = path === "/change-email" ? body?.newEmail : body?.email;
    if (typeof email !== "string" || !email.trim()) return;

    // Apply the same rules before looking up an account, even for unknown emails.
    const writer = requireRunMutationCtx(ctx);
    const key = await addressKey(email);
    const result = await rateLimiter.limit(
      writer,
      signIn ? "signIn" : "email",
      { key },
    );
    if (!result.ok) tooManyRequests(result.retryAfter);
    if (!signIn) {
      const global = await rateLimiter.limit(writer, "emailGlobal");
      if (!global.ok) tooManyRequests(global.retryAfter);
    }
  });
}

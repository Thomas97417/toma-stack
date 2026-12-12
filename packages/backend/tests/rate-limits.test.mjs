import { expect, test } from "bun:test";
import { calculateRateLimit } from "@convex-dev/rate-limiter";
import { authRateLimits, rateLimiter } from "../convex/lib/rateLimits";

// Keep counters in memory, using the component's own token bucket calculation.
function authFixture() {
  const counters = new Map();
  const before = authRateLimits({
    async runMutation(_ref, { name, key, config }) {
      const id = name + ":" + key;
      const result = calculateRateLimit(counters.get(id), config, 0, 1);
      if (result.retryAfter)
        return { ok: false, retryAfter: result.retryAfter };
      counters.set(id, result);
      return { ok: true };
    },
  });
  return {
    counters,
    request: (path, body) => before({ path, body, context: {} }),
  };
}

test("email flows share a case-insensitive recipient limit and return Retry-After", async () => {
  const { request, counters } = authFixture();
  const email = "person@example.org";
  await request("/sign-up/email", { email });
  await request("/request-password-reset", { email });
  await request("/change-email", { newEmail: email });
  await expect(
    request("/send-verification-email", { email: email.toUpperCase() }),
  ).rejects.toMatchObject({
    statusCode: 429,
    headers: { "Retry-After": "300" },
  });
  expect([...counters.keys()].join()).not.toContain(email);
  await request("/sign-in/email", { email });
  await request("/send-verification-email", { email: "other@example.org" });
});

test("applies a shared email limit across recipients without charging session checks", async () => {
  const { request, counters } = authFixture();
  await request("/get-session");
  await request("/convex/token");
  expect(counters.size).toBe(0);
  for (let i = 0; i < rateLimiter.limits.emailGlobal.capacity; i++) {
    await request("/request-password-reset", { email: `user${i}@example.org` });
  }
  await expect(
    request("/sign-up/email", { email: "next@example.org" }),
  ).rejects.toMatchObject({ statusCode: 429 });
});

test("login attempts are limited independently for each email", async () => {
  const { request } = authFixture();
  const path = "/sign-in/email";
  const email = "person@example.org";
  for (let i = 0; i < rateLimiter.limits.signIn.capacity; i++) {
    await request(path, { email });
  }
  await expect(request(path, { email })).rejects.toMatchObject({
    statusCode: 429,
  });
  await request(path, { email: "someone@example.org" });
});

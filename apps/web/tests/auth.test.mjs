import assert from "node:assert/strict";
import { after, before, test } from "node:test";

// Exercise the compiled Start handler, including its server/client transforms.
// Install the stub before loading Better Auth so tests never call a deployment.
const calls = [];
const originalFetch = globalThis.fetch;
let app;
after(() => {
  globalThis.fetch = originalFetch;
});
before(async () => {
  globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    const path = new URL(request.url).pathname;
    calls.push(path);
    if (path !== "/api/auth/convex/token")
      throw new Error("Unexpected request");
    if (request.headers.get("cookie")?.endsWith("=active")) {
      return Response.json({ token: "test-token" });
    }
    return Response.json({ message: "No session" }, { status: 401 });
  };
  app = (await import("../dist/server/server.js")).default;
});

async function load(path, cookie = "") {
  calls.length = 0;
  const request = new Request(new URL(path, "http://localhost:3001"), {
    headers: { accept: "text/html", cookie },
  });
  const response = await app.fetch(request);
  await response.text();
  return response;
}

function assertRedirect(response, path) {
  assert.ok(response.status >= 300 && response.status < 400);
  assert.equal(
    new URL(response.headers.get("location"), "http://localhost").pathname,
    path,
  );
}

test("public requests without a session never ask Convex for a token", async () => {
  for (const path of ["/", "/sign-in", "/sign-up", "/forgot-password"]) {
    assert.equal((await load(path, "theme=dark")).status, 200);
    assert.deepEqual(calls, []);
  }
});

test("anonymous visits to private pages redirect without a token request", async () => {
  for (const path of ["/dashboard", "/settings", "/upload"]) {
    assertRedirect(await load(path), path === "/dashboard" ? "/" : "/sign-in");
    assert.deepEqual(calls, []);
  }
});

test("session checks are isolated per request, including secure cookies", async () => {
  assertRedirect(
    await load("/sign-in", "__Secure-better-auth.session_token=active"),
    "/dashboard",
  );
  assert.deepEqual(calls, ["/api/auth/convex/token"]);
  assert.equal(
    (await load("/settings", "better-auth.session_token=active")).status,
    200,
  );
  assert.deepEqual(calls, ["/api/auth/convex/token"]);
  assertRedirect(
    await load("/settings", "better-auth.session_token=expired"),
    "/sign-in",
  );
  assert.deepEqual(calls, ["/api/auth/convex/token"]);
});

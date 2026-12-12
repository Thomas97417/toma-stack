import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";
import { httpUrl } from "./url";

export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_CONVEX_URL: httpUrl,
    VITE_CONVEX_SITE_URL: httpUrl,
    VITE_SITE_URL: httpUrl.optional(),
    VITE_PUBLIC_POSTHOG_KEY: z.string().trim().min(1).optional(),
    VITE_PUBLIC_POSTHOG_HOST: httpUrl.optional(),
  },
  runtimeEnv: (import.meta as ImportMeta & { env: Record<string, string> }).env,
  emptyStringAsUndefined: true,
});

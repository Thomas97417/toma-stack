import { appConfig } from "@my-better-t-app/config/app";
import { env } from "@my-better-t-app/env/web";

export { appConfig };

export const setupGuideUrl = appConfig.repositoryUrl
  ? `${appConfig.repositoryUrl}#readme`
  : null;

export const analytics =
  appConfig.features.analytics &&
  env.VITE_PUBLIC_POSTHOG_KEY &&
  env.VITE_PUBLIC_POSTHOG_HOST
    ? {
        apiKey: env.VITE_PUBLIC_POSTHOG_KEY,
        options: {
          api_host: env.VITE_PUBLIC_POSTHOG_HOST,
          defaults: "2026-01-30" as const,
        },
      }
    : null;

export function pageMeta(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — ${appConfig.name}` },
      { name: "description", content: description },
    ],
  };
}

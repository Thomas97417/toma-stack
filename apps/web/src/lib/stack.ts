import { useFeatures } from "@/hooks/use-features";
import { analytics, appConfig } from "./app";

const providerList = new Intl.ListFormat(appConfig.language, {
  type: "disjunction",
});

export function useTools() {
  const { googleAuth, githubAuth, uploads } = useFeatures();
  const providers = ["email and password"];
  if (googleAuth) providers.push("Google");
  if (githubAuth) providers.push("GitHub");

  return [
    {
      name: "TanStack Start",
      icon: "tanstack",
      description:
        "File-based routing, server rendering, and type-safe data loading for React.",
      url: "https://tanstack.com/start",
    },
    {
      name: "Convex",
      service: "Database",
      icon: "convex",
      description:
        "A reactive database that keeps your app in sync as your data changes.",
      url: "https://docs.convex.dev",
    },
    {
      name: "Better Auth",
      service: "Authentication",
      icon: "better-auth_light",
      description: `Sign in with ${providerList.format(providers)}.`,
      url: "https://www.better-auth.com/docs",
    },
    {
      name: "Cloudflare R2",
      enabled: uploads,
      service: "Storage",
      icon: "cloudflare",
      description:
        "S3-compatible storage for images, avatars, and other files.",
      url: "https://developers.cloudflare.com/r2/",
    },
    {
      name: "PostHog",
      enabled: !!analytics,
      service: "Analytics",
      icon: "posthog",
      description:
        "Understand how people use your app with analytics and session replay.",
      url: "https://posthog.com/docs",
    },
    {
      name: "Tailwind + shadcn/ui",
      icon: "tailwindcss",
      description:
        "Style accessible components with utility classes and shared theme colors.",
      url: "https://tailwindcss.com/docs",
    },
  ].filter((tool) => tool.enabled !== false);
}

export const foundations = [
  { name: "React 19", icon: "react_light" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Bun", icon: "bun" },
  { name: "Turborepo", icon: "turborepo-icon-light" },
];

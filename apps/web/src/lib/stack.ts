import { m } from "@/paraglide/messages.js";
import { useFeatures } from "@/hooks/use-features";
import { getLocale } from "@/paraglide/runtime.js";
import { analytics } from "./app";

export function useTools() {
  const providerList = new Intl.ListFormat(getLocale(), { type: "disjunction" });
  const { googleAuth, githubAuth, uploads } = useFeatures();
  const providers: string[] = [m.stack_email_and_password()];
  if (googleAuth) providers.push("Google");
  if (githubAuth) providers.push("GitHub");

  return [
    {
      name: "TanStack Start",
      icon: "tanstack",
      description:
        m.stack_tanstack(),
      url: "https://tanstack.com/start",
    },
    {
      name: "Convex",
      service: m.stack_database(),
      icon: "convex",
      description:
        m.stack_convex(),
      url: "https://docs.convex.dev",
    },
    {
      name: "Better Auth",
      service: m.stack_authentication(),
      icon: "better-auth_light",
      description: m.stack_better_auth({
        providers: providerList.format(providers),
      }),
      url: "https://www.better-auth.com/docs",
    },
    {
      name: "Cloudflare R2",
      enabled: uploads,
      service: m.stack_storage(),
      icon: "cloudflare",
      description:
        m.stack_r2(),
      url: "https://developers.cloudflare.com/r2/",
    },
    {
      name: "PostHog",
      enabled: !!analytics,
      service: m.stack_analytics(),
      icon: "posthog",
      description:
        m.stack_posthog(),
      url: "https://posthog.com/docs",
    },
    {
      name: "Tailwind + shadcn/ui",
      icon: "tailwindcss",
      description:
        m.stack_tailwind(),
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

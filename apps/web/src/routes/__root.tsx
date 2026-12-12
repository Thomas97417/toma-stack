import type { ConvexQueryClient } from "@convex-dev/react-query";
import type { QueryClient } from "@tanstack/react-query";

import { ConvexBetterAuthProvider } from "@convex-dev/better-auth/react";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouteContext,
} from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";

import { Toaster } from "@/components/ui/sonner";
import CurrentUserProvider from "@/components/current-user-provider";
import { RouterDevtoolsProvider } from "@/components/router-devtools-provider";
import { authClient } from "@/lib/auth-client";
import { getInitialToken } from "@/lib/auth-server";

import Header from "../components/header";
import ErrorBoundary from "../components/error-boundary";
import NotFound from "../components/not-found";
import appCss from "../index.css?url";
import { ThemeProvider } from "@/components/theme-provider";
import { PostHogProvider } from "posthog-js/react";

// Only the initial document needs a server token. The provider owns it after hydration.
const readInitialToken = createIsomorphicFn()
  .server(() => getInitialToken())
  .client(() => null);

const options = {
  api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
  defaults: "2026-01-30",
} as const;

export interface RouterAppContext {
  queryClient: QueryClient;
  convexQueryClient: ConvexQueryClient;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Toma Stack",
      },
    ],
    links: [
      { rel: "icon", href: "/toma.svg", type: "image/svg+xml" },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/dm-sans.woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),

  component: RootDocument,
  beforeLoad: async ({ context }) => {
    const initialToken = await readInitialToken();
    if (initialToken) {
      context.convexQueryClient.serverHttpClient?.setAuth(initialToken);
    }
    return { initialToken };
  },
  errorComponent: ErrorBoundary,
  notFoundComponent: NotFound,
});

function RootDocument() {
  const context = useRouteContext({ from: Route.id });
  return (
    <ConvexBetterAuthProvider
      client={context.convexQueryClient.convexClient}
      authClient={authClient}
      initialToken={context.initialToken}
    >
      <html lang="en" suppressHydrationWarning>
        <head>
          <HeadContent />
        </head>
        <body>
          <PostHogProvider
            apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_KEY}
            options={options}
          >
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              disableTransitionOnChange
              storageKey="vite-ui-theme"
            >
              <CurrentUserProvider>
                <RouterDevtoolsProvider>
                  <Header />
                  <main id="main">
                    <Outlet />
                  </main>
                </RouterDevtoolsProvider>
              </CurrentUserProvider>
              <Toaster richColors />
              <Scripts />
            </ThemeProvider>
          </PostHogProvider>
        </body>
      </html>
    </ConvexBetterAuthProvider>
  );
}

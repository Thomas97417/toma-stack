import { defineConfig } from "@inlang/paraglide-js";

export const homePaths = { en: "/", fr: "/fr" } as const;

export default defineConfig({
  outdir: "./src/paraglide",
  emitTsDeclarations: true,
  outputStructure: "locale-modules",
  strategy: ["cookie", "preferredLanguage", "baseLocale"],
  cookieName: "toma_locale",
  cookieSameSite: "lax",
  cookieSecure: "auto",
  trailingSlash: "never",
  urlPatterns: [{ pattern: "/", localized: Object.entries(homePaths) }],
  routeStrategies: [
    { match: "/", strategy: ["url", "cookie", "baseLocale"] },
    { match: "/api/:path(.*)?", exclude: true },
    { match: "/_serverFn/:path(.*)?", exclude: true },
    { match: "/robots.txt", exclude: true },
    { match: "/sitemap.xml", exclude: true },
  ],
});

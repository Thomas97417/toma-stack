import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { env } from "@my-better-t-app/env/web";
import {
  baseLocale,
  getLocale,
  locales,
  localizeUrl,
} from "@/paraglide/runtime.js";
import { appConfig } from "./app";

const requestOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export function siteOrigin() {
  return env.VITE_SITE_URL
    ? new URL(env.VITE_SITE_URL).origin
    : requestOrigin();
}

export function publicMeta(path: string, title: string, description: string) {
  const origin = siteOrigin();
  const locale = getLocale();
  const page = new URL(path, origin);
  const url = localizeUrl(page, { locale }).href;
  const image = new URL(
    locale === baseLocale
      ? "/generated/share.png"
      : `/generated/share-${locale}.png`,
    origin,
  ).href;
  const alternates = locales.map((lang) => ({
    rel: "alternate",
    hrefLang: lang,
    href: localizeUrl(page, { locale: lang }).href,
  }));

  return {
    links: [
      { rel: "canonical", href: url },
      ...(new Set(alternates.map(({ href }) => href)).size > 1 ? alternates : []),
    ],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: appConfig.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: appConfig.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: appConfig.name },
    ],
  };
}

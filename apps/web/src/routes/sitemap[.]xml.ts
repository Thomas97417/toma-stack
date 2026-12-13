import { createFileRoute } from "@tanstack/react-router";
import { siteOrigin } from "@/lib/seo";
import { locales, localizeUrl } from "@/paraglide/runtime.js";

// Only static pages at the root and inside the public layout are discoverable.
const paths = new Set(
  Object.keys(import.meta.glob(["./*.tsx", "./_public/**/*.tsx", "!./_*.tsx"]))
    .map((file) =>
      file.replace(/^\.\/(?:_public\/)?/, "").replace(/\.tsx$/, ""),
    )
    .filter(
      (name) =>
        !name.includes("$") &&
        !name.split("/").some((part) => /^[-_]/.test(part)) &&
        !name.endsWith(".lazy"),
    )
    .map((name) => "/" + name.replace(/\./g, "/").replace(/(^|\/)index$/, "")),
);

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const origin = siteOrigin();
        const urls = new Set(
          Array.from(paths).flatMap((path) =>
            locales.map(
              (locale) => localizeUrl(new URL(path, origin), { locale }).href,
            ),
          ),
        );
        const entries = Array.from(urls, (url) => {
          return `  <url><loc>${url.replaceAll("&", "&amp;")}</loc></url>`;
        });
        return new Response(
          [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...entries,
            "</urlset>",
          ].join("\n"),
          { headers: { "Content-Type": "application/xml; charset=utf-8" } },
        );
      },
    },
  },
});

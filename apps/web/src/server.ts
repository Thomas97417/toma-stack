import handler from "@tanstack/react-start/server-entry";
import { isLocaleEntryPath } from "./lib/locale-entry";
import { cookieMaxAge, cookieName, isLocale } from "./paraglide/runtime.js";
import { paraglideMiddleware } from "./paraglide/server.js";

function localeEntry(request: Request) {
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const locale = url.searchParams.get("lang");
  if (!isLocaleEntryPath(url.pathname) || !isLocale(locale)) return;

  url.searchParams.delete("lang");
  const secure = url.protocol === "https:" ? "; Secure" : "";
  return new Response(null, {
    status: 303,
    headers: {
      Location: url.pathname + url.search,
      "Cache-Control": "private, no-store",
      "Set-Cookie": `${cookieName}=${locale}; Path=/; Max-Age=${cookieMaxAge}; SameSite=Lax${secure}`,
    },
  });
}

export default {
  fetch(request: Request) {
    return (
      localeEntry(request) ??
      paraglideMiddleware(request, () => handler.fetch(request), {
        redirect: "navigation",
      })
    );
  },
};

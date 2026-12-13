import { getLocale } from "@/paraglide/runtime.js";

const entryPaths = [
  "/sign-in",
  "/sign-up",
  "/reset-password",
  "/dashboard",
  "/projects",
  "/settings",
  "/upload",
] as const;

export type LocaleEntryPath = (typeof entryPaths)[number];

export function isLocaleEntryPath(path: string): path is LocaleEntryPath {
  return entryPaths.some((entry) => entry === path);
}

export function localeEntryHref(path: LocaleEntryPath) {
  return `${path}?lang=${getLocale()}`;
}

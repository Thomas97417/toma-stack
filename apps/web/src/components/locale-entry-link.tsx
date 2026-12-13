import { Link, useLocation } from "@tanstack/react-router";
import type { ComponentProps } from "react";
import { localeEntryHref, type LocaleEntryPath } from "@/lib/locale-entry";

export function LocaleEntryLink({
  to,
  ...props
}: Omit<ComponentProps<"a">, "href"> & { to: LocaleEntryPath }) {
  const fromHome = useLocation({ select: ({ pathname }) => pathname === "/" });
  if (fromHome) return <a {...props} href={localeEntryHref(to)} />;
  return <Link {...props} to={to} />;
}

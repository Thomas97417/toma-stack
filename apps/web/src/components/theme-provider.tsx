import { m } from "@/paraglide/messages.js";
import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export const themeOptions = [
  { value: "light", title: m.theme_light, icon: Sun },
  { value: "dark", title: m.theme_dark, icon: Moon },
  { value: "system", title: m.theme_system, icon: Monitor },
] as const;

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}

export { useTheme } from "next-themes";

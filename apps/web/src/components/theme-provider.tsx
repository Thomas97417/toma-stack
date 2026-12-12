import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export const themeOptions = [
  { value: "light", title: "Light", icon: Sun },
  { value: "dark", title: "Dark", icon: Moon },
  { value: "system", title: "System", icon: Monitor },
] as const;

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}

export { useTheme } from "next-themes";

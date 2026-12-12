import { lazy, Suspense, useState } from "react";
import { Check, CodeXml, Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/components/theme-provider";

const Devtools = import.meta.env.DEV
  ? lazy(() =>
      import("@tanstack/react-router-devtools").then((module) => ({
        default: module.TanStackRouterDevtools,
      })),
    )
  : null;

const themes = [
  { value: "light", title: "Light", icon: Sun },
  { value: "dark", title: "Dark", icon: Moon },
  { value: "system", title: "System", icon: Monitor },
];

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const [showTools, setShowTools] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" size="icon" aria-label="Toggle theme" />
          }
        >
          <Sun className="size-5 dark:hidden" />
          <Moon className="hidden size-5 dark:block" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className={Devtools ? "w-52" : undefined}
        >
          {themes.map(({ value, title, icon: Icon }) => (
            <DropdownMenuItem key={value} onClick={() => setTheme(value)}>
              <Icon /> {title}
              {theme === value && (
                <Check className="ml-auto text-primary" aria-label="Selected" />
              )}
            </DropdownMenuItem>
          ))}
          {Devtools && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setShowTools(!showTools)}>
                <CodeXml /> Router devtools{" "}
                {showTools && <Check className="ml-auto" />}
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {Devtools && showTools && (
        <Suspense fallback={null}>
          <Devtools position="bottom-left" initialIsOpen />
        </Suspense>
      )}
    </>
  );
}

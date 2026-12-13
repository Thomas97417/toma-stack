import { m } from "@/paraglide/messages.js";
import { use } from "react";
import { Check, CodeXml, Moon, Sun } from "lucide-react";
import { RouterDevtoolsContext } from "@/components/router-devtools-provider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { themeOptions, useTheme } from "@/components/theme-provider";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const devtools = import.meta.env.DEV ? use(RouterDevtoolsContext) : null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" aria-label={m.theme_toggle()} />
        }
      >
        <Sun className="size-5 dark:hidden" />
        <Moon className="hidden size-5 dark:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className={devtools ? "w-52" : undefined}
      >
        {themeOptions.map(({ value, title, icon: Icon }) => (
          <DropdownMenuItem key={value} onClick={() => setTheme(value)}>
            <Icon /> {title()}
            {theme === value && (
              <Check className="ml-auto text-primary" aria-label={m.selected()} />
            )}
          </DropdownMenuItem>
        ))}
        {devtools && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={devtools.enabled}
              onCheckedChange={devtools.setEnabled}
              closeOnClick
              className="gap-2.5 py-2.5 pl-3"
            >
              <CodeXml /> {m.router_devtools()}
            </DropdownMenuCheckboxItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

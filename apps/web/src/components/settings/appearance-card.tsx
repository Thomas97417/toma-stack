import { use } from "react";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Check, CodeXml } from "lucide-react";

import { RouterDevtoolsContext } from "@/components/router-devtools-provider";
import { LanguageSelect } from "@/components/language-select";
import { themeOptions, useTheme } from "@/components/theme-provider";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { appConfig } from "@/lib/app";
import { m } from "@/paraglide/messages.js";
import {
  SettingsCard,
  SettingsCardContent,
  SettingsCardFooter,
} from "./settings-card";

type Theme = (typeof themeOptions)[number]["value"];

function ThemePreview({ theme }: { theme: Theme }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid h-18 w-[36%] shrink-0 place-items-center overflow-hidden bg-muted sm:aspect-[9/4] sm:h-auto sm:min-h-22 sm:w-full",
        theme === "dark" ? "dark" : "light",
      )}
    >
      {theme === "system" && (
        <span className="dark absolute -inset-px bg-muted [clip-path:polygon(66%_0,100%_0,100%_100%,34%_100%)]" />
      )}
      <span className="relative grid w-[44%] min-w-14 max-w-24 gap-1.5 rounded-md border bg-card p-2.5 shadow-surface">
        <span className="h-1 w-3/4 rounded-full bg-foreground/75" />
        <span className="h-1 w-1/2 rounded-full bg-primary" />
      </span>
    </span>
  );
}

export default function AppearanceCard() {
  return (
    <div className="space-y-5">
      <SettingsCard>
        <SettingsCardContent className="flex-row flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold">{m.language()}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {m.language_description()}
            </p>
          </div>
          <LanguageSelect />
        </SettingsCardContent>
      </SettingsCard>
      <ThemeCard />
    </div>
  );
}

function ThemeCard() {
  const { theme, setTheme } = useTheme();
  const devtools = import.meta.env.DEV ? use(RouterDevtoolsContext) : null;

  return (
    <SettingsCard>
      <SettingsCardContent>
        <p id="theme-hint" className="text-sm text-muted-foreground">
          {m.theme_hint()}
        </p>
        <RadioGroup
          aria-label={m.theme()}
          aria-describedby="theme-hint"
          value={theme ?? appConfig.theme.default}
          onValueChange={setTheme}
          className="grid gap-3 sm:grid-cols-3 lg:gap-4"
        >
          {themeOptions.map(({ value, title, icon: Icon }) => (
            <Radio.Root
              key={value}
              value={value}
              className="relative flex cursor-pointer items-center overflow-hidden rounded-lg border border-input bg-card transition-[border-color,box-shadow] select-none hover:border-primary/60 focus-visible:outline-offset-4 data-checked:border-primary data-checked:ring-1 data-checked:ring-primary sm:flex-col"
            >
              <ThemePreview theme={value} />
              <span className="flex w-full items-center gap-2 px-3 py-3 text-sm font-semibold sm:border-t lg:px-4">
                <Icon className="size-[18px] text-muted-foreground" />
                {title()}
              </span>
              <Radio.Indicator className="absolute right-3 grid size-5 place-items-center rounded-full bg-primary text-primary-foreground ring-2 ring-card sm:top-2.5 sm:right-2.5">
                <Check className="size-3.5" strokeWidth={2.75} />
              </Radio.Indicator>
            </Radio.Root>
          ))}
        </RadioGroup>
      </SettingsCardContent>
      {devtools && (
        <SettingsCardFooter className="py-0">
          <Label className="w-full cursor-pointer gap-3 py-4">
            <CodeXml className="size-5 text-muted-foreground" />
            {m.router_devtools()}
            <Switch
              className="ml-auto"
              checked={devtools.enabled}
              onCheckedChange={devtools.setEnabled}
            />
          </Label>
        </SettingsCardFooter>
      )}
    </SettingsCard>
  );
}

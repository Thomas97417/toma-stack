import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { m } from "@/paraglide/messages.js";
import {
  getLocale,
  locales,
  setLocale,
  type Locale,
} from "@/paraglide/runtime.js";

const names = { en: "English", fr: "Français" } satisfies Record<
  Locale,
  string
>;

export function LanguageSelect({ compact = false }: { compact?: boolean }) {
  const locale = getLocale();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label={m.language()}
            size={compact ? "icon-sm" : "default"}
            variant={compact ? "ghost" : "outline"}
          />
        }
      >
        <Languages className="size-[1.125rem]" />
        {!compact && <span lang={locale}>{names[locale]}</span>}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={locale}>
          {locales.map((option) => (
            <DropdownMenuRadioItem
              key={option}
              value={option}
              lang={option}
              onClick={() => void setLocale(option)}
            >
              {names[option]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

import { m } from "@/paraglide/messages.js";
import { useEffect, useId, useState } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { CornerDownLeft, House, LogIn, Search, UserPlus } from "lucide-react";
import { useCurrentUser } from "@/hooks/use-current-user";
import { cn } from "@/lib/utils";
import { isLocaleEntryPath, localeEntryHref } from "@/lib/locale-entry";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useWorkspacePages } from "./navigation";

export function CommandPalette({ compact = false }: { compact?: boolean }) {
  const pages = useWorkspacePages();
  const user = useCurrentUser();
  const navigate = useNavigate();
  const fromHome = useLocation({ select: ({ pathname }) => pathname === "/" });
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();
  const options = [
    { to: "/" as const, title: m.home(), Icon: House },
    ...(user
      ? pages
      : [
          { to: "/sign-in" as const, title: m.sign_in(), Icon: LogIn },
          { to: "/sign-up" as const, title: m.create_account(), Icon: UserPlus },
        ]),
  ].filter((item) =>
    item.title.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const selected = Math.min(active, Math.max(0, options.length - 1));

  function changeOpen(next: boolean) {
    setOpen(next);
    setSearch("");
    setActive(0);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== "k" ||
        event.repeat
      )
        return;
      event.preventDefault();
      if (
        !open &&
        document.querySelector('[role="dialog"], [role="alertdialog"]')
      )
        return;
      changeOpen(!open);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function choose(index: number) {
    const item = options[index];
    if (!item) return;
    changeOpen(false);
    if (fromHome && isLocaleEntryPath(item.to)) {
      window.location.assign(localeEntryHref(item.to));
      return;
    }
    void navigate({ to: item.to });
  }

  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Trigger
        aria-label={m.command_open()}
        aria-keyshortcuts="Meta+k Control+k"
        className={cn(
          "flex size-9 cursor-pointer items-center justify-center gap-2 rounded-full text-sm text-muted-foreground hover:bg-accent hover:text-foreground",
          compact ? "hidden sm:flex" : "md:w-auto md:border md:bg-card md:px-3",
        )}
      >
        <Search className="size-[1.125rem]" />
        {!compact && (
          <>
            <span className="hidden md:inline">{m.command_jump()}</span>
            <kbd className="ml-3 hidden rounded-sm bg-muted px-1.5 py-0.5 font-sans text-xs md:inline">
              ⌘ K
            </kbd>
          </>
        )}
      </Dialog.Trigger>
      <DialogContent className="top-[min(30vh,15rem)] translate-y-0 max-h-[65dvh]">
        <Dialog.Title className="sr-only">{m.command_title()}</Dialog.Title>
        <div className="flex items-center gap-3 border-b px-5">
          <Search className="size-5 text-muted-foreground" />
          <input
            role="combobox"
            aria-label={m.command_find()}
            aria-autocomplete="list"
            aria-expanded
            aria-controls={listId}
            aria-activedescendant={
              options.length ? listId + selected : undefined
            }
            autoComplete="off"
            placeholder={m.command_placeholder()}
            value={search}
            className="h-16 min-w-0 flex-1 outline-none"
            onChange={(event) => {
              setActive(0);
              setSearch(event.target.value);
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing || !options.length) return;
              if (event.key === "Enter") {
                event.preventDefault();
                choose(selected);
              }
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const index =
                  (selected +
                    (event.key === "ArrowDown" ? 1 : -1) +
                    options.length) %
                  options.length;
                setActive(index);
                document
                  .getElementById(listId + index)
                  ?.scrollIntoView({ block: "nearest" });
              }
            }}
          />
          <kbd className="rounded-sm border px-1.5 py-0.5 text-xs text-muted-foreground">
            Esc
          </kbd>
        </div>
        <ul
          role="listbox"
          id={listId}
          aria-label={m.command_pages()}
          className="space-y-1 p-2"
        >
          {options.map(({ Icon, title, to }, index) => (
            <li
              key={to}
              role="option"
              aria-selected={index === selected}
              id={listId + index}
              className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold aria-selected:bg-secondary aria-selected:text-secondary-foreground"
              onPointerMove={() => setActive(index)}
              onClick={() => choose(index)}
            >
              <Icon className="size-[1.125rem]" />
              {title}
              {index === selected && (
                <CornerDownLeft className="ml-auto size-4" />
              )}
            </li>
          ))}
        </ul>
        {!options.length && (
          <p
            role="status"
            className="pb-6 text-center text-sm text-muted-foreground"
          >
            {m.command_empty()}
          </p>
        )}
      </DialogContent>
    </Dialog.Root>
  );
}

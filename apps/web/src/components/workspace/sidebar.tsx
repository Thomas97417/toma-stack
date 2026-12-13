import { m } from "@/paraglide/messages.js";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Menu, X } from "lucide-react";
import { useState } from "react";
import { appConfig, setupGuideUrl } from "@/lib/app";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useWorkspacePages } from "./navigation";

export function Sidebar({ close }: { close?: () => void }) {
  const pages = useWorkspacePages();
  return (
    <div className="flex h-full flex-col overflow-y-auto bg-sidebar px-4 pb-5 text-sidebar-foreground">
      <div className="flex min-h-20 items-center justify-between gap-2 px-2">
        <Link
          to="/"
          onClick={close}
          className="flex min-w-0 items-center gap-2 text-xl font-extrabold tracking-[-0.05em]"
        >
          <img
            src={appConfig.logo}
            className="size-9 shrink-0 dark:brightness-[2.4] dark:saturate-50"
            alt=""
          />
          <span className="truncate">{appConfig.name}</span>
        </Link>
        {close && (
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={m.close_navigation()}
            onClick={close}
          >
            <X />
          </Button>
        )}
      </div>
      <p className="mt-6 mb-3 px-3 text-xs font-bold tracking-widest text-muted-foreground uppercase">
        {m.workspace()}
      </p>
      <nav aria-label={m.workspace()} className="mb-8 grid gap-1">
        {pages.map(({ to, title, Icon }) => (
          <Link
            key={to}
            to={to}
            onClick={close}
            className="flex items-center gap-3 rounded-md px-3.5 py-3 text-[0.9375rem] font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground"
          >
            <Icon className="size-[1.125rem]" />
            {title}
          </Link>
        ))}
      </nav>
      {setupGuideUrl && (
        <a
          href={setupGuideUrl}
          target="_blank"
          rel="noreferrer"
          className="group mt-auto overflow-hidden rounded-xl border bg-background shadow-surface transition-shadow hover:shadow-float"
        >
          <div className="landscape-detail h-24" />
          <div className="flex items-center gap-2 p-3 text-sm font-semibold">
            <BookOpen className="size-4" />
            {m.setup_guide()}
            <ArrowUpRight className="ml-auto size-4 text-muted-foreground group-hover:text-primary" />
          </div>
        </a>
      )}
    </div>
  );
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        render={
          <Button
            className="lg:hidden"
            size="icon-sm"
            variant="ghost"
            aria-label={m.open_navigation()}
          />
        }
      >
        <Menu />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/35 backdrop-blur-xs" />
        <Dialog.Popup className="fixed inset-y-0 left-0 z-50 w-68 max-w-[88vw] overflow-hidden rounded-r-2xl shadow-float outline-none transition-transform data-ending-style:-translate-x-full data-starting-style:-translate-x-full">
          <Dialog.Title className="sr-only">{m.workspace_navigation()}</Dialog.Title>
          <Sidebar close={() => setOpen(false)} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

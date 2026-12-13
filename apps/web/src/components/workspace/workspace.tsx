import { m } from "@/paraglide/messages.js";
import type { ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { ModeToggle } from "@/components/mode-toggle";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import UserMenu from "@/components/user-menu";
import { useAuthenticatedUser } from "@/hooks/use-current-user";
import { CommandPalette } from "./command-palette";
import { useWorkspacePages } from "./navigation";
import { NotificationCenter } from "./notification-center";
import { MobileSidebar, Sidebar } from "./sidebar";

export function Workspace({ children }: { children: ReactNode }) {
  const user = useAuthenticatedUser();
  const pathname = useLocation({ select: (location) => location.pathname });
  const page = useWorkspacePages().find((item) => item.to === pathname);
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)]">
      <a
        href="#workspace-main"
        className="sr-only z-50 bg-card focus:not-sr-only focus:absolute focus:p-3"
      >
        {m.skip_to_content()}
      </a>
      <aside className="sticky top-0 hidden h-dvh border-r lg:block">
        <Sidebar />
      </aside>
      <div className="min-w-0">
        <header className="flex h-17 items-center justify-between gap-2 border-b px-3 sm:h-20 sm:px-7 xl:px-10">
          <div className="flex min-w-0 items-center gap-2">
            <MobileSidebar />
            <Breadcrumbs
              items={[
                { title: m.workspace(), to: "/dashboard" },
                { title: page?.title ?? m.dashboard() },
              ]}
            />
          </div>
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
            <CommandPalette />
            <ModeToggle />
            <NotificationCenter />
            <UserMenu user={user} />
          </div>
        </header>
        <div
          id="workspace-main"
          className="px-4 pt-7 sm:px-7 sm:pt-10 xl:px-10"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

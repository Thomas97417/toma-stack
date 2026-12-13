import {
  Link,
  useLocation,
  useRouteContext,
  useMatches,
} from "@tanstack/react-router";
import { ArrowUpRight, LogIn, UserPlus } from "lucide-react";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useWorkspacePages } from "./workspace/navigation";
import { CommandPalette } from "./workspace/command-palette";
import { appConfig } from "@/lib/app";
import { Resources } from "./resources";
import { LanguageSelect } from "./language-select";
import { LocaleEntryLink } from "./locale-entry-link";
import { Skeleton } from "./ui/skeleton";
import { ModeToggle } from "./mode-toggle";
import { buttonVariants } from "./ui/button";
import UserMenu from "./user-menu";
import { m } from "@/paraglide/messages.js";

const navLink =
  "relative py-2 text-[0.9375rem] font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-foreground aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-1 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-[3px] aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-sunset";

export default function Header() {
  const user = useCurrentUser();
  const pages = useWorkspacePages();
  const inWorkspace = useMatches({
    select: (matches) =>
      matches.some((match) => match.routeId === "/_authenticated"),
  });
  const initialSession = useRouteContext({
    from: "__root__",
    select: (context) => Boolean(context?.initialToken),
  });
  const accountPending = initialSession && user === undefined;
  const onSignIn = useLocation({
    select: (location) => location.pathname === "/sign-in",
  });
  const AuthIcon = onSignIn ? UserPlus : LogIn;
  if (inWorkspace) return null;
  return (
    <header className="page-width flex h-18 items-center justify-between gap-2 md:h-22 lg:grid lg:grid-cols-[1fr_auto_1fr]">
      <a
        href="#main"
        className="sr-only z-50 bg-card focus:not-sr-only focus:absolute focus:p-3"
      >
        {m.skip_to_content()}
      </a>
      <Link
        to="/"
        className="inline-flex w-fit min-w-0 items-center gap-1 text-[1.05rem] font-extrabold min-[365px]:gap-1.5 min-[365px]:text-xl tracking-[-0.055em] sm:text-[1.4rem]"
      >
        <img
          src={appConfig.logo}
          alt=""
          className="size-7 shrink-0 min-[365px]:size-9 sm:size-10 dark:brightness-[2.4] dark:saturate-50"
        />
        <span className="truncate">{appConfig.name}</span>
      </Link>
      <nav
        aria-label={m.main_navigation()}
        className="hidden items-center gap-5 lg:flex xl:gap-8"
      >
        {user || accountPending ? (
          pages.map(({ title, to }) => (
            <LocaleEntryLink key={to} to={to} className={navLink}>
              {title}
            </LocaleEntryLink>
          ))
        ) : (
          <>
            <Link
              to="/"
              activeOptions={{ exact: true, includeHash: true }}
              className={navLink}
            >
              {m.home()}
            </Link>
            <Link
              to="/"
              hash="stack"
              activeOptions={{ exact: true, includeHash: true }}
              className={navLink}
            >
              {m.tech_stack()}
            </Link>
            <Resources />
          </>
        )}
      </nav>
      <div className="flex items-center justify-end min-[365px]:gap-1 sm:gap-3">
        <CommandPalette compact />
        <LanguageSelect compact />
        <ModeToggle />
        {accountPending ? (
          <Skeleton className="size-11 rounded-full sm:w-32" />
        ) : user ? (
          <UserMenu user={user} />
        ) : (
          <>
            <LocaleEntryLink
              to={onSignIn ? "/sign-up" : "/sign-in"}
              className={buttonVariants({
                size: "icon-sm",
                className:
                  "min-[25rem]:h-10 min-[25rem]:w-auto min-[25rem]:gap-2 min-[25rem]:px-4 sm:px-5",
              })}
            >
              <AuthIcon aria-hidden="true" className="min-[25rem]:hidden" />
              <span className="sr-only min-[25rem]:not-sr-only">
                {onSignIn ? m.sign_up() : m.sign_in()}
              </span>
              <ArrowUpRight aria-hidden="true" className="hidden sm:block" />
            </LocaleEntryLink>
            <Resources mobile />
          </>
        )}
      </div>
    </header>
  );
}

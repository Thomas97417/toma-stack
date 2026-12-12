import {
  createFileRoute,
  Navigate,
  Outlet,
  redirect,
  useMatches,
} from "@tanstack/react-router";

import { Workspace } from "@/components/workspace/workspace";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/use-current-user";

function guestDestination(pathname: string) {
  return pathname === "/dashboard" ? "/" : "/sign-in";
}

export const Route = createFileRoute("/_authenticated")({
  head: () => ({ meta: [{ name: "robots", content: "noindex, nofollow" }] }),
  headers: () => ({
    "X-Robots-Tag": "noindex, nofollow",
    "Cache-Control": "private, no-store",
  }),
  beforeLoad: ({ context, location }) => {
    if (import.meta.env.SSR && !context.initialToken) {
      throw redirect({ to: guestDestination(location.pathname) });
    }
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const user = useCurrentUser();
  const pathname = useMatches({
    select: (matches) => matches.at(-1)!.pathname,
  });

  if (user === undefined) {
    return (
      <div
        className="page-width flex max-w-[68rem] flex-col gap-6 py-6"
        aria-busy="true"
      >
        <Skeleton className="h-56 w-full rounded-3xl" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }
  if (user === null) {
    return <Navigate to={guestDestination(pathname)} replace />;
  }
  return (
    <Workspace key={user._id}>
      <Outlet />
    </Workspace>
  );
}

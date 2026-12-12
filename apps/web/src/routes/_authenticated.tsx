import {
  createFileRoute,
  Navigate,
  Outlet,
  redirect,
  useMatches,
} from "@tanstack/react-router";

import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/use-current-user";

function guestDestination(pathname: string) {
  return pathname === "/dashboard" ? "/" : "/sign-in";
}

export const Route = createFileRoute("/_authenticated")({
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
        className="mx-auto flex max-w-2xl flex-col gap-6 p-4"
        aria-busy="true"
      >
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }
  if (user === null) {
    return <Navigate to={guestDestination(pathname)} replace />;
  }
  return <Outlet key={user._id} />;
}

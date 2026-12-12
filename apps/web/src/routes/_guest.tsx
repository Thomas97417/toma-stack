import {
  createFileRoute,
  Navigate,
  Outlet,
  redirect,
} from "@tanstack/react-router";

import { useCurrentUser } from "@/hooks/use-current-user";

export const Route = createFileRoute("/_guest")({
  beforeLoad: ({ context }) => {
    if (import.meta.env.SSR && context.initialToken) {
      throw redirect({ to: "/dashboard" });
    }
  },
  component: GuestLayout,
});

function GuestLayout() {
  const user = useCurrentUser();
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />;
}

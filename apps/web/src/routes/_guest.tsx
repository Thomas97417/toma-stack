import {
  createFileRoute,
  Navigate,
  Outlet,
  redirect,
} from "@tanstack/react-router";

import { useCurrentUser } from "@/hooks/use-current-user";

export const Route = createFileRoute("/_guest")({
  head: () => ({ meta: [{ name: "robots", content: "noindex, nofollow" }] }),
  headers: () => ({
    "X-Robots-Tag": "noindex, nofollow",
    "Cache-Control": "private, no-store",
  }),
  beforeLoad: ({ context }) => {
    if (import.meta.env.SSR && context.initialToken) {
      throw redirect({ to: "/dashboard" });
    }
  },
  component: GuestLayout,
});

function GuestLayout() {
  const user = useCurrentUser();
  if (user) return <Navigate to="/dashboard" replace />;
  return (
    <div className="page-width flex min-h-[calc(100svh-5.5rem)] items-start justify-center pb-10 md:items-center md:py-6 lg:pb-16">
      <div className="grid w-full max-w-[31rem] overflow-hidden rounded-3xl border bg-card shadow-surface lg:max-w-[66rem] lg:grid-cols-[46%_1fr]">
        <div
          aria-hidden="true"
          className="studio h-28 sm:h-36 lg:h-full lg:min-h-[36rem]"
        />
        <section className="my-auto px-5 py-8 sm:px-12 sm:py-10 lg:px-14">
          <div className="mx-auto max-w-[25rem]">
            <Outlet />
          </div>
        </section>
      </div>
    </div>
  );
}

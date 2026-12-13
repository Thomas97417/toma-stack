import { m } from "@/paraglide/messages.js";
import { convexQuery } from "@convex-dev/react-query";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import { useQuery } from "@tanstack/react-query";

export function BackendStatus() {
  const { data, isLoading } = useQuery(convexQuery(api.healthCheck.get, {}));
  const healthy = data === "OK";

  return (
    <span
      role="status"
      className="inline-flex w-fit items-center gap-2.5 rounded-full border border-foreground/10 bg-card/65 px-3.5 py-1.5 text-[0.8125rem] font-medium text-foreground shadow-surface backdrop-blur-md"
    >
      <span
        className={
          isLoading
            ? "size-2 rounded-full bg-amber-500"
            : healthy
              ? "size-2 rounded-full bg-emerald-500 ring-3 ring-emerald-500/15"
              : "size-2 rounded-full bg-destructive"
        }
      />
      {isLoading
        ? m.backend_connecting()
        : healthy
          ? m.backend_connected()
          : m.backend_error()}
    </span>
  );
}

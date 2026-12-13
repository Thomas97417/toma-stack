import { m } from "@/paraglide/messages.js";
import type { FunctionReturnType } from "convex/server";
import { ConvexError } from "convex/values";
import type { api } from "@my-better-t-app/backend/convex/_generated/api";
import type { ProjectStatus } from "@my-better-t-app/backend/convex/lib/projectFields";
import { CircleCheck, CircleDashed, CircleDot } from "lucide-react";
import { getLocale } from "@/paraglide/runtime.js";

export type Project = FunctionReturnType<
  typeof api.projects.list
>["page"][number];

export const statusInfo = {
  planned: {
    label: m.project_planned,
    Icon: CircleDashed,
    color: "bg-muted text-muted-foreground",
  },
  active: {
    label: m.project_active,
    Icon: CircleDot,
    color: "bg-sunset/10 text-sunset",
  },
  completed: {
    label: m.project_completed,
    Icon: CircleCheck,
    color: "bg-secondary text-secondary-foreground",
  },
} satisfies Record<
  ProjectStatus,
  { label: () => string; Icon: typeof CircleDot; color: string }
>;

export function formatDate(date: string) {
  if (!date) return m.project_no_due();
  return new Intl.DateTimeFormat(getLocale(), {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function projectError(error: unknown) {
  if (error instanceof ConvexError) {
    switch (error.data) {
      case "AlreadyStarted":
        return m.project_already_started();
      case "ProjectChanged":
        return m.project_changed();
      case "Unavailable":
        return m.project_unavailable();
      case "InvalidProject":
        return m.project_invalid();
    }
  }
  return m.project_save_error();
}

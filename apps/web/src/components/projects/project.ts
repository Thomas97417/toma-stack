import type { FunctionReturnType } from "convex/server";
import { ConvexError } from "convex/values";
import type { api } from "@my-better-t-app/backend/convex/_generated/api";
import type { ProjectStatus } from "@my-better-t-app/backend/convex/lib/projectFields";
import { CircleCheck, CircleDashed, CircleDot } from "lucide-react";
import { appConfig } from "@/lib/app";

export type Project = FunctionReturnType<
  typeof api.projects.list
>["page"][number];

export const statusInfo = {
  planned: {
    label: "Planned",
    Icon: CircleDashed,
    color: "bg-muted text-muted-foreground",
  },
  active: {
    label: "In progress",
    Icon: CircleDot,
    color: "bg-sunset/10 text-sunset",
  },
  completed: {
    label: "Completed",
    Icon: CircleCheck,
    color: "bg-secondary text-secondary-foreground",
  },
} satisfies Record<
  ProjectStatus,
  { label: string; Icon: typeof CircleDot; color: string }
>;

const dateFormat = new Intl.DateTimeFormat(appConfig.language, {
  dateStyle: "medium",
  timeZone: "UTC",
});
export function formatDate(date: string) {
  return date ? dateFormat.format(new Date(date)) : "No due date";
}

export function projectError(error: unknown) {
  if (error instanceof ConvexError) {
    switch (error.data) {
      case "AlreadyStarted":
        return "Sample projects are available only in an empty workspace.";
      case "ProjectChanged":
        return "This project changed elsewhere. Close this dialog and reopen the project to see the latest version.";
      case "Unavailable":
        return "This project is no longer available.";
      case "InvalidProject":
        return "Check the project details and try again.";
    }
  }
  return "Could not save your changes. Please try again.";
}

import { v } from "convex/values";
import { z } from "zod";

export const statuses = ["planned", "active", "completed"] as const;
export type ProjectStatus = (typeof statuses)[number];

export const projectStatus = v.union(
  ...statuses.map((status) => v.literal(status)),
);
export const projectFields = {
  name: v.string(),
  description: v.string(),
  status: projectStatus,
  dueDate: v.string(),
};

// Date-only values stay on the same calendar day in every time zone.
export const projectSchema = z.object({
  name: z.string().trim().min(1, "Enter a project name.").max(80),
  description: z.string().trim().max(500),
  status: z.enum(statuses),
  dueDate: z.union([z.literal(""), z.iso.date()]),
});
export type ProjectFields = z.infer<typeof projectSchema>;

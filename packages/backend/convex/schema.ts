import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const imageKind = v.union(v.literal("gallery"), v.literal("avatar"));

export default defineSchema({
  images: defineTable({
    ownerId: v.string(),
    kind: imageKind,
    key: v.string(),
    status: v.union(v.literal("pending"), v.literal("ready")),
  }).index("by_owner_kind_status", ["ownerId", "kind", "status"]),
});

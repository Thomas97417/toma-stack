import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { projectFields } from "./lib/projectFields";

export const imageKind = v.union(v.literal("gallery"), v.literal("avatar"));

export default defineSchema({
  projects: defineTable({
    ownerId: v.string(),
    ...projectFields,
    updatedAt: v.number(),
    searchText: v.string(),
  })
    .index("by_owner_updated", ["ownerId", "updatedAt"])
    .index("by_owner_status_updated", ["ownerId", "status", "updatedAt"])
    .searchIndex("search_text", {
      searchField: "searchText",
      filterFields: ["ownerId", "status"],
    }),
  notifications: defineTable({
    ownerId: v.string(),
    name: v.string(),
    event: v.union(
      v.literal("created"),
      v.literal("updated"),
      v.literal("deleted"),
      v.literal("seeded"),
    ),
    read: v.boolean(),
  }).index("by_owner", ["ownerId"]),
  images: defineTable({
    ownerId: v.string(),
    kind: imageKind,
    key: v.string(),
    status: v.union(v.literal("pending"), v.literal("ready")),
  }).index("by_owner_kind_status", ["ownerId", "kind", "status"]),
});

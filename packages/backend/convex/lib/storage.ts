import { R2 } from "@convex-dev/r2";
import { components } from "../_generated/api";
import type { Doc } from "../_generated/dataModel";
import type { MutationCtx, QueryCtx } from "../_generated/server";

export const storage = new R2(components.r2);

export function gallery(ctx: QueryCtx, ownerId: string, readyOnly = true) {
  return ctx.db.query("images").withIndex("by_owner_kind_status", (q) => {
    const owner = q.eq("ownerId", ownerId).eq("kind", "gallery");
    return readyOnly ? owner.eq("status", "ready") : owner;
  });
}

export async function removeImage(ctx: MutationCtx, image: Doc<"images">) {
  await storage.deleteObject(ctx, image.key);
  await ctx.db.delete(image._id);
}

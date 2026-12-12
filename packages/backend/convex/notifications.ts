import { ConvexError, v } from "convex/values";
import type { Doc } from "./_generated/dataModel";
import {
  mutation,
  query,
  type MutationCtx,
  type QueryCtx,
} from "./_generated/server";
import { authComponent } from "./auth";

const limit = 30;

function inbox(ctx: QueryCtx, ownerId: string) {
  return ctx.db
    .query("notifications")
    .withIndex("by_owner", (q) => q.eq("ownerId", ownerId))
    .order("desc");
}

// Called in the same transaction as the change it describes.
export async function notify(
  ctx: MutationCtx,
  ownerId: string,
  event: Doc<"notifications">["event"],
  name: string,
) {
  await ctx.db.insert("notifications", { ownerId, event, name, read: false });
  const oldest = (await inbox(ctx, ownerId).take(limit + 1))[limit];
  if (oldest) await ctx.db.delete(oldest._id);
}

export const list = query({
  args: {},
  handler: async (ctx) => {
    const user = await authComponent.getAuthUser(ctx);
    return inbox(ctx, user._id).take(limit);
  },
});

export const markRead = mutation({
  args: { id: v.optional(v.id("notifications")) },
  handler: async (ctx, { id }) => {
    const user = await authComponent.getAuthUser(ctx);
    if (id) {
      const item = await ctx.db.get(id);
      if (!item || item.ownerId !== user._id)
        throw new ConvexError("Unavailable");
      await ctx.db.patch(id, { read: true });
      return;
    }
    for (const item of await inbox(ctx, user._id).take(limit)) {
      if (!item.read) await ctx.db.patch(item._id, { read: true });
    }
  },
});

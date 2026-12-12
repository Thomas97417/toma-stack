import { MINUTE } from "@convex-dev/rate-limiter";
import { ConvexError, v } from "convex/values";
import { components, internal } from "./_generated/api";
import { internalMutation, type MutationCtx } from "./_generated/server";
import { authComponent } from "./auth";
import { galleryLimit, ownedAvatar } from "./lib/imagePolicy";
import { gallery, removeImage, storage } from "./lib/storage";
import { imageKind } from "./schema";

export const reserve = internalMutation({
  args: { kind: imageKind },
  handler: async (ctx, { kind }) => {
    const { _id: ownerId } = await authComponent.getAuthUser(ctx);

    // Include in-flight uploads so concurrent requests can't exceed the quota.
    if (kind === "gallery") {
      const images = await gallery(ctx, ownerId, false).take(galleryLimit);
      if (images.length >= galleryLimit) throw new ConvexError("GalleryFull");
    }

    const prefix = kind === "avatar" ? "avatars" : "uploads";
    const key = `${prefix}/${ownerId}/${crypto.randomUUID()}`;
    const id = await ctx.db.insert("images", {
      key,
      ownerId,
      kind,
      status: "pending",
    });
    // Also cover interrupted actions and accounts deleted during an upload.
    await ctx.scheduler.runAfter(15 * MINUTE, internal.imageLifecycle.discard, {
      id,
    });
    return { id, key };
  },
});

export const discard = internalMutation({
  args: { id: v.id("images") },
  handler: async (ctx, { id }) => {
    const image = await ctx.db.get(id);
    if (image?.status === "pending") await removeImage(ctx, image);
  },
});

async function removeAvatar(
  ctx: MutationCtx,
  ownerId: string,
  image?: string | null,
) {
  const previous = await ctx.db
    .query("images")
    .withIndex("by_owner_kind_status", (q) =>
      q.eq("ownerId", ownerId).eq("kind", "avatar").eq("status", "ready"),
    )
    .unique();
  if (previous) return removeImage(ctx, previous);

  const legacy = ownedAvatar(ownerId, image);
  if (legacy) await storage.deleteObject(ctx, legacy);
}

export const publish = internalMutation({
  args: { id: v.id("images") },
  handler: async (ctx, { id }) => {
    const user = await authComponent.getAuthUser(ctx);
    const image = await ctx.db.get(id);
    if (!image || image.status !== "pending" || image.ownerId !== user._id) {
      throw new ConvexError("UploadUnavailable");
    }
    if (image.kind === "avatar") {
      // The profile change and the old object's queued deletion commit together.
      await ctx.runMutation(components.betterAuth.adapter.updateOne, {
        input: {
          model: "user",
          where: [{ field: "_id", value: user._id }],
          update: { image: image.key, updatedAt: Date.now() },
        },
      });
      await removeAvatar(ctx, user._id, user.image);
    }
    await ctx.db.patch(id, { status: "ready" });
  },
});

export const purgeAccount = internalMutation({
  args: { ownerId: v.string(), avatar: v.optional(v.string()) },
  handler: async (ctx, { ownerId, avatar }) => {
    await removeAvatar(ctx, ownerId, avatar);
    const batch = await gallery(ctx, ownerId).take(10);
    for (const image of batch) await removeImage(ctx, image);
    if (batch.length === 10) {
      await ctx.scheduler.runAfter(0, internal.imageLifecycle.purgeAccount, {
        ownerId,
      });
    }
  },
});

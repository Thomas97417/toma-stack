import { paginationOptsValidator } from "convex/server";
import { ConvexError, v } from "convex/values";
import { internal } from "./_generated/api";
import { action, mutation, query } from "./_generated/server";
import { authComponent } from "./auth";
import { requireUploads } from "./env";
import {
  galleryLimit,
  imageContentType,
  maxImageBytes,
  ownedAvatar,
} from "./lib/imagePolicy";
import { rateLimiter } from "./lib/rateLimits";
import { gallery, removeImage, storage } from "./lib/storage";
import { imageKind } from "./schema";

export const upload = action({
  args: { kind: imageKind, bytes: v.bytes() },
  handler: async (ctx, { kind, bytes }): Promise<void> => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Unauthenticated");
    requireUploads();
    // Count rejected files too. The reservation checks the live session.
    await rateLimiter.limit(ctx, "upload", {
      key: identity.subject,
      throws: true,
    });
    if (bytes.byteLength > maxImageBytes)
      throw new ConvexError("ImageTooLarge");
    const type = imageContentType(bytes, kind);
    if (!type) throw new ConvexError("InvalidImage");
    const { id, key } = await ctx.runMutation(internal.imageLifecycle.reserve, {
      kind,
    });
    try {
      // Only the server can write to this key, including after validation.
      await storage.store(ctx, new Blob([bytes], { type }), { key, type });
      await ctx.runMutation(internal.imageLifecycle.publish, { id });
    } catch (error) {
      await ctx.runMutation(internal.imageLifecycle.discard, { id });
      throw error;
    }
  },
});

export const listImages = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, { paginationOpts }) => {
    requireUploads();
    const user = await authComponent.getAuthUser(ctx);
    const results = await gallery(ctx, user._id)
      .order("desc")
      .paginate({
        ...paginationOpts,
        numItems: Math.min(paginationOpts.numItems, galleryLimit),
      });
    return {
      ...results,
      page: await Promise.all(
        results.page.map(async (image) => ({
          id: image._id,
          url: await storage.getUrl(image.key),
        })),
      ),
    };
  },
});

export const avatarUrl = query({
  args: {},
  handler: async (ctx) => {
    requireUploads();
    const user = await authComponent.getAuthUser(ctx);
    const key = ownedAvatar(user._id, user.image);
    return key ? storage.getUrl(key) : null;
  },
});

export const deleteImage = mutation({
  args: { id: v.id("images") },
  handler: async (ctx, { id }) => {
    requireUploads();
    const user = await authComponent.getAuthUser(ctx);
    const image = await ctx.db.get(id);
    if (
      !image ||
      image.ownerId !== user._id ||
      image.kind !== "gallery" ||
      image.status !== "ready"
    ) {
      throw new ConvexError("ImageUnavailable");
    }
    await removeImage(ctx, image);
  },
});

import { R2 } from "@convex-dev/r2";
import { components } from "./_generated/api";
import type { DataModel } from "./_generated/dataModel";
import { mutation, type QueryCtx } from "./_generated/server";
import { authComponent } from "./auth";

export const r2 = new R2(components.r2);

async function requireUser(ctx: QueryCtx) {
  await authComponent.getAuthUser(ctx);
}

export const { generateUploadUrl, syncMetadata, listMetadata, getMetadata } =
  r2.clientApi<DataModel>({
    checkReadBucket: requireUser,
    checkReadKey: requireUser,
    checkUpload: requireUser,
  });

export const generateUserUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await authComponent.safeGetAuthUser(ctx);
    if (!user) {
      throw new Error("Not authenticated");
    }
    const key = `uploads/${crypto.randomUUID()}`;
    return r2.generateUploadUrl(key);
  },
});

export const generateAvatarUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await authComponent.safeGetAuthUser(ctx);
    if (!user) {
      throw new Error("Not authenticated");
    }
    // Delete the old avatar from R2 if it exists
    if (user.image && user.image.startsWith("avatars/")) {
      await r2.deleteObject(ctx, user.image);
    }
    const key = `avatars/${user._id}/${crypto.randomUUID()}`;
    return r2.generateUploadUrl(key);
  },
});

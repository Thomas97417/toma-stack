import { m } from "@/paraglide/messages.js";
import { ConvexError } from "convex/values";
import {
  allowedTypes,
  galleryLimit,
  maxImageBytes,
  maxSizeMiB,
} from "@my-better-t-app/backend/convex/lib/imagePolicy";

export function imageError(file: File, kind: "gallery" | "avatar") {
  if (!file.size || file.size > maxImageBytes) {
    return m.upload_bad_size({ size: maxSizeMiB });
  }
  if (!allowedTypes(kind).includes(file.type)) {
    return kind === "avatar"
      ? m.upload_bad_avatar_type()
      : m.upload_bad_gallery_type();
  }
}

export function uploadError(error: unknown) {
  if (error instanceof ConvexError) {
    if (error.data?.kind === "RateLimited") {
      const seconds = Math.max(1, Math.ceil(error.data.retryAfter / 1000));
      return m.upload_rate_limit({ seconds });
    }
    if (error.data === "GalleryFull") {
      return m.upload_full({ count: galleryLimit });
    }
    if (error.data === "InvalidImage")
      return m.upload_invalid();
    if (error.data === "ImageTooLarge")
      return m.upload_too_large({ size: maxSizeMiB });
    if (error.data === "UploadsDisabled")
      return m.upload_disabled();
  }
  return m.please_try_again();
}

import { ConvexError } from "convex/values";
import {
  allowedTypes,
  galleryLimit,
  maxImageBytes,
  maxSizeMiB,
} from "@my-better-t-app/backend/convex/lib/imagePolicy";

export function imageError(file: File, kind: "gallery" | "avatar") {
  if (!file.size || file.size > maxImageBytes) {
    return `Choose a non-empty image up to ${maxSizeMiB} MB.`;
  }
  if (!allowedTypes(kind).includes(file.type)) {
    return kind === "avatar"
      ? "Please use JPG, PNG, GIF or WebP."
      : "Please use JPG, PNG or WebP.";
  }
}

export function uploadError(error: unknown) {
  if (error instanceof ConvexError) {
    if (error.data?.kind === "RateLimited") {
      const seconds = Math.max(1, Math.ceil(error.data.retryAfter / 1000));
      return `Too many uploads. Try again in ${seconds} seconds.`;
    }
    if (error.data === "GalleryFull") {
      return `Your gallery is limited to ${galleryLimit} images. Delete an image to make room.`;
    }
    if (error.data === "InvalidImage")
      return "This image is invalid or unsupported.";
    if (error.data === "ImageTooLarge")
      return `Choose an image up to ${maxSizeMiB} MB.`;
    if (error.data === "UploadsDisabled")
      return "Image uploads are unavailable.";
  }
  return "Upload failed. Please try again.";
}

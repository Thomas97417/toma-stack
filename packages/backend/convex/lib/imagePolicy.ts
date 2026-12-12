import { appConfig } from "@my-better-t-app/config/app";

export const { galleryLimit, maxSizeMiB } = appConfig.images;
export const maxImageBytes = maxSizeMiB * 1024 * 1024;
export const galleryTypes = ["image/jpeg", "image/png", "image/webp"];
export const avatarTypes = [...galleryTypes, "image/gif"];

export function allowedTypes(kind: "gallery" | "avatar") {
  return kind === "avatar" ? avatarTypes : galleryTypes;
}

// Inspect the content before writing to R2. Never rely on the browser's MIME type.
function detectImageType(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);
  const size = bytes.length;
  if (size < 24 || size > maxImageBytes) return null;

  const matches = (offset: number, signature: string) =>
    Array.from(signature).every(
      (c, i) => bytes[offset + i] === c.charCodeAt(0),
    );

  if (
    matches(0, "\xff\xd8\xff") &&
    matches(size - 2, "\xff\xd9") &&
    bytes.some((byte, i) => byte === 0xff && bytes[i + 1] === 0xda)
  ) {
    return "image/jpeg";
  }
  if (
    size >= 57 &&
    matches(0, "\x89PNG\r\n\x1a\n\0\0\0\rIHDR") &&
    view.getUint32(16) > 0 &&
    view.getUint32(20) > 0 &&
    matches(size - 12, "\0\0\0\0IEND\xaeB\x60\x82")
  ) {
    // Skip ancillary chunks until the first non-empty IDAT chunk.
    for (let offset = 33; offset + 12 < size - 12;) {
      const length = view.getUint32(offset);
      if (offset + 12 + length > size - 12) return null;
      if (length && matches(offset + 4, "IDAT")) return "image/png";
      offset += 12 + length;
    }
  }
  if (
    matches(0, "RIFF") &&
    view.getUint32(4, true) === size - 8 &&
    view.getUint32(16, true) > 0 &&
    view.getUint32(16, true) <= size - 20 &&
    ["WEBPVP8 ", "WEBPVP8L", "WEBPVP8X"].some((tag) => matches(8, tag))
  ) {
    return "image/webp";
  }
  if (
    (matches(0, "GIF87a") || matches(0, "GIF89a")) &&
    view.getUint16(6, true) > 0 &&
    view.getUint16(8, true) > 0 &&
    bytes.includes(0x2c, 13) &&
    bytes[size - 1] === 0x3b
  ) {
    return "image/gif";
  }
  return null;
}

export function imageContentType(
  buffer: ArrayBuffer,
  kind: "gallery" | "avatar",
) {
  const type = detectImageType(buffer);
  return type && allowedTypes(kind).includes(type) ? type : null;
}

// Older avatar keys included an owner, unlike the old uploads/<uuid> keys.
export function ownedAvatar(ownerId: string, key?: string | null) {
  const prefix = `avatars/${ownerId}/`;
  if (!key?.startsWith(prefix)) return null;
  return /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(
    key.slice(prefix.length),
  )
    ? key
    : null;
}

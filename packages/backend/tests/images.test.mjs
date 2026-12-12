import { expect, test } from "bun:test";
import {
  imageContentType,
  maxImageBytes,
  ownedAvatar,
} from "../convex/lib/imagePolicy";

const decode = (base64) =>
  Uint8Array.from(Buffer.from(base64, "base64")).buffer;
const png = decode(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
);

test("validates the bytes and limits GIF to avatars", () => {
  const gif = decode("R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==");
  expect(imageContentType(png, "gallery")).toBe("image/png");
  expect(imageContentType(gif, "avatar")).toBe("image/gif");
  expect(imageContentType(gif, "gallery")).toBeNull();
});

test("rejects empty, truncated, non-image, and oversized payloads", () => {
  const oversized = new Uint8Array(maxImageBytes + 1);
  oversized.set(new Uint8Array(png));
  oversized.set(new Uint8Array(png.slice(-12)), oversized.length - 12);
  for (const data of [
    new ArrayBuffer(0),
    png.slice(0, -1),
    new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"/>')
      .buffer,
    oversized.buffer,
  ]) {
    expect(imageContentType(data, "avatar")).toBeNull();
  }
});

test("only accepts an exact avatar path owned by the account", () => {
  const id = crypto.randomUUID();
  const key = `avatars/alice/${id}`;
  expect(ownedAvatar("alice", key)).toBe(key);
  for (const other of [
    null,
    "https://example.org/avatar.png",
    `uploads/${id}`,
    `avatars/alice2/${id}`,
    `avatars/bob/${id}`,
    `avatars/alice/../bob/${id}`,
    key + "/other",
  ]) {
    expect(ownedAvatar("alice", other)).toBeNull();
  }
});

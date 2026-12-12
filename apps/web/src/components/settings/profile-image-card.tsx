import { useCallback, useRef, useState } from "react";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { toast } from "sonner";
import { Loader2, Camera, User } from "lucide-react";

import { authClient } from "@/lib/auth-client";

import { SettingsCardContent, SettingsCardHeader } from "./settings-card";

import { useImagePreview } from "@/hooks/use-image-preview";
import { maxImageBytes, uploadImage } from "@/lib/images";

export default function ProfileImageCard({
  image,
}: {
  image: string | undefined;
}) {
  const generateAvatarUploadUrl = useMutation(api.r2.generateAvatarUploadUrl);
  const syncMetadata = useMutation(api.r2.syncMetadata);
  const fileInput = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [pendingPhoto, setFile] = useState<File | null>(null);
  const preview = useImagePreview(pendingPhoto);
  const [isDragging, setIsDragging] = useState(false);

  const metadata = useQuery(
    api.r2.getMetadata,
    image ? { key: image } : "skip",
  );

  const imageUrl = preview ?? metadata?.url;

  const processFile = useCallback(
    async (file: File) => {
      if (isUploading) return;
      if (!file.type.startsWith("image/")) {
        toast.error("Please select an image file.");
        return;
      }
      if (file.size > maxImageBytes) {
        toast.error("Image must be smaller than 5 MB.");
        return;
      }

      setFile(file);
      setIsUploading(true);

      try {
        const { key, url } = await generateAvatarUploadUrl();
        await uploadImage(url, file);
        await syncMetadata({ key });
        await authClient.updateUser(
          { image: key },
          {
            onSuccess: () => {
              toast.success("Profile image updated.");
            },
            onError: (error) => {
              toast.error(error.error.message);
              setFile(null);
            },
          },
        );
      } catch {
        toast.error("Failed to upload image.");
        setFile(null);
      } finally {
        setIsUploading(false);
        if (fileInput.current) {
          fileInput.current.value = "";
        }
      }
    },
    [generateAvatarUploadUrl, syncMetadata, isUploading],
  );

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
  }

  return (
    <SettingsCardContent>
      <SettingsCardHeader
        title="Profile picture"
        description="Choose a photo or drop it onto your avatar."
      />
      <div className="flex items-center gap-4 sm:gap-6">
        <button
          type="button"
          disabled={isUploading}
          onClick={() => fileInput.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          aria-label="Change profile picture"
          className="group relative grid size-20 shrink-0 cursor-pointer place-items-center rounded-full bg-secondary text-secondary-foreground ring-2 ring-transparent ring-offset-2 ring-offset-card transition-shadow hover:ring-primary/40 disabled:pointer-events-none data-[dragging=true]:ring-primary sm:size-24"
          data-dragging={isDragging}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt=""
              className="size-full rounded-full object-cover"
            />
          ) : (
            <User className="size-8" />
          )}
          <span className="absolute right-0 bottom-0 grid size-8 place-items-center rounded-full bg-primary text-primary-foreground ring-2 ring-card">
            {isUploading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Camera className="size-4" />
            )}
          </span>
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <p className="text-sm leading-relaxed text-muted-foreground">
          JPG, PNG, GIF or WebP up to 5 MB.
          <br />
          Your photo is visible to other users.
        </p>
      </div>
    </SettingsCardContent>
  );
}

import { FileUploader } from "@/components/ui/file-uploader";
import { useState } from "react";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import {
  avatarTypes,
  maxSizeMiB,
} from "@my-better-t-app/backend/convex/lib/imagePolicy";
import { useAction, useQuery } from "convex/react";
import { toast } from "sonner";
import { Loader2, Camera, User } from "lucide-react";

import { SettingsCardContent, SettingsCardHeader } from "./settings-card";

import { useImagePreview } from "@/hooks/use-image-preview";
import { imageError, uploadError } from "@/lib/images";

export default function ProfileImageCard({
  image,
}: {
  image: string | undefined;
}) {
  const upload = useAction(api.r2.upload);
  const [pendingPhoto, setFile] = useState<File | null>(null);
  const isUploading = pendingPhoto !== null;
  const preview = useImagePreview(pendingPhoto);

  const avatar = useQuery(
    api.r2.avatarUrl,
    image?.startsWith("avatars/") ? {} : "skip",
  );

  const imageUrl = preview ?? avatar;

  async function processFile(file: File) {
    if (isUploading) return;
    setFile(file);
    try {
      await upload({ kind: "avatar", bytes: await file.arrayBuffer() });
      toast.success("Profile image updated.");
    } catch (error) {
      toast.error(uploadError(error));
    } finally {
      setFile(null);
    }
  }

  return (
    <SettingsCardContent>
      <SettingsCardHeader
        title="Profile picture"
        description="Choose a photo or drop it onto your avatar."
      />
      <div className="flex items-center gap-4 sm:gap-6">
        <FileUploader
          accept={avatarTypes}
          label="Change profile picture"
          disabled={isUploading}
          validate={(file) => imageError(file, "avatar")}
          onSelect={processFile}
          className="group [&>*]:pointer-events-none relative grid size-20 shrink-0 cursor-pointer place-items-center rounded-full bg-secondary text-secondary-foreground ring-2 ring-transparent ring-offset-2 ring-offset-card transition-shadow hover:ring-primary/40 disabled:pointer-events-none data-[dragging=true]:ring-primary sm:size-24"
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
        </FileUploader>
        <p className="text-sm leading-relaxed text-muted-foreground">
          JPG, PNG, GIF or WebP up to {maxSizeMiB} MB.
          <br />
          Your current photo stays in place if the upload fails.
        </p>
      </div>
    </SettingsCardContent>
  );
}

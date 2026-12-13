import { m } from "@/paraglide/messages.js";
import { FileUploader } from "@/components/ui/file-uploader";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import {
  avatarTypes,
  maxSizeMiB,
} from "@my-better-t-app/backend/convex/lib/imagePolicy";
import { useQuery } from "convex/react";
import { Loader2, Camera, User } from "lucide-react";

import { SettingsCardContent, SettingsCardHeader } from "./settings-card";

import { useImagePreview } from "@/hooks/use-image-preview";
import { useImageUpload } from "@/hooks/use-image-upload";
import { imageError } from "@/lib/images";

export default function ProfileImageCard({
  image,
}: {
  image: string | undefined;
}) {
  const { upload, pendingFile: pendingPhoto } = useImageUpload("avatar");
  const isUploading = pendingPhoto !== null;
  const preview = useImagePreview(pendingPhoto);

  const avatar = useQuery(
    api.r2.avatarUrl,
    image?.startsWith("avatars/") ? {} : "skip",
  );

  const imageUrl = preview ?? avatar;

  return (
    <SettingsCardContent>
      <SettingsCardHeader
        title={m.profile_photo()}
        description={m.profile_photo_description()}
      />
      <div className="flex items-center gap-4 sm:gap-6">
        <FileUploader
          accept={avatarTypes}
          label={m.profile_photo_change()}
          disabled={isUploading}
          validate={(file) => imageError(file, "avatar")}
          onSelect={upload}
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
          {m.profile_photo_hint({ size: maxSizeMiB })}
          <br />
          {m.profile_photo_failure_hint()}
        </p>
      </div>
    </SettingsCardContent>
  );
}

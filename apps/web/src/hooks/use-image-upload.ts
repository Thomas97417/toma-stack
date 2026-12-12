import { useAction } from "convex/react";
import { useState } from "react";
import { api } from "@my-better-t-app/backend/convex/_generated/api";

import { toast } from "@/components/ui/toast";
import { uploadError } from "@/lib/images";

export function useImageUpload(kind: "gallery" | "avatar") {
  const send = useAction(api.r2.upload);
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  async function upload(file: File) {
    if (pendingFile) return false;
    setPendingFile(file);
    const avatar = kind === "avatar";
    try {
      await toast.promise(
        file.arrayBuffer().then((bytes) => send({ kind, bytes })),
        {
          loading: {
            title: avatar ? "Updating profile picture…" : "Uploading image…",
          },
          success: {
            title: avatar ? "Profile picture updated" : "Image uploaded",
          },
          error: (error) => ({
            title: avatar
              ? "Couldn’t update your profile picture"
              : "Couldn’t upload the image",
            description: uploadError(error),
            timeout: 8000,
          }),
        },
      );
      return true;
    } catch {
      // The toast already shows the error. Keep the gallery selection for a retry.
      return false;
    } finally {
      setPendingFile(null);
    }
  }

  return { upload, pendingFile };
}

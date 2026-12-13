import { m } from "@/paraglide/messages.js";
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
            title: avatar ? m.upload_photo_progress() : m.upload_image_progress(),
          },
          success: {
            title: avatar ? m.upload_photo_success() : m.upload_image_success(),
          },
          error: (error) => ({
            title: avatar
              ? m.upload_photo_error()
              : m.upload_image_error(),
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

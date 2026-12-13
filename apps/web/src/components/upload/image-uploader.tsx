import { m } from "@/paraglide/messages.js";
import {
  galleryTypes,
  maxSizeMiB,
} from "@my-better-t-app/backend/convex/lib/imagePolicy";
import { CloudUpload, Loader2, Upload, X } from "lucide-react";
import { FileUploader } from "@/components/ui/file-uploader";
import { useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useImagePreview } from "@/hooks/use-image-preview";
import { useImageUpload } from "@/hooks/use-image-upload";
import { imageError } from "@/lib/images";

export function ImageUploader() {
  const { upload, pendingFile } = useImageUpload("gallery");
  const [selected, setSelected] = useState<File | null>(null);
  const uploading = pendingFile !== null;
  const preview = useImagePreview(selected);

  async function handleUpload() {
    if (!selected || uploading) return;
    if (await upload(selected)) setSelected(null);
  }

  return (
    <Card>
      <CardHeader>
        <h2 className="text-xl font-bold">{m.upload_image()}</h2>
      </CardHeader>
      <CardContent>
        {selected ? (
          <div className="space-y-4">
            <div className="relative">
              {preview && (
                <img
                  src={preview}
                  alt={m.upload_preview()}
                  className="h-52 w-full rounded-lg bg-muted object-contain"
                />
              )}
              <Button
                variant="outline"
                size="icon-sm"
                className="absolute top-2 right-2"
                aria-label={m.upload_remove_selection()}
                disabled={uploading}
                onClick={() => setSelected(null)}
              >
                <X />
              </Button>
            </div>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="truncate font-semibold">{selected.name}</span>
              <span className="shrink-0 text-muted-foreground">
                {m.upload_kb({ size: Math.ceil(selected.size / 1024) })}
              </span>
            </div>
            <Button
              className="w-full"
              disabled={uploading}
              onClick={handleUpload}
            >
              {uploading ? (
                <>
                  <Loader2 className="animate-spin" /> {m.upload_progress()}
                </>
              ) : (
                <>
                  <Upload /> {m.upload_image()}
                </>
              )}
            </Button>
          </div>
        ) : (
          <FileUploader
            accept={galleryTypes}
            label={m.upload_select_image()}
            validate={(file) => imageError(file, "gallery")}
            onSelect={setSelected}
            className="flex min-h-64 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary/40 bg-secondary/40 p-5 text-center transition-colors hover:bg-secondary/80 data-[dragging=true]:border-primary data-[dragging=true]:bg-secondary [&>*]:pointer-events-none"
          >
            {(dragging) => (
              <>
                <span className="mb-2 grid size-14 place-items-center rounded-full bg-card text-primary shadow-surface">
                  <CloudUpload className="size-7" />
                </span>
                <span className="font-semibold">
                  {dragging ? m.upload_drop() : m.upload_drag()}
                </span>
                <span className="text-[0.8125rem] text-muted-foreground">
                  {m.upload_allowed_types({ size: maxSizeMiB })}
                </span>
                <span className={buttonVariants({ className: "mt-3" })}>
                  {m.upload_select_image()}
                </span>
              </>
            )}
          </FileUploader>
        )}
      </CardContent>
    </Card>
  );
}

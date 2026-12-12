import { api } from "@my-better-t-app/backend/convex/_generated/api";
import { useMutation } from "convex/react";
import { CloudUpload, Loader2, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useImagePreview } from "@/hooks/use-image-preview";
import { maxImageBytes, uploadImage } from "@/lib/images";

const formats = ["image/jpeg", "image/png", "image/webp"];

export function ImageUploader() {
  const generateUploadUrl = useMutation(api.r2.generateUserUploadUrl);
  const syncMetadata = useMutation(api.r2.syncMetadata);
  const input = useRef<HTMLInputElement>(null);
  const [selected, setSelected] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const preview = useImagePreview(selected);

  function choose(file?: File) {
    if (!file || uploading) return;
    if (file.size > maxImageBytes) {
      toast.error("File too large. Maximum size is 5 MB.");
    } else if (!formats.includes(file.type)) {
      toast.error("Unsupported file type. Please use JPG, PNG, or WebP.");
    } else {
      setSelected(file);
    }
  }

  async function handleUpload() {
    if (!selected || uploading) return;
    setUploading(true);
    try {
      const { key, url } = await generateUploadUrl();
      await uploadImage(url, selected);
      await syncMetadata({ key });
      toast.success("Image uploaded successfully.");
      setSelected(null);
    } catch {
      toast.error("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <h2 className="text-xl font-bold">Upload image</h2>
      </CardHeader>
      <CardContent>
        {selected ? (
          <div className="space-y-4">
            <div className="relative">
              {preview && (
                <img
                  src={preview}
                  alt="Selected image preview"
                  className="h-52 w-full rounded-lg bg-muted object-contain"
                />
              )}
              <Button
                variant="outline"
                size="icon-sm"
                className="absolute top-2 right-2"
                aria-label="Remove selection"
                disabled={uploading}
                onClick={() => setSelected(null)}
              >
                <X />
              </Button>
            </div>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="truncate font-semibold">{selected.name}</span>
              <span className="shrink-0 text-muted-foreground">
                {Math.ceil(selected.size / 1024)} KB
              </span>
            </div>
            <Button
              className="w-full"
              disabled={uploading}
              onClick={handleUpload}
            >
              {uploading ? (
                <>
                  <Loader2 className="animate-spin" /> Uploading…
                </>
              ) : (
                <>
                  <Upload /> Upload image
                </>
              )}
            </Button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => input.current?.click()}
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              if (event.dataTransfer.files.length > 1) {
                toast.error("Please select one image at a time.");
                return;
              }
              choose(event.dataTransfer.files[0]);
            }}
            data-dragging={dragging}
            className="flex min-h-64 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary/40 bg-secondary/40 p-5 text-center transition-colors hover:bg-secondary/80 data-[dragging=true]:border-primary data-[dragging=true]:bg-secondary [&>*]:pointer-events-none"
          >
            <span className="mb-2 grid size-14 place-items-center rounded-full bg-card text-primary shadow-surface">
              <CloudUpload className="size-7" />
            </span>
            <span className="font-semibold">
              {dragging ? "Drop your image here" : "Drag and drop an image"}
            </span>
            <span className="text-[0.8125rem] text-muted-foreground">
              JPG, PNG or WebP up to 5 MB
            </span>
            <span className={buttonVariants({ className: "mt-3" })}>
              Choose image
            </span>
          </button>
        )}
        <input
          type="file"
          ref={input}
          accept={formats.join(",")}
          hidden
          onChange={(e) => {
            choose(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </CardContent>
    </Card>
  );
}

import { api } from "@my-better-t-app/backend/convex/_generated/api";
import type { Id } from "@my-better-t-app/backend/convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

type Props = { id: Id<"images">; url: string; number: number };

export function DeleteImageButton({ id, url, number }: Props) {
  const deleteImage = useMutation(api.r2.deleteImage);
  return (
    <ConfirmDialog
      title="Delete this image?"
      confirmLabel="Delete image"
      description="This action cannot be undone."
      errorMessage="Could not delete the image. Please try again."
      onConfirm={async () => {
        await deleteImage({ id });
        toast.add({ type: "success", title: "Image deleted" });
      }}
      trigger={
        <Button
          variant="outline"
          size="icon-sm"
          className="absolute right-2 bottom-2 bg-card/95 shadow-surface hover:text-destructive"
          aria-label={`Delete image ${number}`}
        >
          <Trash2 />
        </Button>
      }
    >
      <img
        src={url}
        alt="Image to delete"
        className="max-h-48 w-full rounded-lg bg-muted object-contain"
      />
    </ConfirmDialog>
  );
}

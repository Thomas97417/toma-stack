import { createFileRoute } from "@tanstack/react-router";
import { ImageGallery } from "@/components/upload/image-gallery";
import { ImageUploader } from "@/components/upload/image-uploader";

export const Route = createFileRoute("/_authenticated/upload")({
  head: () => ({
    meta: [
      { title: "Upload — Toma Stack" },
      {
        name: "description",
        content: "Upload images to your R2 storage bucket.",
      },
    ],
  }),
  component: UploadPage,
});

function UploadPage() {
  return (
    <div className="page-width max-w-[62rem] pt-5 pb-14 md:pt-9">
      <h1 className="text-4xl font-bold tracking-[-0.05em] md:text-[2.625rem]">
        Image library
      </h1>
      <p className="mt-2 text-muted-foreground">
        Upload and browse images stored in Cloudflare R2.
      </p>
      <div className="mt-8 grid items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ImageUploader />
        <ImageGallery />
      </div>
    </div>
  );
}

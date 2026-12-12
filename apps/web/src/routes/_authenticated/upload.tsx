import { pageMeta } from "@/lib/app";
import { createFileRoute, Navigate } from "@tanstack/react-router";
import {
  galleryLimit,
  maxSizeMiB,
} from "@my-better-t-app/backend/convex/lib/imagePolicy";
import Loader from "@/components/loader";
import { useFeatures } from "@/hooks/use-features";
import { ImageGallery } from "@/components/upload/image-gallery";
import { ImageUploader } from "@/components/upload/image-uploader";

export const Route = createFileRoute("/_authenticated/upload")({
  head: () => pageMeta("Upload", "Upload and browse your private images."),
  component: UploadPage,
});

function UploadPage() {
  const { loading, uploads } = useFeatures();
  if (loading) return <Loader />;
  if (!uploads) return <Navigate to="/dashboard" replace />;

  return (
    <div className="page-width max-w-[62rem] pt-5 pb-14 md:pt-9">
      <h1 className="text-4xl font-bold tracking-[-0.05em] md:text-[2.625rem]">
        Image library
      </h1>
      <p className="mt-2 text-muted-foreground">
        Your private gallery holds up to {galleryLimit} images, {maxSizeMiB} MB
        each.
      </p>
      <div className="mt-8 grid items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ImageUploader />
        <ImageGallery />
      </div>
    </div>
  );
}

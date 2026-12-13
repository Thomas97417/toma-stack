import { m } from "@/paraglide/messages.js";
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
  head: () => pageMeta(m.upload(), m.upload_description()),
  component: UploadPage,
});

function UploadPage() {
  const { loading, uploads } = useFeatures();
  if (loading) return <Loader />;
  if (!uploads) return <Navigate to="/dashboard" replace />;

  return (
    <div className="mx-auto max-w-[62rem] pb-14">
      <h1 className="text-4xl font-bold tracking-[-0.05em] md:text-[2.625rem]">
        {m.images_library()}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {m.upload_capacity({ count: galleryLimit, size: maxSizeMiB })}
      </p>
      <div className="mt-8 grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ImageUploader />
        <ImageGallery />
      </div>
    </div>
  );
}

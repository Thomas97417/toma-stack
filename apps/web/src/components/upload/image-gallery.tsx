import { m } from "@/paraglide/messages.js";
import { EmptyState } from "@/components/ui/empty-state";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import { usePaginatedQuery } from "convex/react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DeleteImageButton } from "./delete-image-button";

export function ImageGallery() {
  const {
    results: images,
    status,
    loadMore,
  } = usePaginatedQuery(api.r2.listImages, {}, { initialNumItems: 20 });

  return (
    <Card>
      <CardHeader>
        <h2 className="text-xl font-bold">{m.upload_gallery()}</h2>
      </CardHeader>
      <CardContent>
        {status === "LoadingFirstPage" ? (
          <div
            className="grid grid-cols-3 gap-3"
            aria-label={m.upload_gallery_loading()}
            aria-busy="true"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton className="aspect-square" key={index} />
            ))}
          </div>
        ) : images.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((image, index) => (
              <div key={image.id} className="relative">
                <a
                  href={image.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block overflow-hidden rounded-lg bg-muted"
                >
                  <img
                    src={image.url}
                    alt={m.upload_open_image({ number: index + 1 })}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform group-hover:scale-105"
                  />
                  <ArrowUpRight className="absolute top-2 right-2 size-7 rounded-full bg-card p-1.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                </a>
                <DeleteImageButton
                  id={image.id}
                  url={image.url}
                  number={index + 1}
                />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            className="min-h-64 rounded-xl bg-muted/50"
            title={m.upload_gallery_empty()}
            description={m.upload_gallery_empty_description()}
            media={
              <div
                aria-hidden="true"
                className="relative my-4 h-[4.75rem] w-24"
              >
                <div className="absolute inset-0 -rotate-12 rounded-md border bg-secondary shadow-sm" />
                <div className="absolute inset-0 rotate-6 rounded-md border bg-card p-1.5 pb-3 shadow-md">
                  <div className="landscape-detail size-full rounded-[6px]" />
                </div>
              </div>
            }
          />
        )}
        {(status === "CanLoadMore" || status === "LoadingMore") && (
          <Button
            className="mx-auto mt-5 flex"
            variant="outline"
            disabled={status === "LoadingMore"}
            onClick={() => loadMore(20)}
          >
            {status === "LoadingMore" ? m.loading() : m.upload_gallery_more()}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

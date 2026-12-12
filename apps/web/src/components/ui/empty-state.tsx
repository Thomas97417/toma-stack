import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function EmptyState({
  title,
  description,
  media,
  children,
  className,
}: {
  title: string;
  description: string;
  media?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 px-5 py-12 text-center",
        className,
      )}
    >
      {media && (
        <div aria-hidden className="mb-3">
          {media}
        </div>
      )}
      <p className="text-base font-bold tracking-tight">{title}</p>
      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      {children && (
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {children}
        </div>
      )}
    </div>
  );
}

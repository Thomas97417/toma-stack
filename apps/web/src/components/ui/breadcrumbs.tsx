import { m } from "@/paraglide/messages.js";
import { Link, type LinkProps } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
}: {
  items: { title: string; to?: LinkProps["to"] }[];
}) {
  return (
    <nav aria-label={m.breadcrumb()} className="min-w-0 text-sm">
      <ol className="flex items-center gap-2">
        {items.map(({ title, to }, i) => {
          const last = i === items.length - 1;
          return (
            <li
              key={title}
              className={
                last
                  ? "min-w-0 truncate font-semibold"
                  : "hidden items-center gap-2 text-muted-foreground md:flex"
              }
            >
              {last ? (
                <span aria-current="page">{title}</span>
              ) : (
                <>
                  <Link to={to} className="hover:text-primary">
                    {title}
                  </Link>
                  <ChevronRight className="size-3.5" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
